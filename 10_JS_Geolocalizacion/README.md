# 10 · Geolocalización en JavaScript

Una página puede pedir al navegador la posición aproximada del dispositivo. Con esa posición podemos mostrar las coordenadas o abrir el punto en un mapa.

## 1. Qué indican las coordenadas

- **Latitud** mide la posición al norte o al sur del ecuador. Va de −90 a 90. El norte es positivo.
- **Longitud** mide la posición al este o al oeste del meridiano de Greenwich. Va de −180 a 180. El este es positivo.

![Globo con el ecuador, el meridiano de Greenwich y dos puntos a 40° N, 4° O y 20° S, 30° E](dibujos/globo.svg)

En JavaScript, el norte y el este se representan con números positivos. El sur y el oeste se representan con números negativos.

- **40° N, 4° O** corresponde a `latitud: 40` y `longitud: -4`.
- **20° S, 30° E** corresponde a `latitud: -20` y `longitud: 30`.

## 2. Pedir la posición

Abre [01_JS_Geolocalizacion.html](01_JS_Geolocalizacion.html) con Live Server en localhost o con HTTPS. Pulsa **Obtener posición** y concede el permiso si el navegador te lo pide. Aparecerán la latitud y la longitud.

~~~js
navigator.geolocation.getCurrentPosition(mostrarPosicion, mostrarError);
~~~

La llamada inicia la petición. Las coordenadas llegan más tarde a `mostrarPosicion`, en `posicion.coords.latitude` y `posicion.coords.longitude`. Si el navegador no puede obtener la ubicación, llama a `mostrarError`.

Cambia el permiso de ubicación en los ajustes del sitio del navegador y vuelve a probar. Si lo bloqueas, verás un mensaje en la página.

## 3. Abrir la posición en un mapa

Abre [02_JS_VerPosicionEnMapa.html](02_JS_VerPosicionEnMapa.html) y pulsa **Obtener posición**. Cuando aparezcan las coordenadas, pulsa **Ver en Google Maps** para abrir ese punto.

El navegador obtiene la ubicación. El segundo ejemplo usa las coordenadas para preparar un enlace que se abre en Google Maps. El enlace funciona sin clave de API y envía las coordenadas a Google al abrirlo.

## Documentación

Si necesitas distinguir qué ha fallado, consulta `error.code` en la función de error.

| Código | Qué ha ocurrido |
| --- | --- |
| 1 | El navegador o la configuración del sitio ha bloqueado el acceso. |
| 2 | No se ha podido determinar la ubicación. |
| 3 | Se ha agotado el tiempo disponible para obtenerla. |

`getCurrentPosition()` admite un tercer argumento con opciones. `timeout` limita el tiempo de adquisición en milisegundos. `enableHighAccuracy` pide más precisión si está disponible. `maximumAge` indica la antigüedad máxima aceptada para una posición guardada por el navegador.

- [Pedir una posición y consultar las opciones en MDN](https://developer.mozilla.org/es/docs/Web/API/Geolocation/getCurrentPosition)
- [Crear enlaces a Google Maps](https://developers.google.com/maps/documentation/urls/get-started?hl=es)
