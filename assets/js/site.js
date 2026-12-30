// Langue (mémorisée) et ouverture directe d'un projet, y compris par les anciens liens #project=id
const root = document.documentElement;
const button = document.getElementById('lang');

function setLang(lang) {
  root.dataset.l = root.lang = lang;
  document.title = lang === 'en' ? 'Ugo Roccamatisi | Machine learning and physical systems' : 'Ugo Roccamatisi | Machine learning et systèmes physiques';
  try { localStorage.setItem('lang', lang); } catch (e) {}
}

function openFromHash() {
  const old = location.hash.startsWith('#project=');
  const id = decodeURIComponent(location.hash.replace(/^#(project=)?/, ''));
  const target = id && document.getElementById(id);
  if (!target) return;
  const details = target.querySelector(':scope > details, :scope > div > details');
  if (details) details.open = true;
  if (old || details) target.scrollIntoView();
}

let saved = 'fr';
try { saved = localStorage.getItem('lang') || 'fr'; } catch (e) {}
setLang(saved === 'en' ? 'en' : 'fr');
button.hidden = false;
button.addEventListener('click', () => setLang(root.lang === 'fr' ? 'en' : 'fr'));
window.addEventListener('hashchange', openFromHash);
window.addEventListener('load', openFromHash);
openFromHash();
