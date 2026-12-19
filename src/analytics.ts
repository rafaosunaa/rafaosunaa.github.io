// The public site token is not an API key. Never send preview or local traffic.
const token = import.meta.env.VITE_CF_ANALYTICS_TOKEN
export const available = location.origin === 'https://rafaelosuna.dev' && /^[a-f0-9]{32}$/i.test(token ?? '')
const key = 'portfolio-analytics'

export function consented() {
  try { return localStorage.getItem(key) === 'yes' } catch { return false }
}

export function setConsent(allow: boolean) {
  try {
    if (allow) localStorage.setItem(key, 'yes')
    else localStorage.removeItem(key)
  } catch { return false }
  return true
}

export function startAnalytics() {
  if (!available || !consented()) return
  const script = document.createElement('script')
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  script.dataset.cfBeacon = JSON.stringify({ token, spa: false })
  script.referrerPolicy = 'no-referrer'
  document.head.append(script)
}
