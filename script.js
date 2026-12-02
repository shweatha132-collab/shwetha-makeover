const languageToggle = document.getElementById('languageToggle');
if (languageToggle) {
  languageToggle.addEventListener('click', () => {
    const kannada = document.body.classList.toggle('kn-primary');
    languageToggle.textContent = kannada ? 'English' : 'ಕನ್ನಡ';
    languageToggle.setAttribute('aria-label', kannada ? 'Switch to English' : 'Switch to Kannada');
    document.documentElement.lang = kannada ? 'kn' : 'en';
  });
}
const menuToggle = document.getElementById('menuToggle');
const menuPanel = document.getElementById('menuPanel');
const menuScrim = document.getElementById('menuScrim');
function setMenu(open) {
  menuPanel.hidden = !open;
  menuScrim.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
}
menuToggle.addEventListener('click', () => setMenu(menuPanel.hidden));
menuScrim.addEventListener('click', () => setMenu(false));
menuPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
document.getElementById('year').textContent = new Date().getFullYear();
