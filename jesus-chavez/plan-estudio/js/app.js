document.querySelectorAll('.plan-btn').forEach((boton) => {
  boton.addEventListener('click', () => {
    const plan = boton.dataset.plan;
    document.querySelector('#mensaje-plan').textContent = `Plan ${plan} seleccionado. ¡Organiza tu semana y comienza!`;
  });
});
