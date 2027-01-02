/**
 * 一键发布 — 把草稿状态的文章直接变成已发布状态。
 *
 * 需要同时更新两处，顺序很关键：
 *   1. data/posts/index.json    —— 先改索引里的 status
 *   2. data/posts/<id>/index.md —— 再改 frontmatter 里的 status
 *
 * 先写 index.json 是因为浏览器端写 index.md 时 dev server 会触发自动 git
 * 提交（workspace.json 的 gitAutoCommit），放在后面才能让一次提交同时带上
 * 两个文件的状态变更。
 */
import { readText, writeText, reindexPosts } from './dataAccess'
import { readPostIndex, writePostIndex } from './postIndex'

/** frontmatter 块：开头 --- … 结尾 ---（兼容 BOM 与 CRLF） */
const FRONTMATTER_RE = /^(\uFEFF?---\r?\n)([\s\S]*?)(\r?\n---[ \t]*(?:\r?\n|$))/

/**
 * 只改 frontmatter 里的 status，正文和其他字段（注释、顺序）原样保留。
 * 没有 frontmatter 时补一个最小块。
 */
export function setFrontmatterStatus(content: string, status: string): string {
  const match = content.match(FRONTMATTER_RE)
  if (!match) {
    return `---\nstatus: ${status}\n---\n\n${content.replace(/^\uFEFF/, '')}`
  }
  const eol = match[1].endsWith('\r\n') ? '\r\n' : '\n'
  const lines = match[2].split(/\r?\n/)
  const statusIndex = lines.findIndex((line) => /^status\s*:/.test(line))
  if (statusIndex >= 0) lines[statusIndex] = `status: ${status}`
  else lines.push(`status: ${status}`)
  return `${match[1]}${lines.join(eol)}${match[3]}${content.slice(match[0].length)}`
}

/** 找到文章正文文件：优先文件夹形态 index.md，其次扁平 <id>.md。 */
async function resolvePostFile(id: string): Promise<{ path: string; content: string } | null> {
  const candidates = [`data/posts/${id}/index.md`, `data/posts/${id}.md`]
  for (const path of candidates) {
    const content = await readText(path)
    if (typeof content === 'string') return { path, content }
  }
  return null
}

export interface PublishPostResult {
  ok: boolean
  status?: 'published'
  error?: string
}

/** 一键发布：把文章在 index.json 和 index.md 里的 status 都改成 published。 */
export async function publishPost(id: string): Promise<PublishPostResult> {
  const postId = String(id || '').trim()
  if (!postId) return { ok: false, error: 'Missing post id' }

  const file = await resolvePostFile(postId)
  if (!file) return { ok: false, error: `Post file not found: ${postId}` }

  const updated = setFrontmatterStatus(file.content, 'published')
  const index = await readPostIndex()
  const entry = index[postId]
  const previousStatus = entry?.status

  // 1) 先更新 index.json
  if (entry) {
    entry.status = 'published'
    const indexOk = await writePostIndex(index)
    if (!indexOk) return { ok: false, error: 'Failed to update data/posts/index.json' }
  }

  // 2) 再写 index.md（浏览器端这一步会带上自动 git 提交）
  const mdOk = await writeText(file.path, updated)
  if (!mdOk) {
    // 回滚索引，避免两份状态不一致
    if (entry) {
      entry.status = previousStatus
      await writePostIndex(index)
    }
    return { ok: false, error: `Failed to update ${file.path}` }
  }

  // 3) index.json 里还没有这篇文章（索引过期/缺失）→ 全量重建补上
  if (!entry) {
    try { await reindexPosts() } catch { /* 下次刷新列表时还会再索引 */ }
  }

  return { ok: true, status: 'published' }
}
