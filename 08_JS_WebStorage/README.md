# 08 · Web Storage en JavaScript

Web Storage permite guardar datos **en el navegador** mediante parejas de clave y valor. Una clave es el nombre con el que identificamos un dato; el valor es la información que guardamos.

Por ejemplo, podemos guardar la clave tema con el valor oscuro y recuperarla cuando el usuario vuelva a la página.

## Para qué se suele usar

- Recordar preferencias, como el tema o el idioma.
- Conservar un borrador mientras se completa un formulario.
- Mantener pequeños datos de una aplicación, como una lista de tareas.

Los datos pertenecen al navegador y al perfil que se esté utilizando. No se envían automáticamente al servidor, como sí ocurre con las cookies en las solicitudes que correspondan, ni se comparten automáticamente con otro dispositivo. Web Storage no sustituye una base de datos de servidor.

## 1. Dos formas de guardar datos

JavaScript ofrece localStorage y sessionStorage. Ambos utilizan la interfaz Storage: tienen los mismos métodos, pero cambia la duración de los datos y cómo se comparten entre pestañas.

| Característica | localStorage | sessionStorage |
| --- | --- | --- |
| Sobrevive a recargar la página | Sí | Sí |
| Se comparte entre pestañas del mismo origen | Sí, en el contexto habitual de una página | Cada pestaña tiene su propia sesión |
| Duración | Persiste entre sesiones, salvo borrado o restricciones del navegador | Dura la sesión de la pestaña |
| Ejemplo de uso | Preferencia de tema | Borrador temporal de un formulario |

Cerrar una pestaña normalmente termina su sesión. Sin embargo, la restauración de pestañas o sesiones puede recuperar los datos: no conviene explicar sessionStorage simplemente como «se borra siempre al cerrar el navegador».

localStorage tampoco es una copia de seguridad: el usuario puede borrar los datos, el navegador puede restringir su conservación y en navegación privada su duración es limitada.

## 2. Qué significa origen

Un origen se identifica por **protocolo, servidor y puerto**. Por ejemplo, http://localhost:5500 es un origen.

- Cambiar la carpeta de una página no cambia su origen.
- Cambiar de puerto sí lo cambia.
- Cambiar de HTTP a HTTPS también lo cambia.
- localhost y 127.0.0.1 son servidores distintos a estos efectos.

Por eso varios ejemplos abiertos con Live Server pueden compartir localStorage. Las claves no pertenecen a un archivo HTML concreto.

sessionStorage se separa además por pestaña. Si una pestaña se abre desde otra y conserva una relación de apertura, puede recibir una copia inicial de su almacenamiento de sesión; después ambas copias son independientes.

## 3. Guardar y recuperar un dato

~~~js
localStorage.setItem('tema', 'oscuro');
const tema = localStorage.getItem('tema');
console.log(tema); // 'oscuro'
~~~

setItem() recibe la clave y el valor. Si la clave ya existe, reemplaza su valor. getItem() devuelve el valor guardado o null si no existe la clave.

~~~js
const idioma = localStorage.getItem('idioma');
if (idioma === null) {
    console.log('Todavía no se ha guardado un idioma.');
}
~~~

También es posible acceder como localStorage.tema, pero en estos ejemplos usaremos siempre los métodos: son más claros y evitan confundir claves con propiedades del objeto.

Para trabajar con sessionStorage solo cambia el objeto:

~~~js
sessionStorage.setItem('borrador', 'Hola');
console.log(sessionStorage.getItem('borrador')); // 'Hola'
~~~

## 4. Eliminar datos

removeItem() elimina una clave. Si no existe, no ocurre nada.

~~~js
localStorage.removeItem('tema');
~~~

clear() elimina **todas las claves de ese almacenamiento para el origen**, también las que hayan creado otras páginas de ese mismo origen.

~~~js
// Ejecutar solo si queremos borrar TODO el almacenamiento local del origen.
localStorage.clear();
~~~

En nuestros botones de borrado utilizamos removeItem() para borrar únicamente las claves del ejemplo. Una clave local no se elimina al borrar la misma clave de sessionStorage: son almacenamientos distintos.

## 5. Los valores se guardan como texto

Aunque guardemos un número, al recuperarlo obtenemos una cadena.

~~~js
localStorage.setItem('visitas', 3);
const texto = localStorage.getItem('visitas');
console.log(texto);        // '3'
console.log(typeof texto); // 'string'
const visitas = Number(texto);
console.log(visitas + 1);  // 4
~~~

Sin convertirlo, '3' + 1 produciría '31'. En el contador de los ejemplos comprobamos además que el número recuperado sea válido antes de incrementarlo.

## 6. Guardar objetos con JSON

Para guardar un objeto, primero lo convertimos a texto con JSON.stringify(). Para reconstruirlo al leerlo, usamos JSON.parse().

