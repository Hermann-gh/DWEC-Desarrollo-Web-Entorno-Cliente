/**
 * Ejercicio 1 · Marcador de baloncesto
 * Autor/a: Germán Villar
 * Qué hace este fichero: Gestiona el marcador de un partido de baloncesto.
 */
document.addEventListener('DOMContentLoaded', () => {

  // Creamos un objeto para almacenar los puntos de cada equipo
  // y un array para guardar las canastas realizadas.

  const puntos = {
    local: 0,
    visitante: 0
  };
  const historial = [];

  // ACTUALIZACIÓN VISUAL DEL MARCADOR
  // Esta función muestra los puntos, destaca al equipo ganador
  // y controla si se puede utilizar el botón Deshacer.

  function pintar() {
    // Mostramos los puntos de cada equipo en el HTML.
    document.getElementById('local').textContent = puntos.local;
    document.getElementById('visitante').textContent = puntos.visitante;
    // Seleccionamos los contenedores de ambos equipos.
    const equipoLocal = document.getElementById('equipo-local');
    const equipoVisitante = document.getElementById('equipo-visitante');
    // Destacamos al equipo que tiene más puntos.
    equipoLocal.classList.toggle('gana', puntos.local > puntos.visitante);
    equipoVisitante.classList.toggle('gana', puntos.visitante > puntos.local);
    // Deshabilitamos Deshacer cuando no hay canastas en el historial.
    document.getElementById('deshacer').disabled = historial.length === 0;
  }

  // EVENTOS DE LOS BOTONES DE PUNTUACIÓN
  // Utilizamos un bucle para registrar el mismo evento en los seis botones.
  // Cada botón indica mediante data-* el equipo y los puntos que suma.

  document.querySelectorAll('[data-puntos]').forEach(boton => {
    // Registramos un evento click para cada botón.
    boton.addEventListener('click', () => {
      // Obtenemos el equipo y los puntos del botón pulsado.
      const equipo = boton.dataset.equipo;
      const cantidad = Number(boton.dataset.puntos);
      // Guardamos la canasta en el historial para poder deshacerla.
      historial.push({ equipo, cantidad });
      // Sumamos los puntos al equipo correspondiente.
      puntos[equipo] += cantidad;
      // Mostramos un mensaje indicando la puntuación añadida.
      document.getElementById('aviso').textContent =
        `El equipo ${equipo} suma ${cantidad} punto(s).`;
      // Actualizamos el marcador.
      pintar();
    });
  });

    // EVENTO PARA DESHACER
    // Recuperamos la última canasta del historial y restamos sus puntos.

    // Registramos el evento para deshacer la última canasta.
  document.getElementById('deshacer').addEventListener('click', () => {
    // Recuperamos y eliminamos la última canasta del historial.
    const ultimaCanasta = historial.pop();
    // Restamos los puntos al equipo que realizó esa canasta.
    puntos[ultimaCanasta.equipo] -= ultimaCanasta.cantidad;
    // Informamos al usuario de la acción realizada.
    document.getElementById('aviso').textContent =
      'Se ha deshecho la última canasta.';
    // Actualizamos el marcador.
    pintar();
  });

  //EVENTO PARA REINICIAR
  // Restablecemos el marcador y vaciamos el historial de canastas.

    // Registramos el evento para reiniciar el partido.
  document.getElementById('reiniciar').addEventListener('click', () => {
    // Ponemos los puntos de ambos equipos a cero.
    puntos.local = 0;
    puntos.visitante = 0;
    // Vaciamos el historial de canastas.
    historial.length = 0;
    // Informamos de que el partido se ha reiniciado.
    document.getElementById('aviso').textContent =
      'El partido se ha reiniciado.';
    // Actualizamos el marcador.
    pintar();
  });

});
