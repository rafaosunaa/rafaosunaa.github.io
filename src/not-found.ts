import { initialLanguage, saveLanguage, type Language } from './locale'

const labels = {
  es: [
    'Idioma',
    'Página no encontrada',
    'Puede que el enlace esté roto o que la página haya cambiado de sitio.',
    'Volver al inicio',
    'Ver proyectos',
  ],
  en: ['Language', 'Page not found', 'The link may be broken or the page may have moved.', 'Back to home', 'View projects'],
  fr: [
    'Langue',
    'Page introuvable',
    'Le lien est peut-être rompu ou la page a été déplacée.',
    'Retour à l’accueil',
    'Voir les projets',
  ],
}
const selector = document.querySelector('select')!

function show(language: Language) {
  const [languageLabel, title, description, home, projects] = labels[language]
  document.documentElement.lang = language
  document.title = '404 · ' + title + ' — Rafael Osuna Ventura'
  document.querySelector('#heading')!.textContent = title
  document.querySelector('p')!.textContent = description
  document.querySelector('.close')!.setAttribute('aria-label', home)
  document.querySelector('.home span')!.textContent = home
  document.querySelector('.projects span')!.textContent = projects
  selector.setAttribute('aria-label', languageLabel)
  selector.value = language
}

show(initialLanguage())
selector.hidden = false
selector.addEventListener('change', () => {
  const language = selector.value as Language
  show(language)
  saveLanguage(language)
})
