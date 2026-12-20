<p align="center">
  <img src="docs/media/banner.png" alt="MATERIAL: un instrument per a imatge en moviment experimental. macOS i Windows." width="100%">
</p>

<p align="center">
  <a href="https://github.com/ipaud/material/releases/latest"><img alt="Última versió" src="https://img.shields.io/github/v/release/ipaud/material?style=flat-square&color=fdc306&labelColor=10100f"></a>
  <a href="https://github.com/ipaud/material/releases"><img alt="Descàrregues" src="https://img.shields.io/github/downloads/ipaud/material/total?style=flat-square&color=fdc306&labelColor=10100f"></a>
  <img alt="Plataformes: macOS Apple Silicon i Windows x64" src="https://img.shields.io/badge/platform-macOS%20arm64%20%C2%B7%20Windows%20x64-fdfcfd?style=flat-square&labelColor=10100f">
  <a href="LICENSE"><img alt="Llicència MIT" src="https://img.shields.io/github/license/ipaud/material?style=flat-square&color=fdfcfd&labelColor=10100f"></a>
</p>

<p align="center">
  <a href="https://github.com/ipaud/material/releases/latest"><b>Descarrega</b></a> ·
  <a href="https://material.ipaud.dev/ca/">Web</a> ·
  <a href="https://material.ipaud.dev/ca/tutorials/">Tutorials</a> ·
  <a href="docs/GETTING_STARTED.md">Primers passos (anglès)</a>
</p>

<p align="center"><a href="README.md">English</a> · <a href="README.es.md">Español</a> · <b>Català</b></p>

# MATERIAL

Un instrument d'escriptori per dissenyar imatge en moviment experimental.

MATERIAL no és una galeria de filtres. Construeixes un **sistema visual** —una font, una tècnica, un material que es
repeteix i els senyals que els mouen— i jugues amb les seves regles fins que la imatge és una cosa que no hauries
dibuixat a mà.

Construeix un sistema visual. Explora en què es pot convertir. Toca'l.

```
FONT → TÈCNICA → MATERIAL → MODULACIÓ → SORTIDA
```

<p align="center">
  <img src="docs/media/demo.webp" alt="MATERIAL tocant Liquid Letter a l'espai Play: un mur de lletres que diuen DRIFT es fon seguint el moviment d'un camp de soroll" width="720">
</p>

Tot funciona a la teva màquina. Sense compte, sense núvol, sense telemetria, sense pujar res. L'únic que fa pel seu
compte a través de la xarxa és preguntar a GitHub, com a molt un cop al dia, si hi ha una versió nova de MATERIAL
([com funcionen les actualitzacions](docs/UPDATES.md), en anglès; una opció del menú ho apaga).

## Captures

<table>
  <tr>
    <td width="50%"><img src="docs/media/shot1.webp" alt="Un generador Voronoi reconstruït com a grups de cercles blancs i grisos; la biblioteca a l'esquerra, els paràmetres de Mosaic a la dreta i la forma d'ona del tema amb la seva graella de pulsacions a sota"><br><sub><b>Build.</b> Un camp Voronoi reconstruït amb cercles, amb el baix movent-ne l'escala. Cada paràmetre és una regla que pots moure.</sub></td>
    <td width="50%"><img src="docs/media/shot2.webp" alt="Feedback Zoom convertint una graella en un túnel de línies, amb el panell de senyals mostrant el baix connectat al Zoom"><br><sub><b>Modulació.</b> Feedback Zoom sobre una graella, mogut pel baix. Qualsevol senyal pot moure qualsevol paràmetre.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/media/shot3.webp" alt="Una graella de peces amb ones en moviment, cadascuna en un instant diferent, i la graella de pulsacions detectada a la línia de temps"><br><sub><b>Temps.</b> Cada peça mostra un instant diferent de la font. La graella de pulsacions, detectada de l'àudio, és a sota.</sub></td>
    <td><img src="docs/media/shot4.webp" alt="Cel·les Voronoi a la deriva convertides en contorns magenta, cian i groc brillants per la tècnica Motion RGB"><br><sub><b>Moviment.</b> El flux òptic converteix el que es mou en color. Sense model de seguiment, només moviment.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/media/shot5.webp" alt="L'espai Play: lletres repetides que diuen WAVE es dobleguen pel quadre, amb quatre Looks, el macro DRIFT, un pad i la sincronia al compàs a sota"><br><sub><b>Play.</b> Crida els Looks des del teclat, fes transicions entre ells i grava el que toques com un Take.</sub></td>
    <td><img src="docs/media/shot6.webp" alt="Liquid Letter: un mur de lletres grans que diuen DRIFT es fon seguint el moviment d'un camp de soroll, i la cadena de tècniques mostra Mosaic seguit de Flow Displace"><br><sub><b>Cadenes.</b> Mosaic dibuixa les lletres i Flow Displace les doblega. Fins a tres tècniques seguides, o comença des d'una de les tretze Recipes.</sub></td>
  </tr>
