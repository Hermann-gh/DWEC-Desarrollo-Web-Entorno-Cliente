/**
 * Ejercicio 6 · Autoguardado de apuntes
 * Autor/a: Germán Villar
 * Qué hace este fichero: Cuenta las pulsaciones y guarda automáticamente los apuntes cuando el usuario deja de escribir.
 */

document.addEventListener('DOMContentLoaded', () => {

  /*
   * 1. SELECCIÓN DE ELEMENTOS DEL HTML
   * Seleccionamos los elementos que necesitamos para
   * controlar los apuntes y mostrar la información.
   */

  const apuntes = document.getElementById('apuntes');
  const botonGuardar = document.getElementById('guardar-ya');
  const contadorInputs = document.getElementById('n-input');
  const contadorGuardados = document.getElementById('n-guardados');
  const estado = document.getElementById('estado');

  /*
   * 2. VARIABLES DE CONTROL
   * Almacenamos el estado del autoguardado y los contadores.
   */

  let temporizador = null; // Guarda el identificador del temporizador.
  let textoGuardado = apuntes.value; // Recuerda el último texto guardado.
  let totalInputs = 0; // Cuenta las veces que el usuario escribe.
  let totalGuardados = 0; // Cuenta los guardados realizados.

    /*
   * 3. FUNCIÓN DE GUARDADO
   * Comprueba si hay cambios y, si los hay, guarda el texto
   * y actualiza el contador y el mensaje de estado.
   */

  function guardar() {

    temporizador = null; // Indicamos que ya no hay ningún temporizador pendiente.

    const textoActual = apuntes.value; // Obtenemos el texto actual del textarea.

    // Si el texto no ha cambiado, evitamos realizar otro guardado.
    if (textoActual === textoGuardado) {
      estado.textContent = 'Sin cambios';
      return;
    }

    textoGuardado = textoActual; // Actualizamos el último texto guardado.
    totalGuardados++; // Sumamos un guardado realizado.

    contadorGuardados.textContent = totalGuardados; // Actualizamos el contador.

    const hora = new Date().toLocaleTimeString('es-ES'); // Obtenemos la hora actual.

    estado.textContent = `Guardado a las ${hora}`; // Mostramos cuándo se ha guardado.
  }

    /*
   * 4. EVENTO INPUT Y AUTOGUARDADO
   * Cada vez que el usuario escribe, reiniciamos el temporizador.
   * Así solo guardamos cuando deja de escribir durante 800 ms.
   */

  apuntes.addEventListener('input', () => {

    totalInputs++; // Contamos cada pulsación o modificación del texto.

    contadorInputs.textContent = totalInputs; // Actualizamos el contador.

    estado.textContent = 'Cambios sin guardar…'; // Avisamos de que hay cambios pendientes.

    // Cancelamos el temporizador anterior si todavía existe.
    clearTimeout(temporizador);

    // Programamos el guardado 800 milisegundos después de la última modificación.
    temporizador = setTimeout(guardar, 800);

  });

    /*
   * 5. GUARDADO MANUAL
   * El botón permite guardar inmediatamente los apuntes,
   * cancelando cualquier temporizador que esté pendiente.
   */

  botonGuardar.addEventListener('click', () => {

    clearTimeout(temporizador); // Cancelamos el temporizador pendiente.

    guardar(); // Ejecutamos directamente la función de guardado.

  });

});