import type { PluginManifest } from '../types';
import { mediaSubroutes } from './data';
import MediaPage from './MediaPage.astro';
import MediaDetail from './MediaDetail.astro';
import NavMediaLink from './NavMediaLink.astro';

/** Film-reel badge for search result cards (the plugin owns its type icon). */
const MEDIA_BADGE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>';

/**
 * 影音插件 — films / TV shows / games / books shelf.
 *   /<locale>/media/        overview: four poster shelves
 *   /<locale>/media/<type>/ library: full category shelf (movie/tv/game/book)
 *   /<locale>/media/<slug>/ detail: cover, rating, short review, full-review link
 * Content lives in data/plugins/media/; full reviews stay in the post system
 * and are referenced by reviewPostId (never duplicated).
 */
export const media: PluginManifest = {
  id: 'media',
  featureFlag: 'enabled',
  name: '影音插件（media）',
  pages: {
    media: {
      route: 'media',
      component: MediaPage,
      nested: { component: MediaDetail, subroutes: mediaSubroutes },
    },
  },
  slots: [{ slot: 'nav-link', component: NavMediaLink, order: 25 }],
  postTypes: [{ type: 'media', badge: { label: '影音', icon: MEDIA_BADGE_ICON } }],
  settingsSchema: ['media'],
};

export default media;
