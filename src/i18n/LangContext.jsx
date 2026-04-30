import { createContext, useContext, useState } from 'react'
import { translations } from './translations.js'

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(
    () => localStorage.getItem('oq-lang') || 'en'
  )

  function setLang(l) {
    setLangState(l)
    localStorage.setItem('oq-lang', l)
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  const dict = translations[lang]

  function t(key) {
    return key.split('.').reduce((obj, k) => obj?.[k], dict) ?? key
  }

  return { lang, setLang, t }
}
