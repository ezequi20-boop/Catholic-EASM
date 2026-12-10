# Santo Rosario Digital (Accesible)

Aplicación web bilingüe (Español / Inglés) del Santo Rosario y Guía de Confesión, diseñada especialmente con letra grande, alto contraste, lectura de misterios y audio para personas mayores.

## Estructura de archivos

- `index.html`: Estructura principal de la aplicación.
- `styles.css`: Diseño de alto contraste, botones amplios y escalado de letra (`A−` / `A+`).
- `app.js`: Oraciones completas en cada cuenta (Credo, Padre Nuestro, Avemaría, Gloria, Fátima, La Salve), lecturas bíblicas de los 20 misterios, lectura en voz alta y Guía de Confesión.
- `manifest.json`: Configuración para instalar como app en teléfono o tablet.
- `apple-touch-icon.png` (180×180) e `icons/`: íconos optimizados de la app (favicon, 192 y 512 px, y versiones *maskable* para Android).
- `Logo1.png`: logo original en alta resolución (solo como fuente para generar los íconos; la app no lo carga).

## Calendario litúrgico

El color automático y el santo del día siguen el Calendario Romano General. La fecha de Pascua se calcula cada año y de ella dependen el Miércoles de Ceniza, la Semana Santa, el Triduo, Pentecostés y la Santísima Trinidad. El Adviento empieza el cuarto domingo antes de Navidad y la Navidad termina con el Bautismo del Señor. Las solemnidades y fiestas usan su propio color; las memorias ceden ante los domingos, la Semana Santa y la Octava de Pascua, y en Cuaresma (y las memorias libres en Adviento) se mantiene el morado.

## Publicación en GitHub Pages

1. Crea un repositorio público en GitHub (por ejemplo `santo-rosario`).
2. Sube los archivos `index.html`, `manifest.json`, `apple-touch-icon.png` y la carpeta `icons/` a la rama `main`.
3. Ve a **Settings > Pages**.
4. En **Source**, selecciona `Deploy from a branch`, elige `main` y `/ (root)` y haz clic en **Save**.
