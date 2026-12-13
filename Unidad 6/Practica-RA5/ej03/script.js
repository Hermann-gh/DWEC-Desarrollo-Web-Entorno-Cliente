/**
 * Ejercicio 3 · El recorrido en un menú
 * Autor/a: Germán Villar
 * Qué hace este fichero: Gestiona la propagación de eventos
 * en un menú y permite controlar su recorrido.
 */
document.addEventListener('DOMContentLoaded', () => {

  /*
   * 1. SELECCIÓN DE ELEMENTOS
   * Guardamos referencias a los elementos del HTML que
   * utilizaremos para escuchar eventos y mostrar resultados.
   */
  const enlace = document.getElementById('enlace');
  const item = document.getElementById('item');
  const lista = document.getElementById('lista');
  const menu = document.getElementById('menu');

  const capturar = document.getElementById('capturar');
  const parar = document.getElementById('parar');

  const limpiar = document.getElementById('limpiar');
  const registro = document.getElementById('registro');

  /*
   * 2. FUNCIÓN PARA REGISTRAR LOS EVENTOS
   * Creamos una función reutilizable para mostrar información
   * de cada evento en la lista del HTML.
   */
  function registrarEvento(e) {
    const linea = document.createElement('li');

    linea.textContent = `Elemento: ${e.currentTarget.id} | 
    Origen: ${e.target.id} | 
    Fase: ${e.eventPhase}`;

    registro.appendChild(linea);
  }

  /*
   * 3. EVENTOS EN FASE DE BURBUJEO
   * Registramos el mismo manejador en los cuatro elementos.
   * El evento irá desde el enlace hacia sus elementos superiores.
   */
  [enlace, item, lista, menu].forEach((elemento) => {

    elemento.addEventListener('click', (e) => {

      // Evitamos que el enlace nos lleve a otra página.
      if (e.currentTarget === enlace) {
        e.preventDefault();
      }

      // Registramos la información del evento.
      registrarEvento(e);

      // Si está marcada la casilla, detenemos el recorrido en item.
      if (e.currentTarget === item && parar.checked) {
        e.stopPropagation();
      }

    });

  });
  
  /*
   * 4. EVENTO EN FASE DE CAPTURA
   * Registramos un manejador en menu utilizando el tercer
   * parámetro true para escuchar antes de la fase de burbujeo.
   * Solo mostramos el evento si la casilla está marcada.
   */
  menu.addEventListener('click', (e) => {
    if (capturar.checked) {
      registrarEvento(e);
    }
  }, true);

    /*
   * 5. BOTÓN LIMPIAR
   * Escuchamos el clic en el botón para vaciar el registro
   * y poder realizar nuevas pruebas desde cero.
   */
  limpiar.addEventListener('click', () => {
    registro.textContent = '';
  });

});