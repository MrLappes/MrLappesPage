import { watch } from 'vue'

const NOINDEX_PREFIXES = ['/recipes/admin', '/recipes/report', '/go/']
const MARK = 'data-showcase-robots'

function isNoindexPath(path) {
  return NOINDEX_PREFIXES.some((p) => path === p.replace(/\/$/, '') || path.startsWith(p.endsWith('/') ? p : `${p}/`))
}

// Sets <meta name="robots" content="noindex"> on the pages robots.txt disallows and
// removes it elsewhere. Only the tag made here is touched; NotFound owns its own.
export function applyRobots(to) {
  if (typeof document === 'undefined') return
  const existing = document.head.querySelector(`meta[${MARK}]`)
  const value = to.meta?.robots || (isNoindexPath(to.path) ? 'noindex' : null)
  if (!value) {
    existing?.remove()
    return
  }
  if (existing) {
    existing.setAttribute('content', value)
    return
  }
  const meta = document.createElement('meta')
  meta.name = 'robots'
  meta.content = value
  meta.setAttribute(MARK, '')
  document.head.appendChild(meta)
}

// Per-locale title and description from meta.titleKey / meta.descriptionKey.
// Routes without keys keep the page's own title and description.
export function installDocumentMeta(router, i18n) {
  if (typeof document === 'undefined') return
  const base = { title: document.title }
  const descriptionTag = () => document.head.querySelector('meta[name="description"]')
  base.description = descriptionTag()?.getAttribute('content') ?? null
  const apply = () => {
    const meta = router.currentRoute.value.meta || {}
    const { t } = i18n.global
    document.title = meta.titleKey ? t(meta.titleKey) : base.title
    const tag = descriptionTag()
    if (tag && (meta.descriptionKey || base.description !== null)) {
      tag.setAttribute('content', meta.descriptionKey ? t(meta.descriptionKey) : base.description)
    }
  }
  watch([() => router.currentRoute.value, () => i18n.global.locale.value], apply, { immediate: true, flush: 'post' })
}
