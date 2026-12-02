# Formularios con JavaScript

Un formulario permite recoger datos mediante campos de texto, selectores, radios y casillas. JavaScript puede leer esas elecciones, comprobarlas y mostrar al usuario qué debe corregir.

En DOM aprendimos a localizar elementos. En eventos vimos cómo escuchar `submit` y cancelar el envío habitual. Aquí practicaremos la lectura de los controles y la validación de los datos.

## Recorrido

| Ejemplo | Qué aprenderás |
| --- | --- |
| [01 Leer datos del formulario](01_JS_LeerDatosFormulario.html) | Leer texto, opciones, radios y casillas y mostrar un resumen |
| [02 Preparar y enviar datos del formulario](02_JS_PrepararEnvioFormulario.html) | Previsualizar parámetros GET y elegir el destino del envío, muy util en AJAX |
| [03 Validación con HTML](03_JS_ValidacionHTML.html) | Aprovechar las restricciones del navegador y comprobarlas con `reportValidity()` |
| [04 Validación con JavaScript](04_JS_ValidacionJavaScript.html) | Añadir reglas propias y mostrar todos los errores junto a los campos |

## 01 Leer datos del formulario

El ejemplo prepara una visita a una feria de videojuegos.

### Leer valores y selecciones

| Control | Cómo obtenemos el dato |
| --- | --- |
| Texto y textarea | `.value` contiene el texto |
| Select | `.value` contiene el valor de la opción elegida |
| Checkbox individual | `.checked` indica si está marcado |
| Grupo de radios | Buscamos el radio marcado con `:checked` y leemos su `.value` |
| Varias casillas | Seleccionamos las marcadas con `querySelectorAll()` y recorremos sus valores |

### Accediendo al "radio"

Un radio permite elegir una opción entre varias. Los radios de un grupo comparten `name`. Las casillas permiten marcar varias opciones de forma independiente.

```js
const turno = formulario.querySelector('input[name="turno"]:checked');
```

Si no hay ningún radio seleccionado, `turno` será `null`. Antes de consultar su valor debemos comprobarlo, como hacemos en el JavaScript del ejemplo.

En las casillas, `.value` no indica si están marcadas. Para saberlo utilizamos `.checked` o el selector `:checked`.

### Accediendo al "select"

En el selector aparece «Hollow Knight», pero su valor es `hollow-knight`. El valor es el dato que se utilizaría en el envío, mientras que el texto visible es lo que ve el usuario.

```js
const opcion = juego.options[juego.selectedIndex];
console.log(opcion.text); // Hollow Knight
console.log(juego.value); // hollow-knight
```

`selectedIndex` indica la posición de la opción seleccionada y empieza en 0. En este selector siempre hay una opción elegida.


## 02 Preparar y enviar datos del formulario

El ejemplo anterior lee cada control por separado para mostrar un resumen. Aquí recogemos los datos de una vez y vemos cómo quedan en la URL de un envío GET. El atributo **name** de cada campo determina el nombre del parámetro. El **id** identifica el elemento en la página, por ejemplo, para enlazar una etiqueta con su campo.

### Recoger los datos con FormData

~~~js
const formulario = document.getElementById('formulario');
const datos = new FormData(formulario);
~~~

`FormData` recoge los datos actuales del formulario como parejas de nombre y valor. No necesitamos recorrer sus controles manualmente.

Para los controles de este ejemplo:

- Recoge los campos que tienen `name`.
- Incluye solo los radios y las casillas marcados.
- Conserva varios valores con el mismo nombre si elegimos varias asignaturas.
- No incluye controles deshabilitados con `disabled`.
- No incluye los botones de envío cuando lo construimos así, sin indicar un botón concreto.

Si no marcamos ninguna asignatura, no se añade ese parámetro. Un campo de texto vacío con `name` sí se recoge, con un valor vacío.

Por ejemplo, si marcamos Encantamientos y Pociones, se conservan las dos parejas:

~~~text
asignaturas → Encantamientos
asignaturas → Pociones
~~~

**FormData no valida ni envía nada por sí solo.** En este ejemplo se construye al pulsar Ver parámetros para obtener una vista previa de los valores actuales. Usaremos este objeto más adelante con AJAX.

### Convertir los datos a parámetros

`URLSearchParams` permite preparar parejas de nombre y valor para una cadena de consulta. Recibe los datos recogidos y se ocupa de los separadores y la codificación:

~~~js
const parametros = new URLSearchParams(datos);
console.log(parametros.toString());
~~~

