# AM Propiedades - Template estatico

Template inmobiliario HTML/CSS/JS listo para demo o clon rapido en Vercel.

## Estructura base

- `index.html`: home + secciones comerciales.
- `propiedades.html`: listado y filtros.
- `propiedad.html`: detalle dinamico de una propiedad.
- `404.html`: pagina de error personalizada (branding).
- `frontend/js/data.js`: datos editables (empresa, propiedades, indicadores, zonas, testimonios).
- `frontend/js/main.js`: logica de render, filtros, links y comportamiento UI.
- `frontend/css/main.css`: estilos globales y responsive.
- `assets/`: logo e imagenes locales.

## Uso rapido (2 minutos)

1. Clona o descarga el proyecto.
2. Abre la carpeta en VS Code.
3. Edita textos y datos en `frontend/js/data.js`.
4. Reemplaza logo e imagenes en `assets/` (y URLs externas en `data.js` si aplica).
5. Ajusta metadatos SEO (title/description/canonical/og) en los HTML.
6. Sube a Vercel como proyecto estatico.

## Que tocar para personalizar rapido

- Marca y contacto:
  - `company` dentro de `frontend/js/data.js`.
  - Navbar/footer en `index.html`, `propiedades.html`, `propiedad.html`, `404.html`.
- Propiedades y filtros:
  - Array `properties` en `frontend/js/data.js`.
  - Opciones de filtros en `propiedades.html`.
- Zonas SEO:
  - Array `zones` en `frontend/js/data.js`.
  - Landings: `zona-centro-bahia-blanca.html`, `zona-palihue.html`, `zona-barrio-universitario.html`, `zona-monte-hermoso.html`.

## Deploy en Vercel

1. Importa el repo en Vercel.
2. Framework Preset: `Other`.
3. Build Command: vacio.
4. Output Directory: vacio (raiz).
5. Deploy.

## Checklist antes de entregar a cliente

- Validar links del menu y footer.
- Confirmar que `404.html` abre correctamente en rutas inexistentes.
- Revisar WhatsApp/email/telefono.
- Verificar mobile en home, listado, detalle y landings.
- Reemplazar textos de marca y metadata final.
