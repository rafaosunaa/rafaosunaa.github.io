import { initialLanguage, saveLanguage, type Language } from './locale'


const en = [
  'Privacy',
  'Rafael Osuna Ventura is responsible for this personal portfolio. For questions about your data, contact ',
  'Contact',
  'If you email me, I use your address and message to respond. My legal basis is the legitimate interest in handling your request or, if you request a proposal, taking steps before entering a contract. I keep correspondence as long as needed to respond and for any applicable statutory periods.',
  'Hosting and external services',
  'GitHub Pages hosts this site and logs IP addresses for security. Google provides Gmail. These providers may process data outside the European Economic Area. Their policies describe the safeguards. External links lead to sites with their own terms.',
  'Browser preferences',
  'This site stores your language and theme in local storage until you change them or clear site data. Terminal commands run on your device.',
  'Your rights',
  'Where applicable, you can email me to request access, correction, erasure, restriction or portability, or to object to processing. You may lodge a complaint with the Spanish Data Protection Agency.',
  'Back to portfolio',
]
const fr = [
  'Confidentialité',
  'Rafael Osuna Ventura est responsable de ce portfolio personnel. Pour toute question sur vos données, écrivez à ',
  'Contact',
  'Si vous m’écrivez, j’utilise votre adresse et votre message pour répondre. Le traitement repose sur l’intérêt légitime de répondre à votre demande ou sur des mesures précontractuelles si vous demandez une offre. Je conserve les échanges le temps nécessaire au traitement de la demande et pendant les délais légaux applicables.',
  'Hébergement et services externes',
  'GitHub Pages héberge ce site et journalise les adresses IP à des fins de sécurité. Google fournit Gmail. Ces prestataires peuvent traiter des données hors de l’Espace économique européen. Leurs politiques détaillent les garanties applicables. Les sites externes ont leurs propres conditions.',
  'Préférences du navigateur',
  'La langue et le thème sont enregistrés localement jusqu’à leur modification ou la suppression des données du site. Les commandes du terminal sont exécutées sur votre appareil.',
  'Vos droits',
  'Vous pouvez demander par courriel l’accès, la rectification, l’effacement, la limitation ou la portabilité des données, ou vous opposer au traitement, selon le cas. Vous pouvez déposer une réclamation auprès de l’agence espagnole de protection des données.',
  'Retour au portfolio',
]
const nodes = [...document.querySelectorAll('article h1, article h2, article p, .return')]
const email = document.querySelector('a[href^="mailto:"]')!
const es = nodes.map(node => node.textContent ?? '')
es[1] = nodes[1].firstChild!.textContent!
const select = document.querySelector('select')!
function render(lang: Language) {
  const copy = { es, en, fr }[lang]
  document.documentElement.lang = lang
  document.title = copy[0] + ' · Rafael Osuna Ventura'
  nodes.forEach((node,i) => { node.textContent = copy[i] })
  nodes[1].append(email, '.')
  document.querySelector('.bar a')!.setAttribute('aria-label',copy[copy.length-1])
  select.value = lang
  select.setAttribute('aria-label', { es: 'Idioma', en: 'Language', fr: 'Langue' }[lang])
}
render(initialLanguage())
select.hidden = false
select.onchange = () => {
  saveLanguage(select.value as Language)
  render(select.value as Language)
}
