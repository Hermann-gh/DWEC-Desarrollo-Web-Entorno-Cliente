/**
 * Ejercicio 7 · Preguntas frecuentes en acordeón
 * Autor/a: Germán Villar
 * Qué hace este fichero: Permite abrir y cerrar preguntas frecuentes y navegar entre ellas mediante el teclado.
 */

document.addEventListener('DOMContentLoaded', () => {

  /*
   * 1. SELECCIÓN DE ELEMENTOS DEL HTML
   * Seleccionamos el contenedor de preguntas, la casilla de
   * configuración y los botones del acordeón.
   */

  const faq = document.getElementById('faq');
  const soloUna = document.getElementById('solo-una');
  const botones = faq.querySelectorAll('.faq-boton');

    /*
   * 2. FUNCIÓN PARA ABRIR Y CERRAR PREGUNTAS
   * Comprueba el estado del botón y actualiza tanto su atributo
   * aria-expanded como la visibilidad del panel correspondiente.
   */

  function alternarPregunta(boton) {

    const estaAbierta = boton.getAttribute('aria-expanded') === 'true';

    const panelId = boton.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);

    boton.setAttribute('aria-expanded', !estaAbierta);
    panel.hidden = estaAbierta;

  }

    /*
   * 3. EVENTO CLICK Y DELEGACIÓN
   * Registramos un único evento en el contenedor FAQ.
   * Si se abre una pregunta y está activada la opción
   * "Solo una", cerramos previamente las demás.
   */

  faq.addEventListener('click', (e) => {

    const boton = e.target.closest('.faq-boton'); // Buscamos el botón pulsado.

    // Comprobamos que el clic corresponde a una pregunta del acordeón.
    if (!boton || !faq.contains(boton)) {
      return;
    }

    const estaAbierta = boton.getAttribute('aria-expanded') === 'true';

    // Si vamos a abrir una pregunta y solo se permite una abierta...
    if (!estaAbierta && soloUna.checked) {

      botones.forEach((otroBoton) => {

        otroBoton.setAttribute('aria-expanded', 'false'); // Cerramos la pregunta.

        const panelId = otroBoton.getAttribute('aria-controls');
        document.getElementById(panelId).hidden = true; // Ocultamos su respuesta.

      });

    }

    alternarPregunta(boton); // Abrimos o cerramos la pregunta seleccionada.

  });

    /*
   * 4. NAVEGACIÓN CON EL TECLADO
   * Permitimos recorrer las preguntas mediante las flechas,
   * Inicio y Fin, desplazando el foco entre los botones.
   */

  faq.addEventListener('keydown', (e) => {

    const botonActual = e.target.closest('.faq-boton'); // Identificamos la pregunta enfocada.

    // Si el evento no procede de un botón de pregunta, no hacemos nada.
    if (!botonActual) {
      return;
    }

    const indiceActual = Array.from(botones).indexOf(botonActual);
    let nuevoIndice = indiceActual;

    // Flecha abajo: avanza a la siguiente pregunta.
    if (e.key === 'ArrowDown') {
      nuevoIndice = (indiceActual + 1) % botones.length;
    }

    // Flecha arriba: retrocede a la pregunta anterior.
    else if (e.key === 'ArrowUp') {
      nuevoIndice = (indiceActual - 1 + botones.length) % botones.length;
    }

    // Inicio: lleva el foco a la primera pregunta.
    else if (e.key === 'Home') {
      nuevoIndice = 0;
    }

    // Fin: lleva el foco a la última pregunta.
    else if (e.key === 'End') {
      nuevoIndice = botones.length - 1;
    }

    else {
      return; // Ignoramos el resto de teclas.
    }

    e.preventDefault(); // Evitamos el comportamiento predeterminado del navegador.

    botones[nuevoIndice].focus(); // Movemos el foco al botón correspondiente.

  });

});