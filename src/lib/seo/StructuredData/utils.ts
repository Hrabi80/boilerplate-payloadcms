import type { JsonLdNode } from './types'

// Small JSON-LD helpers kept separate from page/Payload-specific logic.
export const asNonEmptyString = (value: unknown): string | null => {
  if (typeof value !== 'string') return null
  const normalized = value.trim()
  return normalized || null
}

export const isRecord = (value: unknown): value is Record<string, unknown> => {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

export const isJsonLdNode = (value: unknown): value is JsonLdNode => {
  return Array.isArray(value) || isRecord(value)
}

export const isEmptyJsonLdNode = (value: JsonLdNode): boolean => {
  if (Array.isArray(value)) return value.length === 0
  return Object.keys(value).length === 0
}

export const toAbsoluteURL = (value: string, baseURL: string): string | null => {
  try {
    return new URL(value, baseURL).toString()
  } catch {
    return null
  }
}

// Prevent embedded JSON-LD from accidentally closing the script tag.
export const serializeJsonLd = (value: JsonLdNode): string => {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
