# Explora Bolivia — tarea de Bootstrap local

## Abrir
Extrae el ZIP completo y abre index.html con doble clic en un navegador moderno (Chrome, Edge o Firefox). No requiere internet ni instalación. Para editar, abre la carpeta explora-bolivia en Visual Studio Code.

## Estructura
index.html                 Página principal con etiquetas semánticas
bootstrap/css/             Bootstrap CSS y su mapa, extraídos del ZIP proporcionado
bootstrap/js/              Bundle original, mapa y adaptación para apertura local
css/style.css              Estilos personalizados y ajustes para móviles
js/script.js               Menú móvil, carrusel y validación del formulario
img/                       Cuatro ilustraciones SVG locales originales

## Requisitos
- Navbar con cinco opciones: Inicio, Destinos, Nosotros, Galería y Contacto.
- Carousel de Bootstrap con cuatro imágenes locales, flechas, indicadores y gestos táctiles.
- Tres tarjetas de contenido.
- Formulario con nombre, correo, destino y mensaje; validación del navegador.
- Footer con información y enlaces.
- Grillas Bootstrap: container, row, col-12, md:col-4, md:col-5, md:col-6, md:col-7 y md:col-8.
- Etiquetas semánticas: header, nav, main, section, article, figure, figcaption, form, address y footer.
- Diseño adaptable y navegación con teclado.

## Versión utilizada
Se utilizaron los archivos de bootstrap-6.0.0-alpha.1-dist.zip, indicado por el usuario.
La imagen de la consigna menciona Bootstrap 5.3.8: este proyecto usa la versión 6.0.0 alpha 1 del archivo entregado. Bootstrap 6 utiliza clases responsive como md:col-4.
El bundle original usa exportaciones ESM. Para que el proyecto funcione con doble clic sin servidor, bootstrap.local.js conserva el código del bundle y adapta únicamente las exportaciones a window.bootstrap, dentro de una función aislada. El archivo original se incluye intacto.

## Formulario
Es una demostración académica: valida los datos y muestra un mensaje. No envía correos, no guarda datos y no necesita servidor. El correo del footer es un ejemplo; sustituirlo antes de usar el sitio de forma real.

## Imágenes
Las cuatro ilustraciones se crearon para este proyecto y están incluidas como archivos SVG en img/. No hay imágenes ni fuentes remotas.
