# Novis Estudio Legal — vista previa del sitio

Vista previa estática (HTML, CSS y JS sin dependencias) de la propuesta de rediseño de novislegal.com, como referencia para construirla en WordPress con Elementor.

## Ver la página

Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Estructura

- `index.html`: la página de inicio.
- `nuestra-historia.html`, `nuestro-equipo.html`, `sectores.html`, `novedades.html`, `contactanos.html`, `centroamerica.html`: las páginas del menú, con los textos e imágenes del sitio actual.
- `perfil-*.html`: una página por abogado, con el contenido de su perfil en el sitio actual.
- `css/styles.css`: todos los estilos, ordenados por secciones (índice al inicio), con variables de marca (negro #0B0B0C, fucsia #E50156). Sin estilos en línea en el HTML. Adaptable de 320 px a 5K: móvil (≤760 px), tableta (≤1080 px), escritorio, monitores grandes (≥1800 px) y 2K/4K/5K, donde todo crece en proporción.
- `js/lines.js`: las líneas fucsias animadas (portadas, pie, fondos suaves y fondo del equipo), dibujadas en `<canvas>`. Respetan la opción de reducir movimiento del sistema y se pausan fuera de pantalla.
- `js/main.js`: menú móvil (abrir, cerrar, tecla Escape) y aviso del formulario.
- `js/motion.js`: aparición al hacer scroll, cifras que cuentan y cabecera fija.
- `js/carrusel.js`: carrusel de servicios del inicio (flechas, barra de progreso y arrastre).
- `js/novedades.js`: buscador, filtros por categoría y fecha, y paginación de Novedades.
- `assets/img/`: imágenes de la biblioteca de medios del sitio actual; `equipo/` y `perfiles/` incluyen las fotos sin fondo (.webp).

## Tipografía

Source Serif 4 (títulos) e Inter (texto, menús y botones), desde Google Fonts.

## Pendiente

- Teléfonos de Nicaragua y Panamá.
- Enlaces de cada sector a su página.
- El formulario es solo visual; en WordPress se reemplaza por el widget Formulario de Elementor Pro.
