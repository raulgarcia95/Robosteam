# Arquitectura y almacenamiento

## Distribución recomendada

| Sistema | Contenido | Motivo |
|---|---|---|
| GitHub | Código, configuración, textos estructurados y documentación | Historial, colaboración y despliegue |
| Google Drive | PDF, DOCX, PSD, audios, vídeos y originales editables | Archivo maestro y copia de trabajo |
| Almacenamiento web de objetos | PDF optimizados, imágenes, audio, vídeo y ZIP descargables | Entrega rápida sin engordar Git |
| Hosting web | Aplicación compilada | Publicación, dominio y HTTPS |

## Propuesta técnica

- **Frontend:** Astro con componentes interactivos puntuales.
- **Contenido inicial:** Markdown/JSON validado dentro del repositorio.
- **Buscador:** índice generado durante la compilación.
- **Multidioma:** rutas `/ca/` y `/es/` con contenido compartido.
- **Media:** Cloudflare R2 o almacenamiento equivalente con CDN.
- **Publicación:** Cloudflare Pages conectado a GitHub.
- **Administración:** panel privado en la fase 4, manteniendo el contenido
  desacoplado del diseño.
- **Analítica:** sin cookies en la primera versión o con una solución respetuosa
  con la privacidad.

## Por qué no almacenar todo en GitHub

El fondo actual ocupa aproximadamente 1,14 GB e incluye un audio de más de
550 MB, PDF grandes, una APK y un PSD. Los binarios hacen crecer el historial
con cada cambio y vuelven lentas las clonaciones. Git contendrá referencias y
metadatos, no los originales pesados.

## Estructura prevista del repositorio

```text
robosteam-lab/
├── app/                    aplicación web
├── content/
│   ├── activitats/        una ficha estructurada por actividad
│   ├── itineraris/        progresión por cursos y trimestres
│   ├── materials/         metadatos de recursos
│   ├── normativa/         currículo versionado
│   └── rubriques/         evaluación
├── public/                 iconos y recursos ligeros
├── scripts/                inventario, validación y optimización
├── docs/                   decisiones y documentación
└── tests/                  comprobaciones funcionales
```

## Estructura prevista de Google Drive

```text
ROBOSTEAM LAB — ORIGINALS/
├── 00_PROJECTE_ORIGINAL/
├── 01_BEEBOT_BLUEBOT/
├── 02_SCRATCH_SCRATCHJR_CODEORG/
├── 03_MAKEY_MAKEY_ROBOTIS/
├── 04_LEGO/
├── 05_ROBOREPTES/
├── 06_DRONS_RV_NARRATIVA/
├── 07_MICROBIT/
├── 08_TINKERCAD_IMPRESSIO_3D/
├── 09_AVALUACIO/
├── 10_NORMATIVA/
└── 99_ARXIU_I_DESCARTATS/
```

Google Drive será la fuente de originales, pero no se usará como servidor
público principal: su previsualización y descarga pública no están diseñadas
para una web con muchas visitas.

## Presupuesto de almacenamiento

- Originales actuales: 1,14 GB.
- Copia ordenada en Drive: alrededor de 1,14 GB, sin duplicados algo menos.
- Recursos web optimizados estimados: 250–500 MB.
- Código y contenido textual: normalmente menos de 100 MB.
- Margen recomendado para versiones y nuevos materiales: 5 GB iniciales.

## Copias y seguridad

1. Originales intactos en Drive.
2. Código y textos versionados en GitHub.
3. Recursos publicados en almacenamiento web.
4. Manifiesto de archivos con identificador, licencia, checksum y versión.
5. Nunca modificar directamente el único original disponible.

