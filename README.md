# Conecta Run — Corre · Conecta · Crece

Sitio estático de Conecta Run. La raíz es hoy una tarjeta de presentación
(con `noindex`), y las páginas completas viven en las rutas de cada evento.

## Rutas

| Ruta | Página |
|---|---|
| `index.html` | Tarjeta principal de Conecta Run |
| `santa-5k/` | Santa 5K |
| `santa5k/` | Copia idéntica de Santa 5K, para quien escriba la ruta sin guion |
| `socialnavideno/` | Social Navideño |

## Archivos compartidos

Las páginas de eventos comparten, desde la raíz del repo:

- `style.css` — estilos comunes.
- `i18n.js` — selector ES · EN · DE · PT · ZH; guarda el idioma en
  `localStorage` con la clave `jaqui-lang`, sin backend.
- `cursor.js` — cursor de tenis animado que sigue el mouse; en pantallas
  táctiles o sin JavaScript queda el cursor estático definido en `style.css`.

Las imágenes van incrustadas en el HTML de cada evento, por eso esos
archivos pesan cerca de 2 MB cada uno.

## Probarlo localmente

```bash
python3 -m http.server 8000
```

y abrir <http://localhost:8000>, <http://localhost:8000/santa-5k/> o
<http://localhost:8000/socialnavideno/>. Servirlo por HTTP importa: las
páginas de eventos cargan `../style.css`, `../i18n.js` y `../cursor.js`.

## Mantenimiento

- `santa-5k/index.html` y `santa5k/index.html` son hoy idénticos: cualquier
  cambio en uno debe copiarse al otro, o las dos rutas mostrarán datos
  distintos del mismo evento.
- Al editar textos, actualizar las claves de `i18n.js` en los cinco idiomas.
- Si se agrega un evento, crear su carpeta con `index.html` reutilizando los
  tres archivos compartidos, y anotarlo en la tabla de rutas de arriba.
