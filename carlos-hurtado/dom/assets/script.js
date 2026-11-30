// Cambiar texto, consultar y modificar atributos y alternar clases.
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
menuButton.addEventListener('click', () => {
  const abierto = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!abierto));
  menu.classList.toggle('open', !abierto);
  menuButton.textContent = abierto ? 'Menú ☰' : 'Cerrar ×';
});
// Cambiar contraste mediante una clase CSS.
const theme = document.querySelector('#theme');
theme.addEventListener('click', () => {
  const oscuro = document.body.classList.toggle('dark');
  theme.setAttribute('aria-pressed', String(oscuro));
  theme.textContent = oscuro ? 'Contraste claro' : 'Cambiar contraste';
});
// Los eventos focus y blur modifican estilos directamente.
document.querySelectorAll('a, button').forEach(elemento => {
  elemento.addEventListener('focus', () => { elemento.style.outline = '3px solid #d79570'; });
  elemento.addEventListener('blur', () => { elemento.style.outline = ''; });
});
// Crear, insertar y eliminar un mensaje en la página de perfil.
const destacar = document.querySelector('#highlight');
if (destacar) {
  destacar.addEventListener('click', () => {
    const lista = document.querySelector('.skills');
    const activo = lista.classList.toggle('emphasis');
    const anterior = document.querySelector('#mensaje-habilidades');
    if (anterior) anterior.remove();
    if (activo) {
      const mensaje = document.createElement('p');
      mensaje.id = 'mensaje-habilidades';
      mensaje.textContent = 'Habilidades destacadas.';
      destacar.insertAdjacentElement('beforebegin', mensaje);
    }
    destacar.textContent = activo ? 'Quitar destacado' : 'Destacar habilidades';
  });
}
