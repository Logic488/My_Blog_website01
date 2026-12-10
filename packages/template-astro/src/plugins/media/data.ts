/**
 * Media plugin data provider（影音插件数据层）.
 *
 * Owns data/plugins/media/content.yml parsing, slug assignment, localized
 * fields and the link to a full-review post. The core never knows what a
 * "media item" is — pages, nested subroutes and the build-time search fold
 * all consume the helpers exported here.
 *
 * Item shape (content.yml):
 *   items:
 *     - id: the-last-of-us-part-1   # optional explicit URL slug
 *       type: game                  # movie | game | book
 *       title: 最后生还者 Part I
 *       cover: /assets/media/tlou.webp
 *       rating: 9.5                 # 0–10, one decimal; empty = unrated
 *       year: '2022'                # optional
 *       creator: [Naughty Dog]      # optional multi-label creators
 *       country: [美国]             # optional multi-label countries/regions
 *       tags: [末世, 叙事]           # optional styles (genre chips)
 *       review: |                   # short review shown on the detail page
 *         …
 *       reviewPostId: game_passage2_TLOU  # optional full-review post
 *       visible: true               # false = keep as draft
 *       i18n:                       # optional per-locale overrides
 *         en: { title: …, review: … }
 */
import fs from 'node:fs';
import path from 'node:path';
import { getDataContext } from '../../data/pluginHooks';
import { loadMergedSiteConfig } from '../../utils/pluginConfigs';
// Relative shared imports: this module is also loaded by astro.config.mjs
// (build-time search fold), where the tsconfig path alias may not resolve.
import { slugifyCollectionName } from '../../../../shared/src/collections';
import { normalizePostLocale } from '../../../../shared/src/translations';

export type MediaType = 'movie' | 'game' | 'book';
export const MEDIA_TYPES: readonly MediaType[] = ['movie', 'game', 'book'];

/** Reserved nested slugs: /<lang>/media/movie|game|book/ render the library page. */
export const MEDIA_LIBRARY_SLUGS: readonly MediaType[] = MEDIA_TYPES;

export type MediaSortMode = 'time' | 'rating';

export interface MediaItem {
  /** Stable URL slug (explicit `id`, else slugified title, else media-N). */
  slug: string;
  type: MediaType;
  title: string;
  cover: string;
  /** 0–10 with one decimal, or null when unrated. */
  rating: number | null;
  /** Shelf date (YYYY-MM-DD, when the entry was added); '' when unset. */
  date: string;
  /** Free-input style/genre tags (trimmed, deduped); detail + library filters. */
  tags: string[];
  year: string;
  /** Multi-label directors / studios / authors; legacy scalar YAML is accepted. */
  creator: string[];
  /** Multi-label countries or regions. */
  country: string[];
  review: string;
  /** Raw post id as configured (may point to a draft/missing post). */
  reviewPostId: string;
  /** Resolved published post, or null — consumers render the button only when set. */
  reviewPost: { id: string; title: string } | null;
  visible: boolean;
}

interface MediaLocalization { title?: string; review?: string }

function dataDir(): string {
  return getDataContext().dataDir || path.resolve(process.cwd(), 'data');
}

function resolveAssetUrl(url: string): string {
  if (!url) return '';
  // Root-relative; ChronicleImage applies the deploy base path at render time.
  if (url.startsWith('asset://')) return '/assets/' + encodeURI(url.slice(8));
  return url;
}

function normalizeRating(value: unknown): number | null {
  const n = typeof value === 'number' ? value : Number(String(value ?? '').trim());
  if (!Number.isFinite(n) || String(value ?? '').trim() === '') return null;
  return Math.round(Math.min(10, Math.max(0, n)) * 10) / 10;
}

/** Shelf date: strict YYYY-MM-DD, else '' (undated entries sort last). */
function normalizeDate(value: unknown): string {
  const s = String(value ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return '';
  const [y, m, d] = s.split('-').map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) return '';
  return s;
}