</table>

## Descarrega

Baixa l'última versió des de [Releases](https://github.com/ipaud/material/releases/latest). Cada versió indica el
SHA-256 de cada arxiu. A macOS, després, MATERIAL s'actualitza sol; a Windows t'avisa quan hi ha una versió nova i obre
la seva pàgina.

**macOS (Apple Silicon)** — baixa `MATERIAL-<versió>-arm64.zip`, descomprimeix-lo i arrossega `MATERIAL.app` a
Aplicacions. L'app no està signada amb un Apple Developer ID, així que macOS diu que no la pot obrir: clic dret,
**Obre** i un altre cop **Obre**. O executa això una sola vegada:

```bash
xattr -dr com.apple.quarantine /Applications/MATERIAL.app
```

**Windows (64 bits)** — baixa `MATERIAL-<versió>-win-x64-setup.exe` (instal·lador) o `MATERIAL-<versió>-win-x64.zip`
(portàtil). L'app no està signada, així que Windows diu "Windows ha protegit el PC": **Més informació → Executa
igualment**.

**FFmpeg** — MATERIAL fa servir FFmpeg i ffprobe per llegir i exportar vídeo. macOS: `brew install ffmpeg` (MATERIAL el
busca al PATH i a `~/.local/bin`, `/opt/homebrew/bin`, `/usr/local/bin`, `/usr/bin`). Windows:
`winget install Gyan.FFmpeg`, `choco install ffmpeg` o `scoop install ffmpeg`.

## Compila des del codi

Necessites Node 22+ i FFmpeg (a dalt).

```bash
npm install
npm run dev        # desenvolupament, amb recàrrega en calent
```

```bash
npm run package    # .app sense signar a release/mac-arm64/
npm run dist       # build per distribuir
npm run dist:win   # build de Windows (a Windows)
```

Altres scripts: `npm test`, `npm run typecheck`, `npm run lint`, `npm run format`.

## Els primers cinc minuts, sense res

No cal importar res per començar.

1. Afegeix una font **Noise Field** o **Grid**. L'instrument ja està en marxa.
2. Posa-hi una tècnica: prova **Time Field** i després **Feedback Zoom**.
3. Desa dos estats com a Pins, converteix-los en Looks i fes transicions entre ells.

A [CREATIVE_GUIDE.md](docs/CREATIVE_GUIDE.md) (en anglès) veuràs què fan les set àrees creatives i quines combinacions
val la pena conèixer.

## Els primers cinc minuts, amb material propi

