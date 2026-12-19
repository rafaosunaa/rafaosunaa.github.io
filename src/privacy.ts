import { initialLanguage, saveLanguage, type Language } from './locale'
import { available, consented, setConsent } from './analytics'

const en = [
  'Privacy',
  'Rafael Osuna Ventura is responsible for this personal portfolio. For questions about your data, contact ',
  'Contact',
  'If you email me, I use your address and message to respond. My legal basis is the legitimate interest in handling your request or, if you request a proposal, taking steps before entering a contract. I keep correspondence as long as needed to respond and for any applicable statutory periods.',
  'Hosting and external services',
  'GitHub Pages hosts this site and logs IP addresses for security. Google provides Gmail. These providers may process data outside the European Economic Area. Their policies describe the safeguards. External links lead to sites with their own terms.',
  'Browser preferences',
  'This site stores your language and theme in local storage until you change them or clear site data. Terminal commands run on your device.',
  'Analytics',
  'Visitor analytics are disabled on this site.',
  'Your rights',
  'Where applicable, you can email me to request access, correction, erasure, restriction or portability, or to object to processing. You may withdraw consent and lodge a complaint with the Spanish Data Protection Agency.',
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
  'Mesure d’audience',
  'La mesure d’audience est désactivée sur ce site.',
  'Vos droits',
  'Vous pouvez demander par courriel l’accès, la rectification, l’effacement, la limitation ou la portabilité des données, ou vous opposer au traitement, selon le cas. Vous pouvez retirer votre consentement et déposer une réclamation auprès de l’agence espagnole de protection des données.',
  'Retour au portfolio',
]
const options = {
  es: ['Idioma','Solo con tu autorización, Cloudflare Web Analytics medirá visitas y rendimiento en el portfolio sin cookies publicitarias. La elección se guarda en este navegador. Puedes retirarla aquí para las siguientes visitas.', 'Permitir analítica','Retirar consentimiento','No se pudo guardar la preferencia.'],
  en: ['Language','Only with your consent will Cloudflare Web Analytics measure visits and performance on the portfolio without advertising cookies. Your choice is saved in this browser. You can withdraw it here for future visits.', 'Allow analytics','Withdraw consent','Could not save your preference.'],
  fr: ['Langue','Avec votre accord, Cloudflare Web Analytics mesurera les visites et les performances du portfolio sans cookies publicitaires. Ce choix est enregistré dans votre navigateur. Vous pouvez le retirer ici pour vos prochaines visites.', 'Autoriser la mesure', 'Retirer mon accord','Impossible d’enregistrer ce choix.'],
}
const nodes = [...document.querySelectorAll('article h1, article h2, article p, .return')]
const email = document.querySelector('a[href^="mailto:"]')!
const es = nodes.map(node => node.textContent ?? '')
es[1] = nodes[1].firstChild!.textContent!
const select = document.querySelector('select')!
const button = document.querySelector('button')!
function render(lang: Language) {
  const copy = { es, en, fr }[lang]
  document.documentElement.lang = lang
  document.title = copy[0] + ' · Rafael Osuna Ventura'
  nodes.forEach((node,i) => { node.textContent = copy[i] })
  nodes[1].append(email, '.')
  document.querySelector('.bar a')!.setAttribute('aria-label',copy[copy.length-1])
  select.value = lang
  select.setAttribute('aria-label',options[lang][0])
  if (available) {
    document.getElementById('options')!.hidden = false
    document.getElementById('measurement')!.textContent = options[lang][1]
    button.textContent = options[lang][consented() ? 3 : 2]
    button.setAttribute('aria-pressed',String(consented()))
  }
}
render(initialLanguage())
select.hidden = false
select.onchange = () => {
  saveLanguage(select.value as Language)
  render(select.value as Language)
}
button.onclick = () => {
  const lang = select.value as Language
  if (setConsent(!consented())) render(lang)
  else document.querySelector('[role=status]')!.textContent = options[lang][4]
}
