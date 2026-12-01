# Campaña de Lucas Jaramillo Areiza · 2027

Sitio estático en HTML, CSS y JavaScript nativo, listo para Vercel. No requiere instalar paquetes ni compilar.

## Publicar en Vercel

1. Descomprime la carpeta del sitio. En el primer nivel deben quedar `index.html`, `styles.css`, `script.js` y la carpeta `public`.
2. Sube esos archivos a un repositorio nuevo en GitHub. Conserva la carpeta `public` y sus archivos.
3. Entra a [vercel.com](https://vercel.com), inicia sesión y elige **Add New → Project**.
4. Importa el repositorio que acabas de crear.
5. Si Vercel pregunta por el framework, elige **Other**. No escribas un comando de instalación ni de compilación. Usa `.` como directorio de salida si el formulario lo solicita.
6. Pulsa **Deploy**. Al terminar, Vercel mostrará el enlace público del sitio.

## Probar la publicación

- Abre el enlace de Vercel desde un celular y toca los cuatro enlaces de navegación.
- Abre cada eje para leer el detalle.
- Comprueba que **Descargar PDF** descargue las propuestas y que **Compartir por WhatsApp** incluya el enlace publicado.

El PDF y el banner están en `public`. Si reemplazas uno, conserva su nombre y formato para que los enlaces sigan funcionando.

## Vista previa en WhatsApp

La etiqueta de imagen para compartir apunta al banner en `/public/banner-campana.jpeg`. Para que los rastreadores de WhatsApp encuentren la imagen después de publicar, puedes cambiar el valor de `og:image` en `index.html` por la URL absoluta que te entrega Vercel, por ejemplo `https://tu-dominio.vercel.app/public/banner-campana.jpeg`. No uses ese ejemplo literalmente: reemplázalo con el dominio real de tu sitio.
