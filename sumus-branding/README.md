# Sumus — identidad gráfica

Los archivos de la marca Sumus, sin nada propio de Sumus Wallet. Salen del repositorio de la
Wallet (`branding/` y `static/marca/`) y se juntaron aquí el 6 de diciembre de 2026.

| Carpeta | Qué guarda |
|---|---|
| `logos/svg/` | Logotipo, isotipo y emblema en vector |
| `logos/png/` | Los originales en mapa de bits, incluidas las piezas con el lema, que no están en vector |
| `icons/` | La S en hueso sobre carbón: favicon (ICO y SVG), ícono de Apple (180 px) y PNG de 192 y 512 px |
| `colors/` | La paleta para CSS, JSON, Adobe (`.ase`), GIMP o Inkscape (`.gpl`), y una lámina en SVG |
| `typography/` | Oswald, Roboto y Roboto Mono para instalar, con sus licencias |
| `references/` | La hoja oficial de paleta y tipografía, el emblema espejado, la story «Spoiler alert» y el banner de cromo verde |
| `references/third-party/` | La story de lanzamiento, con la firma de la agencia (ver abajo) |

## Logos

| Pieza | Vector | Original |
|---|---|---|
| Logotipo «SUMUS» derretido | `sumus-logotype-*.svg` | `sumus-logotype-light.png` (876 × 168, hueso) |
| Isotipo: la S de dos bloques | `sumus-isotype-*.svg` | `sumus-isotype-s-charcoal.png` (292 × 445, carbón) |
| Emblema espejado con chevrones | `sumus-emblem-*.svg` | Recortado de `references/sumus-emblem-mirrored-dark.png` |
| Logotipo con el lema | — | `sumus-logotype-with-tagline-charcoal.png` (666 × 136) |
| Isotipo con el lema | — | `sumus-isotype-with-tagline-charcoal.png` (983 × 804) |
| Avatar de redes | — | `sumus-isotype-avatar-dark.png` (657 × 657) |

Cada vector viene en tres versiones:

- **`-charcoal` y `-bone`:** con el color ya puesto, para diseño e impresión. El hueso es para fondos
  oscuros: sobre blanco casi no se ve.
- **Sin sufijo:** sin color fijo (`currentColor`). En una página web toma el color del texto que lo
  rodea; en un editor de diseño puede abrirse en negro.

`sumus-isotype-on-charcoal.svg` es la S sobre su cuadro carbón de esquinas redondeadas, la misma
composición de los íconos. `logos/png/sumus-logotype-charcoal.png` es el logotipo en carbón a 480 px
de ancho, el que va en los correos.

### Los vectores no son los de la agencia

Se vectorizaron con potrace a partir de los PNG: no son los archivos originales de la agencia. Sirven
para pantalla e impresión de tamaño normal; en formatos grandes (lona, rótulo, fachada) se pueden
notar los bordes del trazado. El emblema es el más tosco, porque salió de un recorte de 400 × 130 px.
Si se consiguen los vectores de la agencia, reemplazan a estos.

## Colores

La hoja oficial (`references/sumus-palette-and-typography.png`) trae cuatro:

| Color | HEX | RGB |
|---|---|---|
| Hueso | `#EAEAEA` | 234, 234, 234 |
| Carbón | `#313130` | 49, 49, 48 |
| Arena | `#EFDAC6` | 239, 218, 198 |
| Azul real | `#0C3191` | 12, 49, 145 |

- **Verde cromo `#609964`:** no está en la hoja. Es el tono de la cinta de cromo del banner, y en
  los archivos de `colors/` va marcado como «no oficial».
- **La hoja solo da HEX,** sin CMYK ni Pantone. Para imprimir, hay que pedírselos a la agencia o
  sacar una prueba de color.

## Tipografía

Según la hoja oficial:

| Uso | Familia | Archivo |
|---|---|---|
| Títulos | Oswald | `Oswald-wght.ttf` |
| Subtítulos | Roboto | `Roboto-wdth-wght.ttf` |
| Productos | Roboto Mono | `RobotoMono-wght.ttf` |

Son fuentes variables: cada archivo trae todos los pesos (el de Roboto, también los anchos). Se
instalan con doble clic.

Las tres tienen licencia SIL Open Font License 1.1 (en `typography/licenses/`): se pueden usar,
también en piezas comerciales, y compartir junto con su licencia. Lo único que no se puede es
venderlas solas.

## Antes de compartir esta carpeta

`references/third-party/sumus-story-uncanny-lanzamiento.png` lleva la firma de Uncanny Brand Studio,
la agencia que diseñó la marca, y por eso no se guarda en el repositorio. Conviene revisar si se
puede compartir antes de mandar la carpeta a alguien.

## Qué no está, a propósito

Lo que es de Sumus Wallet y no de la marca:

- la imagen para redes sociales (`og.png`), que dice «WALLET»;
- la textura de cromo y el borde derretido de la página de inicio;
- los colores que agregó la app: el fondo papel, los verdes del disponible, los colores de estado y
  la escala de grises cálidos;
- las fuentes web, recortadas a los pesos que usa la app.
