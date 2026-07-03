import type { JsonLdNode, PageJsonLdEntry } from './types'
import { isEmptyJsonLdNode, isJsonLdNode } from './utils'

// Raw mode keeps advanced JSON-LD entered in Payload intact.
export const getRawJsonLd = (entry: PageJsonLdEntry): JsonLdNode | null => {
  const rawValue = entry.rawJson

  if (isJsonLdNode(rawValue)) return isEmptyJsonLdNode(rawValue) ? null : rawValue

  if (typeof rawValue !== 'string') return null

  try {
    const parsed = JSON.parse(rawValue)
    if (!isJsonLdNode(parsed)) return null
    return isEmptyJsonLdNode(parsed) ? null : parsed
  } catch {
    return null
  }
}
