<p align="center">
  <img src="docs/media/banner.png" alt="MATERIAL: un instrumento para imagen en movimiento experimental. macOS y Windows." width="100%">
</p>

<p align="center">
  <a href="https://github.com/ipaud/material/releases/latest"><img alt="Última versión" src="https://img.shields.io/github/v/release/ipaud/material?style=flat-square&color=fdc306&labelColor=10100f"></a>
  <a href="https://github.com/ipaud/material/releases"><img alt="Descargas" src="https://img.shields.io/github/downloads/ipaud/material/total?style=flat-square&color=fdc306&labelColor=10100f"></a>
  <img alt="Plataformas: macOS Apple Silicon y Windows x64" src="https://img.shields.io/badge/platform-macOS%20arm64%20%C2%B7%20Windows%20x64-fdfcfd?style=flat-square&labelColor=10100f">
  <a href="LICENSE"><img alt="Licencia MIT" src="https://img.shields.io/github/license/ipaud/material?style=flat-square&color=fdfcfd&labelColor=10100f"></a>
</p>

<p align="center">
  <a href="https://github.com/ipaud/material/releases/latest"><b>Descargar</b></a> ·
  <a href="https://material.ipaud.dev/es/">Web</a> ·
  <a href="https://material.ipaud.dev/es/tutorials/">Tutoriales</a> ·
  <a href="docs/GETTING_STARTED.md">Primeros pasos (inglés)</a>
</p>

<p align="center"><a href="README.md">English</a> · <b>Español</b> · <a href="README.ca.md">Català</a></p>

# MATERIAL

Un instrumento de escritorio para diseñar imagen en movimiento experimental.

MATERIAL no es una galería de filtros. Construyes un **sistema visual** —una fuente, una técnica, un material que se
repite y las señales que los mueven— y juegas con sus reglas hasta que la imagen es algo que no habrías dibujado a
mano.

Construye un sistema visual. Explora en qué se puede convertir. Tócalo.

```
FUENTE → TÉCNICA → MATERIAL → MODULACIÓN → SALIDA
```

<p align="center">
  <img src="docs/media/demo.webp" alt="MATERIAL tocando Liquid Letter en el espacio Play: un muro de letras que dicen DRIFT se derrite siguiendo el movimiento de un campo de ruido" width="720">
</p>

Todo funciona en tu máquina. Sin cuenta, sin nube, sin telemetría, sin subir nada. Lo único que hace por su cuenta a
través de la red es preguntar a GitHub, como mucho una vez al día, si hay una versión nueva de MATERIAL
([cómo funcionan las actualizaciones](docs/UPDATES.md), en inglés; una opción del menú lo apaga).

## Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/media/shot1.webp" alt="Un generador Voronoi reconstruido como grupos de círculos blancos y grises; la biblioteca a la izquierda, los parámetros de Mosaic a la derecha y la forma de onda del tema con su rejilla de pulsos debajo"><br><sub><b>Build.</b> Un campo Voronoi reconstruido con círculos, y el bajo moviendo su escala. Cada parámetro es una regla que puedes mover.</sub></td>
    <td width="50%"><img src="docs/media/shot2.webp" alt="Feedback Zoom convirtiendo una rejilla en un túnel de líneas, con el panel de señales mostrando el bajo conectado al Zoom"><br><sub><b>Modulación.</b> Feedback Zoom sobre una rejilla, movido por el bajo. Cualquier señal puede mover cualquier parámetro.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/media/shot3.webp" alt="Una rejilla de piezas con ondas en movimiento, cada una en un instante distinto, y la rejilla de pulsos detectada en la línea de tiempo"><br><sub><b>Tiempo.</b> Cada pieza enseña un instante distinto de la fuente. La rejilla de pulsos, detectada del audio, está debajo.</sub></td>
    <td><img src="docs/media/shot4.webp" alt="Celdas Voronoi a la deriva convertidas en contornos magenta, cian y amarillo brillantes por la técnica Motion RGB"><br><sub><b>Movimiento.</b> El flujo óptico convierte lo que se mueve en color. Sin modelo de seguimiento, solo movimiento.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/media/shot5.webp" alt="El espacio Play: letras repetidas que dicen WAVE se doblan por el encuadre, con cuatro Looks, el macro DRIFT, un pad y la sincronía al compás debajo"><br><sub><b>Play.</b> Llama a los Looks desde el teclado, transiciona entre ellos y graba lo que tocas como un Take.</sub></td>
    <td><img src="docs/media/shot6.webp" alt="Liquid Letter: un muro de letras grandes que dicen DRIFT se derrite siguiendo el movimiento de un campo de ruido, y la cadena de técnicas muestra Mosaic seguido de Flow Displace"><br><sub><b>Cadenas.</b> Mosaic dibuja las letras y Flow Displace las dobla. Hasta tres técnicas seguidas, o empieza desde una de las trece Recipes.</sub></td>
  </tr>
