# Santo Rosario Digital (Accesible)

Aplicación web bilingüe (Español / Inglés) del Santo Rosario y Guía de Confesión, diseñada especialmente con letra grande, alto contraste, lectura de misterios y audio para personas mayores.

## Estructura de archivos

- `index.html`: Estructura de la aplicación (solo HTML).
- `styles.css`: Temas litúrgicos de alto contraste, botones amplios y escalado de letra (`A−` / `A+`).
- `app.js`: Oraciones completas, lecturas de los 20 misterios, calendario litúrgico y santo del día, lectura en voz alta y Guía de Confesión.
- `sw.js`: Service worker para usar la app sin conexión. **Cambia `CACHE_VERSION` cada vez que publiques cambios.**
- `manifest.json`: Configuración para instalar como app en teléfono o tablet.
- `apple-touch-icon.png` (180×180) e `icons/`: íconos optimizados de la app (favicon, 192 y 512 px, y versiones *maskable* para Android).
- `Logo1.png`: logo original en alta resolución (solo como fuente para generar los íconos; la app no lo carga).

## Accesibilidad

- Botón **Escuchar** en la oración actual del Rosario, la Oración del Día, el Acto de Contrición y el Salmo 51 (usa la voz del dispositivo, a ritmo pausado).
- Letra mínima de unos 14 px y escalado de hasta 160 % con `A+`.
- Etiquetas para lectores de pantalla en los botones de idioma, tamaño de letra, color y pestañas.

## Seguridad

El HTML no contiene JavaScript: cada botón indica su acción con `data-action` (y `data-arg`), y `app.js` las atiende en un solo lugar (`UI_ACTIONS`). Esto permite una política de seguridad de contenido (CSP) que solo ejecuta scripts del propio sitio. Para añadir un botón nuevo, agrega su función a `UI_ACTIONS`.

## Privacidad

Las respuestas del Examen de Conciencia se guardan solo en el dispositivo (`localStorage`). Al final del Rito Guiado, el botón **"Terminé mi confesión: borrar mis respuestas"** las elimina.

## Calendario litúrgico

El color automático y el santo del día siguen el Calendario Romano General. La fecha de Pascua se calcula cada año y de ella dependen el Miércoles de Ceniza, la Semana Santa, el Triduo, Pentecostés y la Santísima Trinidad. El Adviento empieza el cuarto domingo antes de Navidad y la Navidad termina con el Bautismo del Señor. Las solemnidades y fiestas usan su propio color; las memorias ceden ante los domingos, la Semana Santa y la Octava de Pascua, y en Cuaresma (y las memorias libres en Adviento) se mantiene el morado.

## Publicación en GitHub Pages

1. Crea un repositorio público en GitHub (por ejemplo `santo-rosario`).
2. Sube los archivos `index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.json`, `apple-touch-icon.png` y la carpeta `icons/` a la rama `main`.
3. Ve a **Settings > Pages**.
4. En **Source**, selecciona `Deploy from a branch`, elige `main` y `/ (root)` y haz clic en **Save**.