1. Deixa anar un vídeo a la finestra, i un arxiu d'àudio amb ell.
2. **Mosaic** s'aplica sol. Arrossega **Columns** i **Scale**.
3. Mantén premut **`** o prem **A/B** per comparar amb la font sense tocar.
4. Afegeix una connexió: **+ ADD MAPPING**, tria `Bass → Scale` i prem **Espai**.
5. Prem **DETECT** o **TAP** a la línia de temps per ajustar-te a la graella de pulsacions.
6. Prem **P** per desar Pins. A la biblioteca, **Make Look** assigna un Pin a un buit de reproducció. Després fes servir
   **1**–**9** per tocar els Looks.
7. Canvia a l'espai **PLAY** (⌘⌥3), posa **SYNC** a `BAR` i canvia de Look a la primera pulsació del compàs.
8. Prem **G** per mutar el que sona i mantén **B** per escoltar-ho abans d'aplicar-ho.
9. **Export**: imatge fixa, seqüència PNG, H.264 o ProRes.

Recorregut més llarg: [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) (en anglès).

## Què fa MATERIAL

| Àrea        | Estat                                                                                                                               |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Fonts       | PNG/JPEG/WebP, MP4/MOV (H.264, HEVC), WAV/MP3/AAC/M4A, SVG; i en directe (LIVE): càmera, pantalla, finestra                         |
| Tècniques   | Mosaic, Temporal Mosaic, Echo, Step Print, Slit Scan, Feedback, Motion, Simulation                                                  |
| Shaders     | Paquets de shaders locals: dades + GLSL, sense codi de plugin; els seus paràmetres són controls reals; subconjunt ISF d'una passada |
| Materials   | Quadrat, cercle, línia, punt, rectangle, triangle, SVG propi, imatge                                                                |
| Àudio       | Anàlisi sense connexió: general, RMS, pic, greus, mitjos, aguts, centroide, flux, atacs; detecció de tempo i tap tempo              |
| Graella     | Compassos, pulsacions, subdivisions i marcadors a partir de BPM + desfasament + compàs                                              |
| Imatge      | Luminància, contrast i energia de vores del mateix fotograma, calibrats per a cada font                                             |
| Moviment    | Quantitat, activitat, direcció X/Y i el CENTRE del moviment, a partir de flux òptic, sense model de seguiment                       |
| Modulació   | Qualsevol senyal → qualsevol paràmetre modulable: sumar o fixar, rang d'entrada/sortida, corba, suavitzat, congelar                 |
| Disparadors | Pulsació / compàs / subdivisió / atac / marcador → impulsos, congelar, accions de Look i de transició, tot quantitzable             |
| Pins        | Instantànies desades al projecte; Make Look assigna un dels nou buits d'actuació                                                    |
| Looks       | Nou buits que es criden des del teclat, amb transicions en segons, pulsacions o compassos                                           |
| MIDI        | Web MIDI, MIDI Learn per a paràmetres, macros i accions, recollida suau (pickup / soft takeover)                                    |
| Play        | Espai propi: tira de Looks, macros, pads, accions quantitzades, HUD mínim                                                           |
| Captura     | Grava el que toques com un Take (faders, macros, Looks, transicions, congelar); reprodueix-lo, edita'l, exporta'l                   |
| Mutar       | CURRENT / CANDIDATE: genera, escolta, aplica o desa com a Pin sense tocar la sortida                                                |
| Explorar    | Variacions amb llavor, paràmetres bloquejats, MUTATE al voltant d'una tria                                                          |
| Exportar    | Imatge PNG, seqüència PNG (alfa), H.264 MP4, ProRes 422 HQ, ProRes 4444 (alfa)                                                      |
| Projectes   | JSON `.material`, desat automàtic + recuperació després d'un tancament, reenllaçar mitjans perduts, migració v1 → v7                |
| Directe     | Fonts de càmera / pantalla / finestra, permisos només quan els demanes, historial temporal en temps real, sense captura d'àudio     |
| Sortida     | Destinació de pantalla: pantalla completa al monitor que triïs, rèplica passiva, repartiment en directe                             |

## Teclat

|                                          |                                                        |
| ---------------------------------------- | ------------------------------------------------------ |
| `Espai`                                  | reproduir / pausar                                     |
| `` ` `` (mantenir)                       | veure l'original                                       |
| `⌘N` `⌘O` `⌘S` `⇧⌘S`                     | nou / obrir / desar / desar com                        |
| `⌘I`                                     | importar mitjans                                       |
| `⌘E`                                     | exportar                                               |
| `⌘Z` `⇧⌘Z`                               | desfer / refer                                         |
| `⌘D`                                     | capa de depuració                                      |
| doble clic al visor                      | ajustar                                                |
| `shift` + arrossegar un control lliscant | control fi                                             |
| doble clic en un control lliscant        | tornar al valor per defecte                            |
| `1`–`9`, `⇧1`–`⇧9`                       | aplicar / sobreescriure buits de Look                  |
| `P`, `F`                                 | desar Pin, congelar-ho tot                             |
| `R`, `T`                                 | preparar la gravació, reproduir el Take seleccionat    |
| `Q`, `M`, `Tab`, `Esc`                   | quantització, transició, HUD, cancel·lar (Performance) |
| `Z X C V`                                | pads (Performance)                                     |
| `G`, `⇧G`, `B` (mantenir), `Retorn`      | mutar, mutar un altre cop, escoltar, aplicar           |

Referència completa: [docs/SHORTCUTS.md](docs/SHORTCUTS.md) (en anglès), o prem **?** a la barra de títol.

## Permisos (macOS)

- La **càmera** es demana només quan prems START en una font de càmera, mai en obrir l'app o un projecte. Es concedeix
  a Configuració del Sistema → Privadesa i seguretat → Càmera.
