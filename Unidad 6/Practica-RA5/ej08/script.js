
/**
 * Ejercicio 8 · Centro de avisos
 * Autor/a: Germán Villar
 * Qué hace este fichero: Genera avisos mediante eventos personalizados y permite silenciar y reactivar sus consumidores.
 */

document.addEventListener('DOMContentLoaded', () => {

  /*
   * 1. SELECCIÓN DE ELEMENTOS DEL HTML
   * Seleccionamos el contenedor de módulos, el contador,
   * la lista de avisos, la región accesible y el botón.
   */

  const modulos = document.getElementById('modulos');
  const contador = document.getElementById('contador');
  const primera = document.getElementById('primera');
  const avisos = document.getElementById('avisos');
  const lector = document.getElementById('lector');
  const botonSilenciar = document.getElementById('silenciar');


  /*
   * 2. EVENTO CLICK Y DELEGACIÓN
   * Escuchamos los clics en el contenedor de módulos.
   * Cada botón genera un evento personalizado con los datos
   * del aviso, que podrá ser recibido por otros elementos.
   */

  modulos.addEventListener('click', (e) => {

    const boton = e.target.closest('button[data-tipo]'); // Identificamos el botón pulsado.

    // Comprobamos que el clic corresponde a un botón del contenedor.
    if (!boton || !modulos.contains(boton)) {
      return;
    }

    // Creamos el evento personalizado con los datos del aviso.
    const nuevoAviso = new CustomEvent('aviso:nuevo', {
      bubbles: true,
      detail: {
        tipo: boton.dataset.tipo,
        texto: boton.dataset.texto,
        hora: new Date().toLocaleTimeString('es-ES')
      }
    });

    // Lanzamos el evento para que pueda ser recibido por document.
    modulos.dispatchEvent(nuevoAviso);

  });


  /*
   * 3. REGISTRO DE CONSUMIDORES
   * Creamos una función que registra tres consumidores del evento:
   * uno actualiza el contador, otro añade avisos a la lista
   * y otro anuncia los cambios mediante aria-live.
   */

  let totalAvisos = 0; // Almacenamos el número total de avisos recibidos.

  function registrarConsumidores(signal) {

    // CONSUMIDOR 1: actualiza el contador de avisos.
    document.addEventListener('aviso:nuevo', () => {

      totalAvisos++; // Sumamos un aviso recibido.

      contador.textContent = totalAvisos; // Actualizamos el contador.

    }, { signal });


    // CONSUMIDOR 2: añade el aviso a la lista.
    document.addEventListener('aviso:nuevo', (e) => {

      const li = document.createElement('li'); // Creamos un elemento de lista.

      li.textContent = `[${e.detail.hora}] ${e.detail.tipo}: ${e.detail.texto}`;

      avisos.prepend(li); // Colocamos el aviso más reciente arriba.

    }, { signal });


    // CONSUMIDOR 3: anuncia el nuevo aviso a lectores de pantalla.
    document.addEventListener('aviso:nuevo', (e) => {

      lector.textContent = `Nuevo aviso: ${e.detail.texto}`;

    }, { signal });

  }


  /*
   * 4. AVISO DE PRIMERA VEZ
   * Registramos un consumidor que muestra un mensaje especial
   * cuando se recibe el primer aviso.
   * La opción once: true hace que se ejecute una sola vez.
   */

  document.addEventListener('aviso:nuevo', () => {

    primera.hidden = false; // Mostramos el mensaje de bienvenida.

  }, { once: true });


  /*
   * 5. SILENCIAR Y REACTIVAR AVISOS
   * Utilizamos AbortController para retirar los tres consumidores
   * simultáneamente y permitir registrarlos de nuevo.
   */

  let controlador = new AbortController(); // Creamos el controlador inicial.

  registrarConsumidores(controlador.signal); // Activamos los consumidores.

  botonSilenciar.addEventListener('click', () => {

    // Si existe un controlador, silenciamos los avisos.
    if (controlador) {

      controlador.abort(); // Eliminamos los tres escuchadores asociados.

      controlador = null; // Indicamos que los avisos están silenciados.

      botonSilenciar.textContent = 'Reactivar avisos'; // Cambiamos el texto del botón.

    } else {

      controlador = new AbortController(); // Creamos un controlador nuevo.

      registrarConsumidores(controlador.signal); // Volvemos a registrar los consumidores.

      botonSilenciar.textContent = 'Silenciar avisos'; // Restauramos el texto del botón.

    }

  });

});
