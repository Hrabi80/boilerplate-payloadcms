import { defineRouting } from 'next-intl/routing'

export const locales = ['en', 'fr'] as const
export type AppLocale = (typeof locales)[number]
export const DEFAULT_LOCALE: AppLocale = 'en'

export function resolveLocale(locale?: string | null): AppLocale {
  if (!locale) return DEFAULT_LOCALE
  return locales.includes(locale as AppLocale) ? (locale as AppLocale) : DEFAULT_LOCALE
}

export const routing = defineRouting({
  locales: [...locales],
  defaultLocale: DEFAULT_LOCALE,
  // Default locale (en) lives at the root, others are prefixed (/fr, etc.)
  localePrefix: 'as-needed',
  // Keep middleware from adding duplicate `Link` header hreflang entries.
  alternateLinks: false,
  // Force default locale unless user explicitly switches
  localeDetection: false,
  // Locale is resolved from the URL, so avoid setting NEXT_LOCALE on every response.
  localeCookie: false,
})

export function getLocalePrefix(locale?: string | null): string {
  const effectiveLocale = resolveLocale(locale ?? DEFAULT_LOCALE)
  return effectiveLocale === DEFAULT_LOCALE ? '' : `/${effectiveLocale}`
}

export function buildLocalizedPath(path: string, locale?: string | null): string {
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '/'
  const prefix = getLocalePrefix(locale)

  if (!prefix) {
    return normalizedPath === '' ? '/' : normalizedPath
  }

  return normalizedPath === '/' ? prefix : `${prefix}${normalizedPath}`
}
