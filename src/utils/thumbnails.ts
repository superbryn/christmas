const THUMBNAIL_MODULES = import.meta.glob<string>(
  '../assets/thumbnails/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, import: 'default' },
)

/**
 * Normalize author names and filenames so "Athul Krishna S.jpg",
 * "athul-krishna-s.png", and "athul_krishna_s.webp" all match cleanly.
 */
function normalizeKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

const THUMBNAIL_MAP = new Map<string, string>()

for (const [path, url] of Object.entries(THUMBNAIL_MODULES)) {
  const filename = path.split('/').pop() ?? ''
  const stem = filename.replace(/\.[^.]+$/, '')
  const key = normalizeKey(stem)
  if (key) {
    THUMBNAIL_MAP.set(key, url)
  }
}

export function getAuthorThumbnail(author: string): string | undefined {
  return THUMBNAIL_MAP.get(normalizeKey(author))
}