~~~js
const persona = { nombre: 'Ana', edad: 25 };
localStorage.setItem('persona', JSON.stringify(persona));

const texto = localStorage.getItem('persona');
if (texto !== null) {
    const recuperada = JSON.parse(texto);
    console.log(recuperada.nombre); // 'Ana'
}
~~~

También se pueden guardar arrays de esta forma. Guardar un objeto directamente con setItem() no conserva su estructura: normalmente obtendríamos el texto '[object Object]'.

JSON.parse() puede fallar si el texto no es JSON válido. Además, un JSON válido puede tener una estructura distinta de la esperada: conviene comprobar sus campos.

Cambiar el objeto recuperado no modifica automáticamente el almacenamiento: hay que volver a guardarlo con setItem().

## 7. Recorrer las claves

length indica cuántas claves hay. key(i) devuelve la clave situada en la posición i; no debemos depender de un orden concreto.

~~~js
for (let i = 0; i < localStorage.length; i++) {
    const clave = localStorage.key(i);
    console.log(clave, localStorage.getItem(clave));
}
~~~

Para distinguir los datos de cada ejemplo usamos prefijos, como ejemplo11:persona:nombre o Contacts:1. El prefijo es una convención nuestra, no una carpeta ni una barrera de acceso.

## 8. Qué muestra cada archivo

### Ejemplo 01 Local Storage

[01_JS_Localstorage.html](01_JS_Localstorage.html) guarda un nombre. Escribe «Ana», pulsa Guardar, recarga la página y pulsa Recuperar. El campo volverá a mostrar «Ana». Cierra la pestaña, abre otra vez la misma dirección y pulsa Recuperar para comprobar que el nombre sigue guardado.

Pulsa Borrar y después Recuperar. Verás el mensaje «No hay ningún nombre guardado». El botón elimina solo la clave del nombre.

### Ejemplo 02 Session Storage

[02_JS_SessionStorage.html](02_JS_SessionStorage.html) repite el ejercicio anterior con sessionStorage. Escribe «Ana», pulsa Guardar, recarga la página y pulsa Recuperar. El nombre sigue guardado.

Cierra la pestaña y escribe la misma dirección en una pestaña nueva, sin restaurar la anterior. Al pulsar Recuperar verás «No hay ningún nombre guardado». Si repites esa prueba con el ejemplo 01, podrás recuperar el nombre guardado en localStorage.

### Ejemplo 03 Guardar una partida

[03_JS_GuardarPartida.html](03_JS_GuardarPartida.html) guarda una partida con el nombre del jugador y su nivel. El programa reúne los dos datos en un objeto, lo convierte a texto con JSON.stringify() y lo guarda en localStorage. Al cargar, JSON.parse() recupera el objeto y sus campos vuelven al formulario.

Escribe «Luna» y el nivel 3. Guarda la partida, recarga la página y pulsa Cargar partida. Volverás a ver «Luna» y el nivel 3. Si cambias el nivel a 4 y guardas otra vez, el nivel 4 sustituye al 3.

Pulsa Borrar partida y luego Cargar partida. Verás «No hay ninguna partida guardada». El botón solo borra la clave de la partida.

## 9. Cómo probar los ejemplos

1. Abre la carpeta del workspace con Live Server o un servidor local equivalente.
2. Mantén el mismo servidor y puerto durante las pruebas.
3. Guarda datos y prueba las recargas, la carga y el borrado.
4. En el ejemplo de la partida, prueba a guardar un nivel nuevo y comprueba que sustituye al anterior.
5. Abre las herramientas del navegador con F12 y busca Aplicación o Almacenamiento para inspeccionar las claves.

Evita abrir los archivos directamente mediante file://: el comportamiento del almacenamiento en esas direcciones no es uniforme entre navegadores.

## 10. Límites y errores habituales

- **La API puede existir y aun así fallar.** Las políticas del navegador pueden bloquear el acceso y el espacio disponible es limitado.
- **Las operaciones son síncronas.** Mientras se realizan, ocupan el hilo de JavaScript. Web Storage es apropiado para cantidades pequeñas; para datos más grandes o consultas complejas existe IndexedDB.
- **No es un lugar para secretos.** El JavaScript del mismo origen puede acceder a estos datos; no guardes contraseñas ni trates lo almacenado como información fiable o protegida.
- **No hay transacciones entre varias claves.** Si guardar varios campos falla a mitad, pueden quedar cambios parciales. Estos ejemplos son didácticos.
- **Varias pestañas pueden interferir.** Si guardas la partida desde dos pestañas del mismo origen, ambas escriben en la misma clave y queda el último guardado.

## Documentación

- [Web Storage API en MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Uso de Web Storage en MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API)
- [localStorage en MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [sessionStorage en MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)
- [Estándar HTML de Web Storage](https://html.spec.whatwg.org/dev/webstorage.html)
