
/**
 * Ejercicio 2 · Panel de eventos del lienzo
 * Autor/a: Germán Villar
 * Qué hace este fichero: Gestiona los eventos del ratón,
 * teclado y formulario de búsqueda.
 */
document.addEventListener('DOMContentLoaded', () => {

  /*
   * 1. SELECCIÓN DE ELEMENTOS
   * Guardamos referencias a los elementos del HTML que
   * necesitamos modificar o en los que vamos a escuchar eventos.
   */
  const lienzo = document.getElementById('lienzo');
  const tipo = document.getElementById('tipo');
  const ventana = document.getElementById('ventana');
  const lienzoPos = document.getElementById('lienzo-pos');
  const tecla = document.getElementById('tecla');
  const formulario = document.getElementById('buscar');
  const mensaje = document.getElementById('mensaje');


  /*
   * 2. EVENTO MOUSEMOVE
   * Detectamos cuándo se mueve el ratón sobre el lienzo
   * para mostrar sus coordenadas en dos sistemas distintos.
   */
  lienzo.addEventListener('mousemove', (e) => {

    // Mostramos el nombre del evento.
    tipo.textContent = e.type;

    // Coordenadas respecto a la ventana del navegador.
    ventana.textContent = `X: ${e.clientX} / Y: ${e.clientY}`;

    // Coordenadas respecto al propio lienzo.
    lienzoPos.textContent = `X: ${e.offsetX} / Y: ${e.offsetY}`;

  });

  /*
   * 3. EVENTO DBLCLICK
   * Detectamos el doble clic sobre el lienzo para alternar
   * la clase resaltado y cambiar su apariencia visual.
   */
  lienzo.addEventListener('dblclick', () => {

    // Añadimos la clase si no existe y la quitamos si ya existe.
    lienzo.classList.toggle('resaltado');

    // Actualizamos el último evento registrado.
    tipo.textContent = 'dblclick';

  });

  /*
   * 4. EVENTO ALT + CLIC
   * Comprobamos si se pulsa Alt mientras hacemos clic
   * sobre el lienzo para identificar esta combinación.
   */
  lienzo.addEventListener('click', (e) => {

    // Comprobamos si la tecla Alt está pulsada.
    if (e.altKey) {
      tipo.textContent = 'Alt + clic';
    }

  });


  /*
   * 5. EVENTO KEYDOWN
   * Detectamos las teclas pulsadas en el documento.
   * Si el usuario está escribiendo en el buscador, no hacemos nada.
   */
  document.addEventListener('keydown', (e) => {

    // Evitamos detectar las teclas mientras se escribe en un input.
    if (e.target.tagName === 'INPUT') {
      return;
    }

    // Mostramos el nombre y el código de la tecla pulsada.
    tecla.textContent = `${e.key} / ${e.code}`;

    // Si se pulsa Escape, limpiamos los datos del panel.
    if (e.key === 'Escape') {
      tipo.textContent = '—';
      ventana.textContent = '—';
      lienzoPos.textContent = '—';
      tecla.textContent = '—';
    }

  });


  /*
   * 6. EVENTO SUBMIT
   * Controlamos el envío del formulario para evitar que la página
   * se recargue y mostrar el texto que ha introducido el usuario.
   */
  formulario.addEventListener('submit', (e) => {

    // Evitamos el comportamiento predeterminado del formulario.
    e.preventDefault();

    // Recuperamos el texto escrito y eliminamos espacios sobrantes.
    const busqueda = formulario.elements.q.value.trim();

    // Mostramos el texto que se buscaría.
    mensaje.textContent = `Buscarías: ${busqueda}`;

  });


});

