import { getServerSideURL } from '@/utilities/getURL'

import type { JsonLdNode, PageForStructuredData } from './types'
import { buildJsonLdNode } from './node'
import { serializeJsonLd, toAbsoluteURL } from './utils'

// Page-level composition: resolve absolute URL, build nodes, and remove exact duplicates.
export const buildPageStructuredData = (args: {
  page: PageForStructuredData | null
}): JsonLdNode | null => {
  const { page } = args

  if (!page) return null

  const entries = page.meta?.jsonLd
  if (!Array.isArray(entries) || entries.length === 0) return null

  const baseURL = getServerSideURL()
  const pagePath = page.slug === 'home' ? '/' : `/${page.slug}`
  const pageURL = toAbsoluteURL(pagePath, baseURL) ?? baseURL

  const dedupedNodes: JsonLdNode[] = []
  const seen = new Set<string>()

  for (const entry of entries) {
    const node = buildJsonLdNode({
      entry,
      page,
      pageURL,
      baseURL,
    })

    if (!node) continue

    const serializedNode = serializeJsonLd(node)
    if (seen.has(serializedNode)) continue

    seen.add(serializedNode)
    dedupedNodes.push(node)
  }

  if (dedupedNodes.length === 0) return null
  if (dedupedNodes.length === 1) return dedupedNodes[0]

  return dedupedNodes
}
