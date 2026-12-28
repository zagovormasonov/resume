let chosen
try { chosen = localStorage.getItem('language') } catch {}
function setLanguage(lang) {
  document.documentElement.lang = lang
  document.title = (lang === 'ru' ? 'Александр Новосельцев' : 'Alexander Novoseltsev') + ' — AI Developer & AI Product Manager'
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.lang === lang)
  })
}
const locale = new Intl.Locale(navigator.language)
setLanguage(chosen || (locale.region === 'RU' || (!locale.region && locale.language === 'ru') ? 'ru' : 'en'))
if (!chosen && location.protocol.startsWith('http')) {
  fetch('/api/region').then(r => r.ok ? r.json() : null).then(data => {
    if (!chosen && data?.country) setLanguage(data.country === 'RU' ? 'ru' : 'en')
  }).catch(() => {})
}
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(document.documentElement.lang)
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.onclick = () => {
      chosen = button.dataset.lang
      setLanguage(chosen)
      try { localStorage.setItem('language', chosen) } catch {}
    }
  })
})
