'use client'

import React from 'react'
import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <select
      value={locale}
      onChange={handleChange}
      className="border rounded px-2 py-1 bg-transparent text-sm cursor-pointer"
    >
      {routing.locales.map((loc) => (
        <option key={loc} value={loc} className="text-black">
          {loc.toUpperCase()}
        </option>
      ))}
    </select>
  )
}
