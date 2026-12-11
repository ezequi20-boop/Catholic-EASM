# CLAUDE.md · Catholic EASM

Guía para Claude en este repositorio. Responde al usuario en **español**.

## Qué es la app

**Catholic EASM** es una web app (PWA) bilingüe español/inglés, sin frameworks ni paso de compilación, publicada con GitHub Pages desde `main` (raíz). Pensada para todo público: personas mayores (letra grande, audio) y jóvenes (diseño moderno).

Funciones:
- **Santo Rosario** completo (5 misterios) y corto (1 misterio), con cuentas interactivas: línea vertical a la izquierda en pantallas ≥ 860 px y arco con botón circular abajo en celular/iPad vertical.
- **Calendario litúrgico** con Pascua calculada cada año (fiestas móviles, Adviento, colores litúrgicos automáticos) y **santo del día**.
- **Guía de Confesión en 4 pasos**: Prepárate → Examen → Confesarme → Después. Empieza con un aviso: la app no sustituye el sacramento. En el paso 3, ruedas para indicar la última confesión (días, semanas, meses o años).
- **En el confesionario** (`view-confessional`): lista en pantalla privada oscura, tarjetas para mostrar al sacerdote (ES/EN) y dudas frecuentes. Nada se envía.
- **Tiempo litúrgico**: la etiqueta del inicio abre una ventana (`season-dialog`) con la explicación del tiempo actual y de los demás.
- **Privacidad** (`view-privacy`) y **Derechos de autor** (`view-legal`), enlazados desde el pie de página, donde también está el nombre del autor.
- Lectura en voz alta (Web Speech API), modo sin conexión (service worker), apariencia clara/oscura/del dispositivo combinada con el color litúrgico (blanco, morado, verde, rojo, automático) y opción «Reducir animaciones».

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Solo HTML (sin `<script>` ni `<style>` en línea). Vistas: `view-home`, `view-rosary`, `view-confession`, `view-confessional`, `view-tutorial`, `view-privacy`, `view-legal`; ventana `season-dialog` y pantallas `private-screen` y `priest-card-screen`. Incluye la meta CSP. |
| `styles.css` | Variables de los 4 temas, estilos base, la capa "DISEÑO 2026" y, al final, las variantes claro/oscuro (`data-mode`), Sí verde / No rojo, rueda, confesionario y animaciones (se apagan con `data-motion="reduce"`). |
| `app.js` | `UI_STRINGS` (es/en), misterios, oraciones, santos (`SPECIFIC_SAINTS` + `SAINT_RANKS`), calendario móvil, `state`, Rosario, Confesión, `UI_ACTIONS`, registro del service worker. |
| `confession-data.js` | Preguntas (`CONF_QUESTIONS`), secciones, perfiles (`CONF_PROFILES`: general, kids, youth, singles, married), rito (`CONF_RITE`), oraciones de arrepentimiento, tarjetas para el sacerdote (`PRIEST_CARDS`) y dudas frecuentes (`BOOTH_FAQ`). Se carga **antes** de `app.js`. |
| `info-data.js` | Explicación de los tiempos litúrgicos (`SEASON_INFO`), privacidad (`PRIVACY_DOC`) y derechos de autor (`LEGAL_DOC`). Se carga antes de `app.js`. |
| `sw.js` | Service worker (red primero, caché de respaldo) con la lista `ASSETS`. |
| `manifest.json`, `apple-touch-icon.png`, `icons/` | PWA e íconos optimizados (192/512 y *maskable*). `Logo1.png` es el original en alta resolución; la app no lo carga. |
| `fonts/` | Plus Jakarta Sans (texto) y Fraunces (títulos), woff2, licencia OFL incluida. |
| `LICENSE` | Licencia MIT del proyecto (© 2026 Ezequiel A. Soto Montañez). Las fuentes conservan su propia licencia OFL. |

## Reglas obligatorias

1. **CSP estricta, sin JavaScript en el HTML.** Nunca uses `onclick`, `onchange` ni `<script>` en línea.
   - Botones: `data-action="nombre"` y, si hace falta, `data-arg="valor"`.
   - Selectores: `data-change="nombre"`.
   - Registra cada acción en `UI_ACTIONS` o `UI_CHANGE_ACTIONS` de `app.js` (un único manejador delegado).
   - En JS se puede usar `el.onclick = ...` o `addEventListener` (no rompe la CSP).
   - La CSP solo permite recursos de `'self'`: nada de CDN ni fuentes externas. Si agregas fuentes, imágenes o scripts, guárdalos en el repo.
