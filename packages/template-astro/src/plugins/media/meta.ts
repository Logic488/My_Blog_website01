/**
 * Serializable metadata for the media plugin (Manager + settings).
 * Keep in sync with manifest.ts — the manager cannot import the manifest
 * itself because it pulls .astro components.
 */
export const mediaMeta = {
  id: 'media',
  key: 'media',
  name: 'Media 影音',
  description: '电影、电视剧、游戏与书的封面陈列、评分与简评，可关联长文评测',
  featureFlag: 'enabled',
  schemaId: 'chronicle:media',
  filePath: 'data/plugins/media/config.yml',
  format: 'yaml' as const,
  storage: 'file' as const,
  builtin: true,
  contentEditor: true,
  contentFile: 'data/plugins/media/content.yml',
  contentKeys: ['items'],
  dataFiles: ['data/plugins/media/content.yml'],
  contentType: {
    dir: 'data/plugins/media',
    idFrom: 'filename' as const,
    file: 'content.yml',
    format: 'yaml' as const,
  },
};

export default mediaMeta;
