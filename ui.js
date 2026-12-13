// Shared navigation, reading position and contact actions.
const menu = document.querySelector('.menu');
const nav = document.getElementById('primary');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) closeMenu();
});
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const status = button.closest('aside').querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = 'Copied ' + button.dataset.copy;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(button.previousElementSibling);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Address selected. Use your device’s Copy command.';
    }
  });
});
const progress = document.querySelector('.progress');
if (progress) {
  const links = Array.from(document.querySelectorAll('.reading .jumps a'));
  const article = document.querySelector('article');
  const updateReading = () => {
    const bounds = article.getBoundingClientRect();
    const fraction = (window.innerHeight - bounds.top) / bounds.height;
    progress.style.transform = 'scaleX(' + Math.min(1,Math.max(0,fraction)) + ')';
    let active;
    for (const link of links) {
      if (document.querySelector(link.hash).getBoundingClientRect().top <= 155) active = link;
    }
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  };
  window.addEventListener('scroll',updateReading,{passive:true});
  window.addEventListener('resize',updateReading);
  updateReading();
}
