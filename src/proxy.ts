import createMiddleware from 'next-intl/middleware'
import { NextRequest } from 'next/server'
import { routing } from './i18n/routing'

const i18nMiddleware = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  return i18nMiddleware(request)
}

export const config = {
  // Only locale-routed pages should pass through i18n middleware.
  // SEO xml endpoints are handled directly by route handlers.
  matcher: ['/((?!admin|api|_next|_vercel|_seo|.*\\..*).*)'],
}