</table>

## Descargar

Baja la última versión desde [Releases](https://github.com/ipaud/material/releases/latest). Cada versión indica el
SHA-256 de cada archivo. En macOS, después, MATERIAL se actualiza solo; en Windows te avisa cuando hay una versión nueva
y abre su página.

**macOS (Apple Silicon)** — baja `MATERIAL-<versión>-arm64.zip`, descomprímelo y arrastra `MATERIAL.app` a
Aplicaciones. La app no está firmada con un Apple Developer ID, así que macOS dice que no puede abrirla: clic derecho,
**Abrir** y otra vez **Abrir**. O ejecuta esto una sola vez:

```bash
xattr -dr com.apple.quarantine /Applications/MATERIAL.app
```

**Windows (64 bits)** — baja `MATERIAL-<versión>-win-x64-setup.exe` (instalador) o `MATERIAL-<versión>-win-x64.zip`
(portable). La app no está firmada, así que Windows dice "Windows protegió su PC": **Más información → Ejecutar de
todas formas**.

**FFmpeg** — MATERIAL usa FFmpeg y ffprobe para leer y exportar vídeo. macOS: `brew install ffmpeg` (MATERIAL lo busca
en el PATH y en `~/.local/bin`, `/opt/homebrew/bin`, `/usr/local/bin`, `/usr/bin`). Windows:
`winget install Gyan.FFmpeg`, `choco install ffmpeg` o `scoop install ffmpeg`.

## Compilar desde el código

Necesitas Node 22+ y FFmpeg (arriba).

```bash
npm install
npm run dev        # desarrollo, con recarga en caliente
```

```bash
npm run package    # .app sin firmar en release/mac-arm64/
npm run dist       # build para distribuir
npm run dist:win   # build de Windows (en Windows)
```

Otros scripts: `npm test`, `npm run typecheck`, `npm run lint`, `npm run format`.

## Los primeros cinco minutos, sin nada

No necesitas importar nada para empezar.

1. Añade una fuente **Noise Field** o **Grid**. El instrumento ya está en marcha.
2. Ponle una técnica: prueba **Time Field** y luego **Feedback Zoom**.
3. Guarda dos estados como Pins, conviértelos en Looks y transiciona entre ellos.

En [CREATIVE_GUIDE.md](docs/CREATIVE_GUIDE.md) (en inglés) verás qué hacen las siete áreas creativas y qué
combinaciones vale la pena conocer.

## Los primeros cinco minutos, con material propio

1. Suelta un vídeo en la ventana, y un archivo de audio con él.
2. **Mosaic** se aplica solo. Arrastra **Columns** y **Scale**.
3. Mantén pulsado **`** o pulsa **A/B** para comparar con la fuente sin tocar.
4. Añade una conexión: **+ ADD MAPPING**, elige `Bass → Scale` y pulsa **Espacio**.
5. Pulsa **DETECT** o **TAP** en la línea de tiempo para ajustarte a la rejilla de pulsos.
6. Pulsa **P** para guardar Pins. En la biblioteca, **Make Look** asigna un Pin a un hueco de reproducción. Luego usa
   **1**–**9** para tocar los Looks.
7. Cambia al espacio **PLAY** (⌘⌥3), pon **SYNC** en `BAR` y cambia de Look en el primer pulso del compás.
8. Pulsa **G** para mutar lo que suena y mantén **B** para escucharlo antes de aplicarlo.
9. **Export**: imagen fija, secuencia PNG, H.264 o ProRes.

Recorrido más largo: [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) (en inglés).

## Qué hace MATERIAL

| Área         | Estado                                                                                                                              |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Fuentes      | PNG/JPEG/WebP, MP4/MOV (H.264, HEVC), WAV/MP3/AAC/M4A, SVG; y en directo (LIVE): cámara, pantalla, ventana                          |
| Técnicas     | Mosaic, Temporal Mosaic, Echo, Step Print, Slit Scan, Feedback, Motion, Simulation                                                  |
| Shaders      | Paquetes de shaders locales: datos + GLSL, sin código de plugin; sus parámetros son controles reales; subconjunto ISF de una pasada |
| Materiales   | Cuadrado, círculo, línea, punto, rectángulo, triángulo, SVG propio, imagen                                                          |
| Audio        | Análisis sin conexión: general, RMS, pico, graves, medios, agudos, centroide, flujo, ataques; detección de tempo y tap tempo        |
| Rejilla      | Compases, pulsos, subdivisiones y marcadores a partir de BPM + desfase + compás                                                     |
| Imagen       | Luminancia, contraste y energía de bordes del propio fotograma, calibrados para cada fuente                                         |
| Movimiento   | Cantidad, actividad, dirección X/Y y el CENTRO del movimiento, a partir de flujo óptico, sin modelo de seguimiento                  |
| Modulación   | Cualquier señal → cualquier parámetro modulable: sumar o fijar, rango de entrada/salida, curva, suavizado, congelar                 |
| Disparadores | Pulso / compás / subdivisión / ataque / marcador → impulsos, congelar, acciones de Look y de transición, todo cuantizable           |
| Pins         | Instantáneas guardadas en el proyecto; Make Look asigna uno de los nueve huecos de actuación                                        |
| Looks        | Nueve huecos que se llaman desde el teclado, con transiciones en segundos, pulsos o compases                                        |
| MIDI         | Web MIDI, MIDI Learn para parámetros, macros y acciones, recogida suave (pickup / soft takeover)                                    |
| Play         | Espacio propio: tira de Looks, macros, pads, acciones cuantizadas, HUD mínimo                                                       |
| Captura      | Graba lo que tocas como un Take (faders, macros, Looks, transiciones, congelar); reprodúcelo, edítalo, expórtalo                    |
| Mutar        | CURRENT / CANDIDATE: genera, escucha, aplica o guarda como Pin sin tocar la salida                                                  |
| Explorar     | Variaciones con semilla, parámetros bloqueados, MUTATE alrededor de una elección                                                    |
| Exportar     | Imagen PNG, secuencia PNG (alfa), H.264 MP4, ProRes 422 HQ, ProRes 4444 (alfa)                                                      |
| Proyectos    | JSON `.material`, autoguardado + recuperación tras un cierre, reenlazar medios perdidos, migración v1 → v7                          |
| Directo      | Fuentes de cámara / pantalla / ventana, permisos solo cuando los pides, historial temporal en tiempo real, sin captura de audio     |
| Salida       | Destino de pantalla: pantalla completa en el monitor que elijas, réplica pasiva, reparto en directo                                 |

## Teclado

|                                    |                                                       |
| ---------------------------------- | ----------------------------------------------------- |
| `Espacio`                          | reproducir / pausar                                   |
| `` ` `` (mantener)                 | ver el original                                       |
| `⌘N` `⌘O` `⌘S` `⇧⌘S`               | nuevo / abrir / guardar / guardar como                |
| `⌘I`                               | importar medios                                       |
| `⌘E`                               | exportar                                              |
| `⌘Z` `⇧⌘Z`                         | deshacer / rehacer                                    |
| `⌘D`                               | capa de depuración                                    |
| doble clic en el visor             | ajustar                                               |
| `shift` + arrastrar un deslizador  | control fino                                          |
| doble clic en un deslizador        | volver al valor por defecto                           |
| `1`–`9`, `⇧1`–`⇧9`                 | aplicar / sobrescribir huecos de Look                 |
| `P`, `F`                           | guardar Pin, congelar todo                            |
| `R`, `T`                           | preparar grabación, reproducir el Take seleccionado   |
| `Q`, `M`, `Tab`, `Esc`             | cuantización, transición, HUD, cancelar (Performance) |
| `Z X C V`                          | pads (Performance)                                    |
| `G`, `⇧G`, `B` (mantener), `Intro` | mutar, mutar otra vez, escuchar, aplicar              |

Referencia completa: [docs/SHORTCUTS.md](docs/SHORTCUTS.md) (en inglés), o pulsa **?** en la barra de título.

## Permisos (macOS)

- La **cámara** se pide solo cuando pulsas START en una fuente de cámara, nunca al abrir la app o un proyecto. Se
  concede en Ajustes del Sistema → Privacidad y seguridad → Cámara.
- La **captura de pantalla o de ventana** pide Grabación de pantalla la primera vez que empiezas una captura o listas
  las ventanas: Ajustes del Sistema → Privacidad y seguridad → Grabación de pantalla y audio del sistema (macOS te pide
  autenticarte y puede pedir que reinicies MATERIAL).
- MATERIAL nunca pide el micrófono ni el audio del sistema.

## Límites actuales

- macOS (Apple Silicon) y Windows (64 bits). La versión de Windows es nueva: los tests y un arranque de la app se
  ejecutan en una máquina Windows real en CI, pero se ha usado poco a mano.
- El rendimiento depende de la GPU, la resolución y las técnicas activas; las medidas publicadas usan una composición
  1080p en Apple Silicon.
- Los proyectos `.material` no incluyen los medios. Las rutas se guardan relativas al proyecto si los archivos están en
  su carpeta o debajo, y absolutas si no: guarda los medios dentro de la carpeta del proyecto para que viajen con él, o
  reenlázalos después de moverlo. Las versiones de formato desconocidas se rechazan en vez de adivinarse.
- Una sola pantalla de salida a la vez; las fuentes en directo no se pueden exportar a secuencia o vídeo; la ventana
  capturada hay que volver a elegirla en cada sesión.
- La captura en directo depende de los permisos del sistema. En macOS, la cámara se pide al pulsar START; la captura de
  pantalla o ventana puede necesitar aprobación en Ajustes del Sistema y reiniciar la app.
- El historial temporal llega a **2,29 s** (56 huecos a 1/24 s) a resolución de previsualización.
- El color es sRGB en todo el proceso. Todavía no hay flujo Rec.709, lineal ni HDR.
- Los keyframes existen en el formato de proyecto pero no tienen interfaz.
- Un solo BPM global por proyecto, sin mapa de tempo: la música que se desvía se saldrá de la rejilla.
- No se ha probado con hardware MIDI físico: toda la validación MIDI usó un dispositivo CoreMIDI virtual.
- Un paquete de shaders no está aislado. MATERIAL rechaza los accidentes obvios y limita lo que un paquete puede
  declarar, pero un GLSL bien formado aún puede saturar la GPU: instala paquetes de gente de confianza.
- Los shaders propios son solo de fragmento y de una pasada, con una textura de origen.
- Las señales de imagen y movimiento sobre fuentes en directo son de directo: existen en la sala y no salen en las
  exportaciones, como cualquier otra señal en directo.
- El movimiento se mide con flujo óptico sobre una rejilla de análisis de 320×180, así que ve movimiento, no objetos.
  No hay seguimiento, ni profundidad, ni reconocimiento.
- Performance Capture graba la intención, no la imagen: tus gestos se reproducen mientras Signals, Audio y Patterns se
  vuelven a calcular. Los gestos en directo que **no** grabaste siguen sin salir en las exportaciones.
- Un Take es una sola actuación a la vez. Sin punch-in, sin overdub, sin Takes colocados como clips en una línea de
  tiempo, sin ajuste al pulso: mira el [BACKLOG](docs/BACKLOG.md#v07--performance-capture) (en inglés).
- ProRes depende de tu build de FFmpeg; la opción se oculta si el codificador no está.

## Documentación

La documentación está en inglés.

**Empieza aquí** — [GETTING_STARTED](docs/GETTING_STARTED.md) ·
[PRODUCT_PRINCIPLES](docs/PRODUCT_PRINCIPLES.md) ·
[SHORTCUTS](docs/SHORTCUTS.md) ·
[RELEASE_NOTES](docs/RELEASE_NOTES.md)

**Sistemas** — [PERFORMANCE_CAPTURE](docs/PERFORMANCE_CAPTURE.md) ·
[AUTOMATION](docs/AUTOMATION.md) · [SHADERS](docs/SHADERS.md) · [SHADER PACKS](docs/SHADER_PACKS.md) · [ISF](docs/ISF.md) · [SIGNALS](docs/SIGNALS.md) ·
[MODULATION](docs/MODULATION.md) ·
[PARAMETER_EVALUATION](docs/PARAMETER_EVALUATION.md) ·
[PERFORMANCE](docs/PERFORMANCE.md) ·
[MIDI](docs/MIDI.md) ·
[TEMPORAL_ENGINE](docs/TEMPORAL_ENGINE.md)

**Por dentro** — [ARCHITECTURE](docs/ARCHITECTURE.md) ·
[TECHNIQUE_API](docs/TECHNIQUE_API.md) ·
[MATERIAL_API](docs/MATERIAL_API.md) ·
[EXPORT_PIPELINE](docs/EXPORT_PIPELINE.md) ·
[PROJECT_FORMAT](docs/PROJECT_FORMAT.md) ·
[BACKGROUND_RENDERING](docs/BACKGROUND_RENDERING.md)

**Referencia** — [TROUBLESHOOTING](docs/TROUBLESHOOTING.md) ·
[DECISIONS](docs/DECISIONS.md) ·
[ROADMAP](docs/ROADMAP.md)
