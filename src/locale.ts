export type Language = 'es' | 'en' | 'fr'
const storageKey = 'portfolio-language'

export function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'es' || saved === 'en' || saved === 'fr') return saved
  } catch {
    // The selector still works when storage is unavailable.
  }
  return 'es'
}

export function saveLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language)
  } catch {
    // The selector still works when storage is unavailable.
  }
}
