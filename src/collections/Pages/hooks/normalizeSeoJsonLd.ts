import type { CollectionAfterReadHook } from 'payload'

type JsonLdEntry = {
  additionalFields?: unknown
  rawJson?: unknown
}

const normalizeEntry = (entry: JsonLdEntry): void => {
  if (entry.additionalFields === undefined) {
    entry.additionalFields = {}
  }

  if (entry.rawJson === undefined) {
    entry.rawJson = {}
  }
}

export const normalizeSeoJsonLd: CollectionAfterReadHook = ({ doc }) => {
  const entries = doc?.meta?.jsonLd
  if (!Array.isArray(entries)) {
    return doc
  }

  entries.forEach((entry) => {
    if (!entry || typeof entry !== 'object') return
    normalizeEntry(entry as JsonLdEntry)
  })

  return doc
}
