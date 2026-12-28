# Loterías Alonso

Sitio web estático de Loterías Alonso, Administración Nº 419 de Madrid. No necesita compilación.

## Estructura

- `index.html` y `<página>/index.html`: una carpeta por página.
- `404.html`: página de error.
- `assets/css/sitio.css`: estilos comunes. `legal.css` lo comparten las dos páginas legales y cada página puede tener su propia hoja.
- `assets/css/aviso-juego.css`: avisos obligatorios de juego seguro (BOE-A-2026-20745). El bloque está en el pie de cada página y debe copiarse en las nuevas.
- `assets/js/sitio.js`: menú móvil, aviso emergente de juego seguro y aviso de cookies.
- `assets/img/` y `assets/fonts/`: imágenes y fuentes.
- `netlify.toml`: redirecciones, cabeceras de seguridad y caché.

La cabecera, el menú y el pie están repetidos en cada página: al cambiarlos hay que actualizar todas.

## Ver en local

```bash
python3 -m http.server 8000
```

Después abre <http://localhost:8000>.

## Publicación

Netlify publica la rama `main`. La política de seguridad (CSP) no permite scripts en línea: el JavaScript va siempre en `assets/js/`.
