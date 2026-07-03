import { getRequestConfig } from 'next-intl/server'
import { resolveLocale } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale
  const locale = resolveLocale(requested)

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  }
})