- La **captura de pantalla o de finestra** demana Gravació de pantalla la primera vegada que comences una captura o
  llistes les finestres: Configuració del Sistema → Privadesa i seguretat → Gravació de pantalla i àudio del sistema
  (macOS et demana que t'autentiquis i pot demanar que reiniciïs MATERIAL).
- MATERIAL mai no demana el micròfon ni l'àudio del sistema.

## Límits actuals

- macOS (Apple Silicon) i Windows (64 bits). La versió de Windows és nova: els tests i un arrencament de l'app
  s'executen en una màquina Windows real a CI, però s'ha fet servir poc a mà.
- El rendiment depèn de la GPU, la resolució i les tècniques actives; les mesures publicades fan servir una composició
  1080p en Apple Silicon.
- Els projectes `.material` no inclouen els mitjans. Les rutes es desen relatives al projecte si els arxius són a la
  seva carpeta o a sota, i absolutes si no: desa els mitjans dins la carpeta del projecte perquè viatgin amb ell, o
  reenllaça'ls després de moure'l. Les versions de format desconegudes es rebutgen en lloc d'endevinar-se.
- Una sola pantalla de sortida alhora; les fonts en directe no es poden exportar a seqüència o vídeo; la finestra
  capturada s'ha de tornar a triar a cada sessió.
- La captura en directe depèn dels permisos del sistema. A macOS, la càmera es demana en prémer START; la captura de
  pantalla o finestra pot necessitar aprovació a Configuració del Sistema i reiniciar l'app.
- L'historial temporal arriba a **2,29 s** (56 buits a 1/24 s) a resolució de previsualització.
- El color és sRGB en tot el procés. Encara no hi ha flux Rec.709, lineal ni HDR.
- Els keyframes existeixen al format de projecte però no tenen interfície.
- Un sol BPM global per projecte, sense mapa de tempo: la música que es desvia sortirà de la graella.
- No s'ha provat amb maquinari MIDI físic: tota la validació MIDI va fer servir un dispositiu CoreMIDI virtual.
- Un paquet de shaders no està aïllat. MATERIAL rebutja els accidents obvis i limita el que un paquet pot declarar, però
  un GLSL ben format encara pot saturar la GPU: instal·la paquets de gent de confiança.
- Els shaders propis són només de fragment i d'una passada, amb una textura d'origen.
- Els senyals d'imatge i moviment sobre fonts en directe són de directe: existeixen a la sala i no surten a les
  exportacions, com qualsevol altre senyal en directe.
- El moviment es mesura amb flux òptic sobre una graella d'anàlisi de 320×180, així que veu moviment, no objectes. No hi
  ha seguiment, ni profunditat, ni reconeixement.
- Performance Capture grava la intenció, no la imatge: els teus gestos es reprodueixen mentre Signals, Audio i Patterns
  es tornen a calcular. Els gestos en directe que **no** vas gravar continuen sense sortir a les exportacions.
- Un Take és una sola actuació alhora. Sense punch-in, sense overdub, sense Takes col·locats com a clips en una línia de
  temps, sense ajust a la pulsació: mira el [BACKLOG](docs/BACKLOG.md#v07--performance-capture) (en anglès).
- ProRes depèn del teu build de FFmpeg; l'opció s'amaga si el codificador no hi és.

## Documentació

La documentació és en anglès.

**Comença aquí** — [GETTING_STARTED](docs/GETTING_STARTED.md) ·
[PRODUCT_PRINCIPLES](docs/PRODUCT_PRINCIPLES.md) ·
[SHORTCUTS](docs/SHORTCUTS.md) ·
[RELEASE_NOTES](docs/RELEASE_NOTES.md)

**Sistemes** — [PERFORMANCE_CAPTURE](docs/PERFORMANCE_CAPTURE.md) ·
[AUTOMATION](docs/AUTOMATION.md) · [SHADERS](docs/SHADERS.md) · [SHADER PACKS](docs/SHADER_PACKS.md) · [ISF](docs/ISF.md) · [SIGNALS](docs/SIGNALS.md) ·
[MODULATION](docs/MODULATION.md) ·
[PARAMETER_EVALUATION](docs/PARAMETER_EVALUATION.md) ·
[PERFORMANCE](docs/PERFORMANCE.md) ·
[MIDI](docs/MIDI.md) ·
[TEMPORAL_ENGINE](docs/TEMPORAL_ENGINE.md)

**Per dins** — [ARCHITECTURE](docs/ARCHITECTURE.md) ·
[TECHNIQUE_API](docs/TECHNIQUE_API.md) ·
[MATERIAL_API](docs/MATERIAL_API.md) ·
[EXPORT_PIPELINE](docs/EXPORT_PIPELINE.md) ·
[PROJECT_FORMAT](docs/PROJECT_FORMAT.md) ·
[BACKGROUND_RENDERING](docs/BACKGROUND_RENDERING.md)

**Referència** — [TROUBLESHOOTING](docs/TROUBLESHOOTING.md) ·
[DECISIONS](docs/DECISIONS.md) ·
[ROADMAP](docs/ROADMAP.md)