/** Tag lists: arrays preferred; legacy scalar strings become one-item lists. */
function normalizeTags(value: unknown): string[] {
  const source = Array.isArray(value) ? value : [value];
  const out: string[] = [];
  for (const raw of source) {
    const tag = String(raw ?? '').trim();
    if (tag && !out.includes(tag)) out.push(tag);
  }
  return out;
}

/** Overview shelf size per section (config.yml shelfCount, default 5). */
export function mediaShelfCount(dir?: string): number {
  const raw = Number(loadMergedSiteConfig(dir || dataDir()).media?.shelfCount);
  if (!Number.isFinite(raw)) return 5;
  return Math.min(12, Math.max(1, Math.round(raw)));
}

/**
 * Stable sort for shelves and libraries.
 * time: date desc, undated entries last in content order.
 * rating: rating desc, unrated last; ties keep content order.
 */
export function sortMediaItems(items: MediaItem[], mode: MediaSortMode): MediaItem[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      if (mode === 'rating') {
        const ra = a.item.rating;
        const rb = b.item.rating;
        if (ra === null && rb === null) return a.index - b.index;
        if (ra === null) return 1;
        if (rb === null) return -1;
        if (ra !== rb) return rb - ra;
        return a.index - b.index;
      }
      const da = a.item.date;
      const db = b.item.date;
      if (!da && !db) return a.index - b.index;
      if (!da) return 1;
      if (!db) return -1;
      if (da !== db) return da < db ? 1 : -1;
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}

/** Published posts by id — the review button must never link to a draft/404. */
function publishedPostsById(dir: string): Map<string, string> {
  const out = new Map<string, string>();
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(dir, 'posts', 'index.json'), 'utf-8'));
    const posts = Array.isArray(raw?.posts) ? raw.posts : Array.isArray(raw) ? raw : [];
    for (const post of posts) {
      if (post?.id && post.status === 'published') out.set(String(post.id), String(post.title || ''));
    }
  } catch { /* no index yet */ }
  return out;
}

let cache: { dir: string; mtime: number; items: Array<Omit<MediaItem, 'title' | 'review' | 'reviewPost'> & { i18n: Record<string, MediaLocalization>; sourceTitle: string; sourceReview: string }> } | null = null;

function load(dir: string) {
  const file = path.join(dir, 'plugins', 'media', 'content.yml');
  let mtime = 0;
  try { mtime = fs.statSync(file).mtimeMs; } catch { return []; }
  if (cache && cache.dir === dir && cache.mtime === mtime) return cache.items;

  const group = loadMergedSiteConfig(dir).media;
  const list = Array.isArray(group?.items) ? group.items : [];
  // Library routes own these slugs; item ids colliding with them get -2, -3…
  const used = new Set<string>(MEDIA_LIBRARY_SLUGS);
  const items = list.filter(Boolean).map((raw: any, index: number) => {
    const sourceTitle = String(raw.title || '').trim();
    const explicit = String(raw.id || '').trim();
    const base = explicit || slugifyCollectionName(sourceTitle) || `media-${index + 1}`;
    let slug = base;
    let suffix = 2;
    while (used.has(slug)) slug = `${base}-${suffix++}`;
    used.add(slug);

    const i18n: Record<string, MediaLocalization> = {};
    if (raw.i18n && typeof raw.i18n === 'object' && !Array.isArray(raw.i18n)) {
      for (const [locale, value] of Object.entries(raw.i18n)) {
        const key = normalizePostLocale(locale);
        if (!key || !value || typeof value !== 'object') continue;
        const loc = value as Record<string, unknown>;
        i18n[key] = {
          ...(loc.title ? { title: String(loc.title) } : {}),
          ...(loc.review ? { review: String(loc.review) } : {}),
        };
      }
    }

    const type: MediaType = MEDIA_TYPES.includes(raw.type) ? raw.type : 'movie';
    return {
      slug,
      type,
      cover: resolveAssetUrl(String(raw.cover || '').trim()),
      rating: normalizeRating(raw.rating),
      date: normalizeDate(raw.date),
      tags: normalizeTags(raw.tags),
      year: String(raw.year || '').trim(),
      creator: normalizeTags(raw.creator),
      country: normalizeTags(raw.country),
      reviewPostId: String(raw.reviewPostId || '').trim(),
      visible: raw.visible !== false,
      i18n,
      sourceTitle,
      sourceReview: String(raw.review || '').trim(),
    };
  });
  cache = { dir, mtime, items };
  return items;
}

