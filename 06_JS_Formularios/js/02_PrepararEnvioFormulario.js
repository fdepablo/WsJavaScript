// Ejemplo 02 — Preparar los parámetros y elegir el destino del envío.
const formulario = document.getElementById('formulario');
const verParametrosBoton = document.getElementById('verParametros');

// Antes de enviar, elegimos el destino según el radio marcado.
function prepararEnvio() {
    const seleccionado = formulario.querySelector('input[name="servidor"]:checked');
    // action indica dónde se enviarán los datos. Son rutas de ejemplo del mismo servidor.
    formulario.action = seleccionado.value;
}

// Preparamos una vista previa de los parámetros a partir de los controles del formulario.
function verParametros() {

    // FormData recoge los controles con name, omite los deshabilitados y los radios o casillas sin marcar.
    // No valida ni envía los datos.
    const datos = new FormData(formulario);

    // URLSearchParams convierte estos datos en parámetros y codifica sus valores para una URL.
    // Muy util para AJAX
    const parametros = new URLSearchParams(datos);

    // toString() obtiene la cadena final de parámetros, sin el signo ? inicial.
    console.log(parametros.toString());

    // Recorremos cada pareja. [nombre, valor] separa sus dos componentes en variables.
    // Si un nombre se repite, como asignaturas, aparece en varias vueltas.
    for(const [nombre_parametro, valor_parametro] of parametros){
        console.log(nombre_parametro + ": " + valor_parametro);
    }

    // get() devuelve el primer valor del nombre indicado por "name", o null si no existe.
    console.log("Ciudad seleccionada:", parametros.get("ciudad"));
    // getAll() devuelve un array con todos sus valores, o [] si no hay ninguno.
    console.log("Asignaturas seleccionadas:", parametros.getAll("asignaturas"));
    // Solo mostramos la vista previa; aquí no enviamos el formulario.
    // Al pulsar Alta, el navegador prepara por su cuenta los datos del envío.
}

formulario.addEventListener('submit', prepararEnvio);
verParametrosBoton.addEventListener('click', verParametros);
