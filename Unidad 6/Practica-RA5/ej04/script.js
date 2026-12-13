/**
 * Ejercicio 4 · Reserva de mesa
 * Autor/a: Germán Villar
 * Qué hace este fichero: Gestiona el formulario de reservas,
 * controla sus campos y muestra las reservas realizadas.
 */
document.addEventListener('DOMContentLoaded', () => {

  /*
   * 1. SELECCIÓN DE ELEMENTOS
   * Guardamos referencias a los elementos del HTML que
   * necesitamos modificar o en los que vamos a escuchar eventos.
   */
  const formulario = document.getElementById('form-reserva');
  const nombre = document.getElementById('nombre');
  const contador = document.getElementById('contador');
  const personas = document.getElementById('personas');
  const infoMesa = document.getElementById('info-mesa');
  const comentario = document.getElementById('comentario');
  const reservas = document.getElementById('reservas');

    /*
   * 2. CONTADOR DE CARACTERES
   * Actualizamos el contador cada vez que cambia el contenido
   * del nombre y resaltamos el límite a partir de 35 caracteres.
   */
  nombre.addEventListener('input', () => {
    const cantidad = nombre.value.length;

    contador.textContent = cantidad;
    contador.classList.toggle('limite', cantidad >= 35);
  });

    /*
   * 3. CAMBIO DE COMENSALES
   * Actualizamos el texto de la mesa cuando el usuario
   * selecciona una cantidad diferente de comensales.
   */
  personas.addEventListener('change', () => {
    infoMesa.textContent = `Mesa para ${personas.value}`;
  });

    /*
   * 4. BORRAR COMENTARIOS CON ESCAPE
   * Si el usuario pulsa Escape mientras escribe un comentario,
   * vaciamos automáticamente el campo.
   */
  comentario.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      comentario.value = '';
    }
  });

    /*
   * 5. RESALTAR EL CAMPO ACTIVO
   * Utilizamos focusin y focusout en el formulario para detectar
   * cuándo el usuario entra o sale de cada campo.
   */
  formulario.addEventListener('focusin', (e) => {
    const grupo = e.target.closest('.grupo');

    if (grupo) {
      grupo.classList.add('activo');
    }
  });

  formulario.addEventListener('focusout', (e) => {
    const grupo = e.target.closest('.grupo');

    if (grupo) {
      grupo.classList.remove('activo');
    }
  });

    /*
   * 6. ENVIAR Y REGISTRAR LA RESERVA
   * Evitamos que el formulario se envíe de forma tradicional.
   * Comprobamos el nombre y añadimos la reserva a la lista.
   */
  formulario.addEventListener('submit', (e) => {

    // Evitamos que la página se recargue al enviar el formulario.
    e.preventDefault();

    // Comprobamos que el nombre no esté vacío.
    const nombreReserva = nombre.value.trim();

    if (nombreReserva === '') {
      nombre.focus();
      return;
    }

    // Creamos un elemento de lista para mostrar la reserva.
    const reserva = document.createElement('li');

    reserva.textContent = `[${personas.value} pers.] ${nombreReserva} — ${comentario.value}`;

    reservas.appendChild(reserva);

    // Reiniciamos el formulario después de guardar la reserva.
    formulario.reset();

    // Actualizamos el contador y el texto de la mesa tras el reinicio.
    contador.textContent = nombre.value.length;
    contador.classList.remove('limite');
    infoMesa.textContent = `Mesa para ${personas.value}`;

  });

});