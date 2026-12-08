# Diseño de Stitch (Google) — punto de entrada

Deja aquí el material del rediseño hecho en Stitch. Yo lo leo desde el repo, sin
capturas de pantalla ni enlaces con sesión.

## Qué archivos sirven, por orden de utilidad

1. **Export HTML/CSS de Stitch** (lo mejor). Stitch permite descargar el diseño como
   HTML autocontenido o enviarlo a Figma. Crea una carpeta por pantalla:

   ```
   design/stitch/<pantalla>/index.html      # el export tal cual
   design/stitch/<pantalla>/screen.png      # captura de referencia (opcional)
   ```

2. **Capturas PNG o JPG**. Una por pantalla y estado, con nombre que diga qué es:

   ```
   design/stitch/home-desktop.png
   design/stitch/home-mobile.png
   design/stitch/proyectos-detalle.png
   ```

3. **Código pegado en el chat** si es pequeño: puedo escribirlo yo en esta carpeta.

## Lo que conviene incluir

- **Desktop y móvil** de cada pantalla: los exports de Stitch suelen venir solo en
  escritorio y luego hay que inventar el responsive.
- Los **estados** que existan: hover, modal abierto, formulario con error.
- Si Stitch define **paleta y tipografías propias**, déjalas en el export; las voy a
  mapear a los tokens del proyecto (`design/system.md`) o propondré reemplazarlos, y esa
  decisión te la consulto antes de tocar `globals.css`.

## Qué hago con el material

1. Leo el export y comparo con la implementación actual (`src/app/**`).
2. Te digo qué es implementable con los componentes existentes, qué necesita componentes
   nuevos y qué choca con las decisiones ya tomadas (temas, tokens, accesibilidad).
3. Implemento por pantalla, con el dev server corriendo y verificación en navegador.

## Notas

- Los enlaces a Figma no me sirven si requieren sesión: mejor el export o PNGs.
- Si el export usa fuentes o imágenes externas por CDN, dímelo: en el repo no se
  referencian URLs remotas para el diseño, y en producción usaré las fuentes del proyecto.