/** All visible items for one data dir, localized (missing translations fall back). */
function itemsFor(dir: string, locale?: string): MediaItem[] {
  const contentLocale = normalizePostLocale(locale);
  const posts = publishedPostsById(dir);
  return load(dir)
    .filter((item) => item.visible && item.sourceTitle)
    .map((item) => {
      const localized = contentLocale ? item.i18n[contentLocale] : undefined;
      const postId = item.reviewPostId;
      const postTitle = postId ? posts.get(postId) : undefined;
      return {
        slug: item.slug,
        type: item.type,
        title: localized?.title || item.sourceTitle,
        cover: item.cover,
        rating: item.rating,
        date: item.date,
        tags: item.tags,
        year: item.year,
        creator: item.creator,
        country: item.country,
        review: localized?.review || item.sourceReview,
        reviewPostId: postId,
        reviewPost: postTitle !== undefined ? { id: postId, title: postTitle } : null,
        visible: item.visible,
      };
    });
}

/** All visible items, localized for `locale` (missing translations fall back). */
export function getMediaItems(locale?: string): MediaItem[] {
  return itemsFor(dataDir(), locale);
}

export function getMediaItem(slug: string, locale?: string): MediaItem | undefined {
  return getMediaItems(locale).find((item) => item.slug === slug);
}

/** Nested-page subroutes for the core shell (/<lang>/media/<slug>/). */
export function mediaSubroutes(): Array<{ slug: string }> {
  return [
    ...MEDIA_LIBRARY_SLUGS.map((slug) => ({ slug })),
    ...getMediaItems().map((item) => ({ slug: item.slug })),
  ];
}

/** Library page documents for the build-time search fold (one per category). */
export function readMediaLibrarySearchDocs(dir: string, locale?: string): Array<{
  slug: MediaType; title: string; description: string;
}> {
  const zh = normalizePostLocale(locale) !== 'en';
  const labels: Record<MediaType, [string, string]> = {
    movie: ['电影库', 'Film library'],
    game: ['游戏库', 'Game library'],
    book: ['书库', 'Book library'],
  };
  const items = itemsFor(dir, locale);
  return MEDIA_LIBRARY_SLUGS.map((type) => {
    const count = items.filter((item) => item.type === type).length;
    return {
      slug: type,
      title: labels[type][zh ? 0 : 1],
      description: zh ? `共 ${count} 条 · 可排序、搜索与查看评分统计` : `${count} entries · sortable, searchable, with rating stats`,
    };
  });
}

/**
 * Search-only documents folded into full_index.json at build time (same
 * channel as collections/friends). Explicit data dir + locale so astro.config
 * can call this without a DataSource. Never carries the full-review body —
 * the post is already indexed on its own.
 */
export function readMediaSearchDocs(dir: string, locale?: string): Array<{
  slug: string; mediaType: MediaType; title: string; description: string;
}> {
  return itemsFor(dir, locale).map((item) => {
    const metadata = [...item.creator, ...item.country, ...item.tags].join(' · ');
    return {
      slug: item.slug,
      mediaType: item.type,
      title: item.title,
      description: [metadata, item.review].filter(Boolean).join(' — ').slice(0, 220),
    };
  });
}
