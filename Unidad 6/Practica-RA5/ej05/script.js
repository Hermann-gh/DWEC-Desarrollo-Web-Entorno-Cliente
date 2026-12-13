
/**
 * Ejercicio 5 · Películas favoritas
 * Autor/a: Germán Villar
 * Qué hace este fichero: Gestiona una lista de películas, permite marcarlas como favoritas, cambiar su posición y eliminarlas.
 */

document.addEventListener('DOMContentLoaded', () => {

  /*
   * 1. SELECCIÓN DE ELEMENTOS DEL HTML
   * Guardamos los elementos que necesitamos para gestionar
   * la lista de películas, el formulario y el contador.
   */

  const peliculas = document.getElementById('peliculas');
  const formulario = document.getElementById('form-peli');
  const titulo = document.getElementById('titulo');
  const contadorFavoritas = document.getElementById('favoritas');

  /*
   * 2. ACTUALIZAR EL CONTADOR DE FAVORITAS
   * Contamos las películas que tienen la clase fav y mostramos
   * el resultado en el elemento destinado al contador.
   */

  function actualizarContador() {

    // Seleccionamos las películas marcadas como favoritas.
    const favoritas = peliculas.querySelectorAll('li.fav');

    // Mostramos el número de películas favoritas.
    contadorFavoritas.textContent = favoritas.length;

  }

  /*
   * 3. GESTIONAR LAS ACCIONES DE LAS PELÍCULAS
   * Utilizamos la delegación de eventos para controlar los tres
   * botones de cada película desde un único manejador de click.
   */

  peliculas.addEventListener('click', (e) => {

    // Buscamos el botón de acción sobre el que se ha hecho clic.
    // closest permite localizarlo aunque pulsemos un elemento interior.
    const boton = e.target.closest('[data-accion]');

    // Si el clic no corresponde a ningún botón de acción, terminamos.
    if (!boton) return;

    // Localizamos la película a la que pertenece el botón.
    const pelicula = boton.closest('li');

    // Identificamos la acción mediante el atributo data-accion.
    const accion = boton.dataset.accion;

    // Marcamos o desmarcamos la película como favorita.
    if (accion === 'favorita') {

      pelicula.classList.toggle('fav');

      // Actualizamos el estado del botón para indicar si está activa.
      boton.setAttribute('aria-pressed', pelicula.classList.contains('fav'));

      // Actualizamos el contador de películas favoritas.
      actualizarContador();
    }

    // Subimos la película una posición si no es la primera.
    if (accion === 'subir' && pelicula.previousElementSibling) {

      pelicula.previousElementSibling.before(pelicula);
    }

    // Eliminamos la película seleccionada.
    if (accion === 'quitar') {

      pelicula.remove();

      // Actualizamos el contador por si hemos eliminado una favorita.
      actualizarContador();
    }

  });

  /*
   * 4. AÑADIR PELÍCULAS NUEVAS
   * Evitamos que el formulario recargue la página y creamos
   * una nueva película con sus tres botones de acción.
   */

  formulario.addEventListener('submit', (e) => {

    // Evitamos el comportamiento predeterminado del formulario.
    e.preventDefault();

    // Obtenemos el título y eliminamos los espacios sobrantes.
    const nombre = titulo.value.trim();

    // Si el campo está vacío, no añadimos ninguna película.
    if (nombre === '') return;

    // Creamos el elemento li que contendrá la nueva película.
    const pelicula = document.createElement('li');

    // Creamos el elemento span para mostrar el título.
    const texto = document.createElement('span');

    // Introducimos el título utilizando textContent.
    texto.textContent = nombre;

    // Añadimos el título a la película.
    pelicula.append(texto);

    // Creamos el botón para marcar la película como favorita.
    const botonFavorita = document.createElement('button');
    botonFavorita.type = 'button';
    botonFavorita.dataset.accion = 'favorita';
    botonFavorita.setAttribute('aria-pressed', 'false');
    botonFavorita.textContent = 'Favorita';

    // Creamos el botón para subir la película.
    const botonSubir = document.createElement('button');
    botonSubir.type = 'button';
    botonSubir.dataset.accion = 'subir';
    botonSubir.setAttribute('aria-label', `Subir ${nombre}`);
    botonSubir.textContent = '↑';

    // Creamos el botón para quitar la película.
    const botonQuitar = document.createElement('button');
    botonQuitar.type = 'button';
    botonQuitar.dataset.accion = 'quitar';
    botonQuitar.setAttribute('aria-label', `Quitar ${nombre}`);
    botonQuitar.textContent = '✕';

    // Añadimos los tres botones a la película.
    pelicula.append(botonFavorita, botonSubir, botonQuitar);

    // Incorporamos la película nueva al final de la lista.
    peliculas.append(pelicula);

    // Limpiamos el campo y devolvemos el foco al formulario.
    formulario.reset();
    titulo.focus();

  });

});
