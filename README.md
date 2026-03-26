# Generador de Código Único Estudiantil (CUE)

## Descripción
Este proyecto consiste en una aplicación web reactiva que genera automáticamente un Código Único Estudiantil (CUE) a partir de los datos capturados en un formulario.

## Tecnologías utilizadas
- HTML5
- CSS3
- JavaScript ES6+

## Cómo ejecutar el proyecto
1. Descargar o clonar el proyecto.
2. Abrir la carpeta en Visual Studio Code.
3. Ejecutar el archivo `index.html` en el navegador.
4. También se puede usar la extensión Live Server para visualizarlo localmente.

## Estructura del proyecto
- `index.html`: estructura de la interfaz
- `styles.css`: estilos visuales
- `app.js`: lógica reactiva y generación del CUE

## Funcionalidades
- Captura de nombre, apellidos, fecha de nacimiento, género, entidad y matrícula.
- Generación automática del CUE sin botones.
- Validación visual de la matrícula.
- Restricción para que los campos de texto no acepten números.
- Lógica separada de la vista.

## Reflexión: ¿Cómo gestionaste la reactividad en este proyecto?
La reactividad se gestionó mediante un objeto de estado central que almacena la información del formulario. Cada vez que el usuario modifica un campo, el estado se actualiza y se ejecuta una función `render()`, la cual recalcula el resultado del CUE y actualiza la interfaz automáticamente. De esta manera, el valor mostrado en pantalla siempre depende del estado actual de la aplicación, manteniendo un flujo de datos en una sola dirección y evitando manipulaciones directas e imperativas del DOM para obtener valores.