`toString()` produce una cadena sin el signo `?` inicial. Por ejemplo, con Ana, New York, Servidor A, dos asignaturas y las observaciones vacías:

~~~text
nombre=Ana&ciudad=New+York&servidor=%2FrecursoServidorA&asignaturas=Encantamientos&asignaturas=Pociones&observaciones=
~~~

El signo `=` separa el nombre de su valor y `&` separa los parámetros. Repetir `asignaturas` conserva las dos selecciones; no se sustituye una por otra.

#### Recorrer y consultar los parámetros

En `verParametros()` también recorremos `parametros` para mostrar cada dato por separado:

~~~js
for (const [nombre, valor] of parametros) {
    console.log(nombre + ': ' + valor);
}
~~~

Cada vuelta recibe una pareja. La escritura `[nombre, valor]` se llama **desestructuración**: guarda el primer componente en `nombre` y el segundo en `valor`.

Por ejemplo, si elegimos Hogsmeade y marcamos Encantamientos y Pociones, entre los resultados veremos:

~~~text
ciudad: Hogsmeade
asignaturas: Encantamientos
asignaturas: Pociones
~~~

Si conocemos el nombre del parámetro, podemos consultarlo sin recorrer todos:

~~~js
console.log(parametros.get('ciudad'));          // 'Hogsmeade' si la hemos seleccionado.
console.log(parametros.getAll('asignaturas')); // ['Encantamientos', 'Pociones'] si marcamos ambas.
~~~

`get()` devuelve el primer valor de ese nombre, o `null` si no existe. `getAll()` devuelve un array con todos sus valores; si no marcamos ninguna asignatura, devuelve `[]`. Para leer todas las asignaturas utilizamos `getAll()`, porque `get()` solo devolvería la primera.

Estas consultas no envían ni modifican los datos: solo permiten leerlos.

### Espacios y caracteres especiales

Un carácter escrito por el usuario no debe confundirse con los separadores de los parámetros. Por eso los valores se codifican:

| Valor escrito | Parámetro generado por URLSearchParams |
| --- | --- |
| `Ana & Luis` | `nombre=Ana+%26+Luis` |
| `New York` | `ciudad=New+York` |
| `A+B` | `observaciones=A%2BB` |

- `%26` representa el signo `&` que forma parte del valor.
- `URLSearchParams` escribe los espacios como `+`.
- `%2B` representa el signo más (+), para distinguirlo de un espacio.

También puedes encontrar espacios escritos como `%20`. Al leer una cadena de consulta, `URLSearchParams` interpreta tanto `New+York` como `New%20York` como «New York». Esto no significa que `+` represente un espacio en cualquier parte de una URL.

### Qué hace cada botón

| Botón | Qué ocurre al pulsarlo |
| --- | --- |
| Ver parámetros | Recoge los datos con FormData y muestra la cadena en consola. No valida ni envía. |
| Alta | Aplica el destino seleccionado y permite el envío, sin validar los campos. |

Al enviar, el evento `submit` ejecuta la función `prepararEnvio()`. 


El botón Alta también aporta un dato al envío:

~~~html
<input type="submit" name="accion" value="Alta">
~~~

Al pulsarlo, su `name` y su `value` forman el parámetro `accion=Alta`. Esto permite al servidor identificar la acción solicitada.

En cambio, al pulsar Ver parámetros usamos `new FormData(formulario)` sin indicar un botón de envío. Por eso la vista previa recoge los campos, pero no incluye `accion=Alta`.

### Elegir el destino con dos botones sin JavaScript

El HTML incluye un segundo formulario independiente para comparar otra opción: cada botón de envío indica su propio destino con `formaction`.

~~~html
<form action="/recursoServidorA" method="get">
    <label for="nombreBotones">Nombre:</label>
    <input type="text" id="nombreBotones" name="nombre">
    <button type="submit" formaction="/recursoServidorA">Enviar al servidor A</button>
    <button type="submit" formaction="/recursoServidorB">Enviar al servidor B</button>
</form>
~~~

El atributo `formaction` del botón pulsado tiene prioridad sobre el `action` del formulario. Los dos botones envían los datos del mismo formulario, pero a rutas distintas.

### Cómo probar el ejemplo 02

1. Abre el HTML con Live Server y la consola con F12.
2. Deja Nombre vacío y pulsa Ver parámetros: aparecerá `nombre=` porque recoger datos no exige que estén completos.
3. Escribe un nombre, elige una ciudad y cambia de servidor.
4. Marca dos asignaturas y pulsa Ver parámetros. Comprueba que aparecen las dos y solo el servidor elegido.
5. Desmarca todas las asignaturas y repite: no debe aparecer el parámetro asignaturas.
6. Prueba «Ana & Luis», «New York» y «A+B» en los campos correspondientes y observa la codificación.
7. Si pruebas Alta, recuerda que este ejemplo no valida los campos y que la ruta de servidor es ilustrativa.