2. **Sube `CACHE_VERSION` en `sw.js` en cada actualización publicada** (actualmente `ceasm-v5`). Si agregas archivos, añádelos también a `ASSETS`.
3. **Pantalla y zoom en iPad/móvil:**
   - Respeta las áreas seguras con `--safe-top/right/bottom/left` (`env(safe-area-inset-*)`); `viewport-fit=cover` deja el contenido bajo la barra de estado en modo app.
   - `touch-action: manipulation` (en todos los elementos) y el manejador `touchend` de `app.js` evitan el zoom por doble toque. **No** bloquees el zoom con dos dedos (`user-scalable=no`): es necesario para accesibilidad.
   - Al cambiar de vista o de paso, usa `scrollToTopNow()` (sin animación): el paso nuevo debe verse desde arriba.
   - En tablet/computadora, `fixPrayerCardHeight()` fija la altura de la oración para que los botones del Rosario no se muevan.
   - Los `select` e `input` deben tener `font-size: 16px` o más, o iPhone hace zoom al tocarlos.
   - Los objetivos táctiles deben medir al menos 44 px.
   - Las cuentas del arco móvil se ubican y dimensionan en `renderMobileArch()`, según el espacio disponible (variables `--m-bead-size` / `--m-bead-major`).
4. **Textos bilingües.** Todo texto visible lleva una clave `data-i18n` (o `data-i18n-aria`) que existe en `UI_STRINGS.es` y `UI_STRINGS.en`.
5. **Confesión:**
   - Cada pregunta pregunta directamente por la falta: «¿He …?» / «Have I …?». "Sí" significa "lo cometí".
   - La frase para el confesionario se genera sola con `confessPhrase()`.
   - Para adaptar al género usa `{o|a}` o `{masculino|femenino|neutro}`. Las preguntas exclusivas de un género llevan `only: "m" | "f" | "n"`.
   - Las respuestas se guardan solo en `localStorage` (`ceasm_exam_answers`, y `ceasm_last_conf` para la última confesión). Nunca se envían ni se leen en voz alta.
   - Nunca sugieras que la app permite confesarse a distancia: la Confesión es siempre en persona.
9. **Animaciones accesibles:** cortas (< 0,4 s), sin parpadeos ni bucles, y siempre desactivables (`data-motion="reduce"`, que por defecto sigue a `prefers-reduced-motion`). No uses solo el color para comunicar algo (Sí/No llevan ✓ y ✕).
6. **Contenido católico:** debe ser fiel al Catecismo. No copies textos litúrgicos con derechos de autor (por ejemplo, ICEL o traducciones oficiales recientes); usa oraciones tradicionales de dominio público o redacción propia.
7. **Antes de publicar,** prueba con Playwright (Chromium preinstalado) en iPhone 13, iPhone SE, iPad y escritorio:
   - sin errores en la consola;
   - sin desborde horizontal;
   - flujo completo con clics reales;
   - modo sin conexión.

   Para servir la app localmente: `python3 -m http.server 8765`.
8. **Git:** desarrolla en la rama `claude/add-mit-license-j4tol6`, reiniciándola desde `main` después de cada merge. Si la sesión asigna otra rama, usa esa. Mensajes de commit descriptivos en español.

## Estado actual (diciembre de 2026)

Fusionado en `main` (PR #1 a #5):
- Calendario litúrgico móvil e íconos optimizados.
- CSS y JS separados, audio, service worker y accesibilidad.
- Eliminación de los `onclick` y CSP.
- Rediseño moderno: inicio compacto y ajustes en un solo botón.
- Confesión en 4 pasos con los perfiles de la guía del autor y adaptación hombre/mujer.
- Cuentas del Rosario más grandes.
- `CLAUDE.md` y licencia MIT.

En la rama de trabajo (diciembre de 2026): apariencia clara/oscura, Sí verde / No rojo, secciones del examen con «Toca aquí» y +, botones fijos del Rosario, autor y enlaces legales en el pie, rueda de la última confesión, tiempo litúrgico explicado, aviso de que la app no sustituye el sacramento, «En el confesionario» y animaciones accesibles.

## Pendiente

- **Revisión del autor** de las preguntas de Confesión en español (traducidas y adaptadas de su guía, con algunas nuevas), de las oraciones de las 11 celebraciones móviles, de las explicaciones de los tiempos litúrgicos, de las tarjetas y dudas del confesionario y de los textos de privacidad.
- **Derechos de autor por revisar:** el Salmo 51 (ES parece de la Liturgia de las Horas; EN, de la NAB) y la fórmula de absolución en inglés (ICEL). Conviene cambiarlos por versiones de dominio público (Torres Amat, Douay-Rheims) o resumirlos.
- **Santo del día:** solo 39 fechas tienen santo propio; el resto muestra una feria genérica. Se podría completar el calendario.
- **Fiestas trasladadas:** el calendario sigue el universal; en países donde la Epifanía, la Ascensión o el Corpus pasan a domingo puede haber diferencias.
- **Tema rosa:** no hay tema para Gaudete y Laetare.
- **GitHub Action:** opcional, para validar HTML y accesibilidad (`html-validate`, `pa11y`).
- **Rosario en celular:** en pantallas bajas, la barra de cuentas (~200 px) tapa parte de la oración al inicio; se podría compactar.
