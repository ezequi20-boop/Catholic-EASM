# Santo Rosario Digital (Accesible)

Aplicación web bilingüe (Español / Inglés) del Santo Rosario y Guía de Confesión, diseñada especialmente con letra grande, alto contraste, lectura de misterios y audio para personas mayores.

## Estructura de archivos

- `index.html`: Estructura de la aplicación (solo HTML).
- `styles.css`: Temas litúrgicos de alto contraste, botones amplios y escalado de letra (`A−` / `A+`).
- `app.js`: Oraciones completas, lecturas de los 20 misterios, calendario litúrgico y santo del día, lectura en voz alta y la lógica de la Guía de Confesión.
- `confession-data.js`: Preguntas del examen de conciencia por perfil (cualquier persona, niños, jóvenes, solteros, casados), en español e inglés, el rito guiado y las oraciones de arrepentimiento.
- `fonts/`: Fuentes Plus Jakarta Sans y Fraunces (licencia SIL OFL, incluida en la carpeta), guardadas en la app para que funcionen sin conexión.
- `sw.js`: Service worker para usar la app sin conexión. **Cambia `CACHE_VERSION` cada vez que publiques cambios.**
- `manifest.json`: Configuración para instalar como app en teléfono o tablet.
- `apple-touch-icon.png` (180×180) e `icons/`: íconos optimizados de la app (favicon, 192 y 512 px, y versiones *maskable* para Android).
- `Logo1.png`: logo original en alta resolución (solo como fuente para generar los íconos; la app no lo carga).

## Guía de Confesión

La Confesión tiene 4 pasos: **Prepárate** (para quién es el examen y, si se quiere, hombre o mujer), **Examen** (Sí/No), **Confesarme** (qué decir en el confesionario, con la lista de lo marcado en primera persona y la oración de arrepentimiento) y **Después** (Salmo 51 y borrar respuestas).

Para editar las preguntas, abre `confession-data.js`. Cada pregunta pregunta directamente por una falta («¿He …?» / «Have I …?»); la frase para el confesionario se genera sola. Para adaptar el texto al género usa `{o|a}` (terminación masculina|femenina) o `{palabra hombre|palabra mujer|palabra neutra}`.

## Accesibilidad

- Botón **Escuchar** en la oración actual del Rosario, la Oración del Día, el Acto de Contrición y el Salmo 51 (usa la voz del dispositivo, a ritmo pausado).
- Letra mínima de unos 14 px y escalado de hasta 160 % desde el botón de ajustes.
- Cuentas del Rosario grandes: en el celular su tamaño se ajusta al espacio disponible.
- Sin zoom accidental por doble toque (el zoom con dos dedos sigue funcionando) y respeto de las áreas seguras del iPhone y el iPad.
- Etiquetas para lectores de pantalla en los botones de idioma, tamaño de letra, color y pestañas.

## Seguridad

El HTML no contiene JavaScript: cada botón indica su acción con `data-action` (y `data-arg`), y `app.js` las atiende en un solo lugar (`UI_ACTIONS`). Esto permite una política de seguridad de contenido (CSP) que solo ejecuta scripts del propio sitio. Para añadir un botón nuevo, agrega su función a `UI_ACTIONS`.

## Privacidad

Las respuestas del Examen de Conciencia se guardan solo en el dispositivo (`localStorage`). Al final del Rito Guiado, el botón **"Terminé mi confesión: borrar mis respuestas"** las elimina.

## Calendario litúrgico

El color automático y el santo del día siguen el Calendario Romano General. La fecha de Pascua se calcula cada año y de ella dependen el Miércoles de Ceniza, la Semana Santa, el Triduo, Pentecostés y la Santísima Trinidad. El Adviento empieza el cuarto domingo antes de Navidad y la Navidad termina con el Bautismo del Señor. Las solemnidades y fiestas usan su propio color; las memorias ceden ante los domingos, la Semana Santa y la Octava de Pascua, y en Cuaresma (y las memorias libres en Adviento) se mantiene el morado.

## Publicación en GitHub Pages

1. Crea un repositorio público en GitHub (por ejemplo `santo-rosario`).
2. Sube los archivos `index.html`, `styles.css`, `app.js`, `confession-data.js`, `sw.js`, `manifest.json`, `apple-touch-icon.png` y las carpetas `icons/` y `fonts/` a la rama `main`.
3. Ve a **Settings > Pages**.
4. En **Source**, selecciona `Deploy from a branch`, elige `main` y `/ (root)` y haz clic en **Save**.