## 03 Validación con HTML

Validar consiste en comprobar que los datos cumplen unas reglas. Para las comprobaciones habituales podemos empezar por los atributos HTML.

| Atributo | Qué comprueba |
| --- | --- |
| `required` | Que un campo obligatorio no esté vacío. En una casilla obliga a marcarla. |
| `type="email"` | Que el texto tenga un formato de correo admitido por el navegador |
| `minlength` y `maxlength` | Los límites de longitud de un texto |
| `min`, `max` y `step` | El rango y los incrementos permitidos en campos numéricos |

El `selec` de turno tiene una opción inicial con `value=""`. Como también lleva `required`, el usuario debe elegir un turno con un valor no vacío.

Estas comprobaciones tienen límites. Un correo con formato válido no garantiza que exista, y `required` en un campo de texto no rechaza por sí solo una cadena de espacios. Las reglas propias se pueden añadir con JavaScript.

### Qué sucede al pulsar el botón

Al pulsar Enviar inscripción o enviar con Enter, el navegador comprueba las restricciones antes de producir `submit`. Si hay errores, muestra su aviso y nuestro manejador de `submit` no se ejecuta. Si los datos son válidos, el navegador continúa con el envío.

El otro botón utiliza este método para comprobar los campos sin solicitar un envío.

```js
const correcto = formulario.reportValidity();
```

`reportValidity()` muestra los avisos del navegador y devuelve `true` si se cumplen las reglas o `false` si hay errores. Tampoco envía el formulario y el texto de los avisos depende del navegador y de su idioma.

## 04 Validación con JavaScript

En este ejemplo pedimos un nombre y un correo repetido. Queremos mostrar todos los errores junto a los campos y añadir una regla de que los dos correos coincidan, ya que HTML no lo hace por si solo.

### Mostrar nuestros mensajes

El formulario utiliza `novalidate` para desactivar los avisos automáticos al enviar. Esto permite que nuestro manejador de `submit` se ejecute también cuando hay campos incorrectos. Las restricciones HTML siguen disponibles para consultarlas desde JavaScript. 

De esta manera, atributos como required y type="email" siguen definiendo cuándo un campo es válido, pero `novalidate` evita que el navegador bloquee automáticamente el envío y muestre sus avisos.

Cada campo tiene un párrafo para su error y además utilizamos atributos de accesibilidad como `aria-describedby` que relaciona ese párrafo con el campo y `aria-invalid` que indica si hemos detectado un error. También llevamos el foco al primer campo incorrecto de manera automática.

### Comprobar una regla propia

`setCustomValidity()` permite indicar que un campo **NO cumple** una regla propia y establecer su mensaje personalizado.

```js
confirmacion.setCustomValidity('Los dos correos deben coincidir.');
```

Para retirar ese error debemos pasar una cadena vacía. De lo contrario, el campo seguirá siendo inválido aunque su contenido cambie.

```js
confirmacion.setCustomValidity('');
```

El ejemplo limpia los errores personalizados antes de cada comprobación. Después comprueba la longitud del nombre sin espacios en los extremos y compara ambos correos que deben coincidir tal como se han escrito.

### Consultar el resultado

`campo.checkValidity()` devuelve si el campo cumple sus restricciones, tanto las HTML como las personalizadas. Si falla, también produciría un evento `invalid`, que no necesitamos manejar aquí.

`campo.validationMessage` contiene el mensaje de validación del campo. Usamos ese texto o un mensaje propio para completar los párrafos de error mediante `textContent`.

Comprobamos todos los campos antes de decidir si el registro es válido. Así mostramos todos los problemas en el mismo intento. Si se modifica algún dato, retiramos los mensajes anteriores y pedimos comprobar de nuevo.

**Comprueba el ejemplo.** Prueba todos los campos vacíos, un nombre con espacios, un correo inválido y dos correos distintos. Después usa Ana con dos correos iguales. Al enviar, el navegador debe continuar hacia el destino del formulario.

## Buenas prácticas

La validación del navegador mejora la experiencia del usuario, pero puede evitarse o manipularse. En una aplicación real, **el servidor también debe validar los datos**.

## Documentación de consulta

- [MDN — Validación de formularios](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [MDN — Restricciones de validación HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)
- [MDN — Evento submit](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event)
