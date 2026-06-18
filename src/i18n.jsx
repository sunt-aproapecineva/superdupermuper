import { createContext, useContext, useState, useCallback } from 'react'

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('en')
  const toggle = useCallback(() => setLang((l) => (l === 'ro' ? 'en' : 'ro')), [])
  // t(obj) where obj = { ro, en } | string; falls back to en
  const t = useCallback((obj) => {
    if (obj == null) return ''
    if (typeof obj === 'string') return obj
    return obj[lang] ?? obj.en ?? obj.ro ?? ''
  }, [lang])
  return (
    <I18nContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
