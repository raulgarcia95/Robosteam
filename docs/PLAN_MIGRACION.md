# Plan de migración de materiales

## Inventario inicial

- 166 archivos.
- 1,14 GB.
- 76 PDF.
- 38 JPG.
- 35 PNG.
- 6 DOCX.
- 5 accesos URL.
- 1 APK, 1 M4A, 1 MP4, 1 PSD y 1 WEBP.

## Trabajo necesario

1. Calcular duplicados exactos y versiones próximas.
2. Renombrar con una convención estable y sin caracteres dañados.
3. Extraer textos y miniaturas de PDF y DOCX.
4. Comprimir imágenes y documentos para web.
5. Transcodificar el audio submarino a un formato y peso razonables.
6. Revisar enlaces externos y sustituir los rotos.
7. Verificar la APK antes de ofrecerla; preferir enlace oficial actualizado.
8. Separar material propio, material adaptado y material de terceros.
9. Revisar licencias y permisos de redistribución.
10. Asociar cada archivo con actividades, cursos y competencias.

## Convención de nombres

```text
{etapa}-{curs}-{trimestre}-{material}-{activitat}-{tipus}-{versio}.{ext}
```

Ejemplo:

```text
primaria-01-t1-beebot-numeracio-tauler-v1.pdf
```

El nombre visible podrá conservar acentos y formato editorial. El nombre de
archivo técnico será corto, estable y compatible con web.

## Primera muestra de migración

Se migrarán primero estas tres propuestas para probar todo el circuito:

1. Bee-Bot: numeración o sumas.
2. Makey Makey: piano interactivo.
3. micro:bit: detector de sonido.

Después se migrará un RoboRepte completo, preferentemente Aventura submarina,
para validar audio, tableros, modo aula y soluciones docentes.

