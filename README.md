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
- `css/styles.css`: estilos con variables de marca (negro #0B0B0C, fucsia #E50156) y diseño adaptable (escritorio, tableta y móvil).
- `js/lines.js`: las líneas fucsias animadas de la portada, dibujadas en `<canvas>`. Respetan la opción de reducir movimiento del sistema y se pausan fuera de pantalla.
- `js/main.js`: menú móvil (abrir, cerrar, tecla Escape).
- `js/motion.js`: aparición al hacer scroll, cifras que cuentan y cabecera fija.
- `assets/img/`: imágenes tomadas de la biblioteca de medios del sitio actual.

## Tipografía

Source Serif 4 (títulos) e Inter (texto, menús y botones), desde Google Fonts.

## Pendiente

- Teléfonos de Nicaragua y Panamá.
- Enlaces reales de redes sociales, de cada perfil del equipo y de cada sector.
- El formulario es solo visual; en WordPress se reemplaza por el widget Formulario de Elementor Pro.
