// Menú adaptable: consulta y modifica atributos, clases y texto.
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Cerrar ×' : 'Menú ☰';
});
// Contraste: conserva la preferencia durante la navegación.
const theme = document.querySelector('#theme');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
  theme.textContent = dark ? 'Contraste claro' : 'Cambiar contraste';
}
try { applyTheme(localStorage.getItem('contraste') === 'oscuro'); } catch (_) {}
theme.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  try { localStorage.setItem('contraste', dark ? 'oscuro' : 'claro'); } catch (_) {}
});
// El foco del teclado modifica un estilo y lo restaura al salir.
document.querySelectorAll('a, button').forEach(element => {
  element.addEventListener('focus', () => { element.style.outline = '3px solid #d79570'; });
  element.addEventListener('blur', () => { element.style.outline = ''; });
});
// Se crea, inserta y elimina un mensaje al destacar las habilidades.
const highlight = document.querySelector('#highlight');
if (highlight) {
  highlight.addEventListener('click', () => {
    const list = document.querySelector('.skills');
    const active = list.classList.toggle('emphasis');
    const previous = document.querySelector('#skill-note');
    if (previous) previous.remove();
    if (active) {
      const note = document.createElement('p');
      note.id = 'skill-note';
      note.textContent = 'Habilidades destacadas.';
      highlight.insertAdjacentElement('beforebegin', note);
    }
    highlight.textContent = active ? 'Quitar destacado' : 'Destacar habilidades';
  });
}
