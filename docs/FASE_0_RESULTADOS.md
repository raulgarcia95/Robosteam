# Fase 0 — Resultados del inventario inicial

Fecha del análisis: 21 de noviembre de 2026.

## Resultado cuantitativo

| Indicador | Resultado |
|---|---:|
| Archivos físicos | 166 |
| Recursos únicos por SHA-256 | 130 |
| Copias exactas | 36 |
| Grupos de duplicados exactos | 36 |
| Posibles versiones ambiguas | 0 |
| Tamaño total | 1.224.060.545 bytes |
| Espacio duplicado recuperable | 168.920.501 bytes |

La duplicación procede del bloque Bee-Bot: existen 72 archivos físicos, pero
solo 36 contenidos únicos. No se ha eliminado ni movido ningún original.

## Distribución por material

| Material | Archivos | Recursos únicos |
|---|---:|---:|
| Bee-Bot / Blue-Bot | 72 | 36 |
| RoboReptes | 69 | 69 |
| Dron | 14 | 14 |
| micro:bit | 6 | 6 |
| Makey Makey | 5 | 5 |

## Decisiones aplicadas

- Cada contenido único recibe un identificador estable `res-` derivado de su SHA-256.
- Los originales se identifican por rutas relativas; no se publica ninguna ruta del PC.
- Se propone un nombre web sin espacios, acentos ni caracteres incompatibles.
- Los valores negativos de las tarjetas de Marte conservan su significado con el prefijo `menys-`.
- Las copias exactas comparten identificador y se conservan como ubicaciones del mismo recurso.
- La futura web utilizará el recurso canónico; no replicará los duplicados.
- No se ha asumido que todos los anexos compartan la licencia del proyecto principal.

## Autoría y licencias

El autor ha confirmado que todos los materiales originales del proyecto son
íntegramente suyos y se publicarán bajo CC BY-NC-SA 4.0. Se mantienen fuera de
esta declaración los elementos externos identificables incluidos como apoyo.

La clasificación ha detectado:

- 12 archivos físicos claramente externos, incluyendo materiales ScratchJr,
  Eduteka, la APK de DroneBlocks y accesos de YouTube.
- 154 archivos físicos de creación propia confirmada.
- 12 archivos físicos externos que se conservarán como referencia o enlace.

Los recursos externos deberán marcarse antes de su publicación como:

1. externo redistribuible con atribución;
2. solo enlazable a la fuente oficial;
3. bloqueado para publicación.

## Recursos que requieren tratamiento técnico

- `so ambiental submarí.m4a`: 582.637.561 bytes; debe comprimirse o sustituirse.
- `carta i imatges joc.pdf`: 107.966.302 bytes; necesita optimización para web.
- `droneblocks-4-1-1.apk`: no se publicará sin verificar versión, procedencia y seguridad.
- Los cinco accesos de YouTube deben comprobarse y sustituirse por fuentes estables cuando sea posible.
- Los PDF de mayor tamaño necesitarán versión web y original descargable separados.

## Archivos generados

- `content/inventory/inventory.json`: manifiesto de los 130 recursos únicos.
- `content/inventory/inventory-files.csv`: auditoría de los 166 archivos físicos.
- `content/inventory/DUPLICADOS.md`: rutas canónicas y copias exactas.
- `content/inventory/REVISION_LICENCIAS.md`: primera clasificación de autoría.
- `content/schemas/*.schema.json`: contratos para actividades, recursos y currículo.
- `scripts/build_inventory.ps1`: regeneración reproducible del inventario.

## Estado de la fase

La parte automática, la declaración de autoría y la estructura de Google Drive
quedan completadas. Permanece pendiente copiar los originales a Drive y decidir
qué recursos externos se enlazarán o sustituirán.

