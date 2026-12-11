# 11 · jQuery en JavaScript

jQuery es una biblioteca de JavaScript. Reúne métodos para seleccionar elementos de la página, escuchar eventos, cambiar el contenido y hacer peticiones. En este bloque veremos cómo reconocer esas operaciones cuando aparezcan en un proyecto que usa jQuery.

## 1. Cargar la biblioteca

Los dos ejemplos cargan jQuery 4.1.0 desde `lib/jquery-4.1.0.min.js` antes de ejecutar su propio código. La letra `$` es el nombre corto de la función `jQuery`. Si le pasas un selector CSS, obtienes un conjunto con los elementos que coinciden y puedes usar los métodos de jQuery sobre ese conjunto.

## 2. Añadir y destacar canciones

Abre [01_JQuery_Basico.html](01_JQuery_Basico.html). Escribe «Cantares» y pulsa **Añadir canción**. El título aparecerá al final de la lista. Pulsa **Destacar canciones** y comprueba que las cuatro canciones cambian de color.

| Código del ejemplo | Qué hace |
| --- | --- |
| `$('#destacar')` | Selecciona el botón con ese identificador. |
| `.on('click', manejador)` | Indica qué función debe ejecutarse al pulsar el botón, como `addEventListener('click', manejador)`. |
| `titulo.val()` | Lee el valor del campo, como la propiedad `value`. Con `titulo.val('')` se vacía el campo. |
| `$('<li>')` y `$('#lista').append(cancion)` | Crean un elemento de lista y lo añaden al final. En JavaScript puedes usar `document.createElement('li')` y `append()`. |
| `$('.cancion').addClass('destacada')` | Añade la clase CSS a todas las canciones seleccionadas. Con JavaScript usarías `querySelectorAll()` y llamarías a `classList.add()` para cada elemento. |
| `.text('…')` | Coloca el título o el mensaje como texto, igual que `textContent`. |

Para añadir una canción se escucha el evento `submit` del formulario. `preventDefault()` evita que la página se recargue.

## 3. Leer un JSON con jQuery

Abre [02_JQuery_Ajax.html](02_JQuery_Ajax.html) con Live Server o un servidor local. Pulsa **Cargar primer disco**. Debe aparecer **Empire Burlesque — Bob Dylan**.

`$.ajax()` solicita [ficheros/musica.json](ficheros/musica.json) mediante una ruta relativa. Con `dataType: 'json'`, jQuery interpreta la respuesta como JSON y entrega el objeto a la función de `.done()`. El ejemplo lee el primer disco con `catalogo.CATALOG.CD[0]`. Si falla la petición, se ejecuta la función de `.fail()` y aparece un mensaje.

En el [bloque de AJAX](../09_AJAX/README.md) ya hiciste una petición parecida con `fetch()`. Allí llamabas a `respuesta.json()` para leer el JSON. Aquí jQuery hace esa conversión al recibir la respuesta.

## Documentación

- [Descargar jQuery](https://jquery.com/download/)
- [Eventos con .on()](https://api.jquery.com/on/)
- [Peticiones con $.ajax()](https://api.jquery.com/jQuery.ajax/)
