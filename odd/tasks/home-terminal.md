# Home terminal del portafolio

Dirección de diseño aprobada en `design/home-terminal/` (3 artboards) y llevada a `src/app`.
Riesgo declarado: la navbar, `globals.css` y la tipografía mono son compartidas por `/projects`, `/blog` y `/contact`.

## Specs

- **S1** — «me gusta, implementalo»: implementar la home según `design/home-terminal/01-terminal.html` (desktop) y `02-movil.html` (390 px), no según el diseño anterior.
- **S2** — «Mantener los tres temas»: la home debe verse correcta en claro, oscuro y Tokyo Night. Usar solo tokens existentes de `design/system.md`; ningún color literal ni token nuevo.
- **S3** — «Copy y datos»: contenido real de `src/data/profile.ts` y `src/data/projects.ts`. Nada de «Alex Rivera», «React Enthusiast» ni «Madrid». Nombre mostrado: «Didier Huerta»; ubicación Lima, Perú · UTC-5; email didier.huerta.dev@gmail.com.
- **S4** — «Imágenes reales»: los proyectos con captura (`public/projects/<slug>`) la muestran con `next/image` mediante `CaptureFrame`; Order Management Platform no tiene captura y conserva el espacio reservado honesto de `CaptureFrame`. La foto de perfil no existe: marco reservado con nota mono, nunca una foto inventada.
- **S5** — «Estados»: menú móvil (Sheet de la Navbar), error de validación y confirmación del formulario de contacto (`ContactForm` existente, sin duplicar la validación), y hover/foco visibles según `03-estados.html`.
- **S6** — Contrastes ya corregidos en los artboards: texto pequeño sobre `--muted` usa `foreground`; los errores no usan `--destructive` como color de texto.
- **S7** — «me gusta mas este diseño del formulario de contacto»: la sección `#contacto` sigue esa referencia — eyebrow `// contacto`, titular «Hablemos de tu proyecto», subtítulo «¿Tienes una idea, una oferta o simplemente quieres saludar? Envíame un mensaje y te responderé lo antes posible.», tarjeta de información con icono por fila (email, ubicación) y bloque terminal, y formulario en tarjeta con Nombre/Email en dos columnas, textarea amplio y botón «Enviar mensaje» con icono. Sin datos inventados (S3) y solo tokens (S2).
- **S8** — «en la seccion de mi stack la primera card que es un grafico, no me gusta, prefiero este diseLo que es una circunferencia»: esa primera tarjeta se reemplaza por un diagrama circular de anillos concéntricos con las tecnologías alrededor y un centro con `</>`; se retiran el radar y sus ejes/cuadrantes. Siguen vigentes S2 (solo tokens), S3 (tecnologías reales de `stack`) y el criterio del subtítulo: nada de porcentajes que simulen medición.
- **S9** — «quita lo de uso diario, quita el numero de version(ejemplo: react 19 -> solo react)»: la tarjeta del diagrama no lleva leyenda «uso diario»; las tres tarjetas de grupo muestran solo el nombre de cada tecnología, sin las notas diario/producción/proyectos/despliegue; y los nombres van sin número de versión (React 19 → React, Next.js 16 → Next.js, Tailwind CSS v4 → Tailwind CSS, Java 17 · Spring Boot → Java · Spring Boot), igual en la marquesina (Java 17 → Java). Los tags de tecnologías de `/projects` quedan fuera de este cambio.

## Tasks

- **T1** · S1–S9 · inline · implementar la home en `src/app/page.tsx` (hero con tarjeta de código, stats, marquesina, sobre mí, proyectos, stack con diagrama circular, contacto) y `ContactForm` en la dirección terminal — pendiente de commit
- **T2** · S1, S5 · inline · navbar con marca `>_ didier.dev`, 6 enlaces (conserva Blog), píldora de disponibilidad y CTA «Hablemos» — pendiente de commit
- **T3** · S2 · inline · tokens: `--font-mono` cargado con JetBrains Mono, utilidad `bg-grid-pattern` y animación `marquee` con `motion-reduce` — pendiente de commit
- **T4** · S2, S3, S4, S5 · verificar · `next build`, `eslint` y comprobación en navegador de `/`, `/projects`, `/blog`, `/contact` en los tres temas

- **T5** · S5 · inline · quitar Blog de la navbar y eliminar la ruta `/contact` (el formulario vive en la home, `#contacto`); se conserva `src/app/contact/actions.ts` — pendiente de commit

## Log

- L1 (usuario, verbatim sobre el diseño): «tengo un nuevo diseño para mi portafoliio, me parece mejor que el actual, pero aun faltan algunos detalles y cambiar datos».
- L2 (usuario, decisiones): «Artboards nuevos primero» · «Versión móvil, Imágenes reales, Estados, Copy y datos» · «Mantener los tres temas».
- L3 (usuario): «me gusta, implementalo».
- L4 (evidencia): `design/stitch/home/index.html` es un export anterior y no corresponde a la captura revisada; la dirección queda en `design/home-terminal/`.
- L5 (evidencia): medición de contraste sobre los tokens reales — `muted-foreground` sobre `muted` = 4.40:1 en claro; `destructive` como texto = 3.76:1 en claro y 1.99:1 en oscuro (token de superficie). Ambos corregidos en artboards y heredados a la implementación.
- L6 (usuario): «oculta blog y eliminemos la ruta /contacto, porque ya hay un formulario en el home». Interpretación: Blog sale de la navegación pero la ruta `/blog` y sus artículos siguen vivos; `/contact` se elimina como página y el enlace de Contacto y «Hablemos» apuntan a `/#contacto` en la home.
- L7 (usuario, con captura): «me gusta mas este diseño del formulario de contacto». Interpretación: la sección `#contacto` pasa a seguir esa referencia (S7); `ContactForm` deja el estilo shadcn antiguo (`Card`, `max-w-md`, `text-destructive` en el error, que incumplía S6) y conserva react-hook-form + zod + `sendContactEmail` (S5), el mensaje de éxito de `03-estados.html` y datos reales de `profile` (S3: nada de `hola@alex.dev` ni Madrid). Los acentos violeta/lima de la captura no entran: exigirían tokens nuevos (decisión de sistema pendiente).
- L8 (usuario, con captura): «en la seccion de mi stack la primera card que es un grafico, no me gusta, prefiero este diseLo que es una circunferencia». Interpretación: fuera el radar SVG de cuadrantes; entra un diagrama circular (S8). Los nombres del diagrama van cortos y salen de `stackOrbit` en `src/data/profile.ts`. La captura trae un stack ajeno (Supabase, Vite, Figma, Deno), que no se copia por S3.
- L9 (usuario): «quita lo de uso diario, quita el numero de version(ejemplo: react 19 -> solo react)». Interpretación (S9): sin leyenda en el diagrama y sin notas por tecnología (`stack` pasa de `{name, note}` a `string[]`); nombres sin versión. Leyenda y notas se retiran de la vista, no se ocultan con CSS. El subtítulo pierde «y dónde lo uso» porque las notas ya no existen.

## Commits

El rediseño terminó en la rama `feat/rediseno-terminal`, repartido en unidades: artboards (`74727d1`),
specs (`f28a167`), temas (`fff2a26`), home con contacto y retiro de `/contact` (`42a1d8b`), página de
método (`8a52461`) y casos con evidencia (`773caa4`). T1, T2, T3 y T5 quedan en `42a1d8b`; T4 se
verificó antes de commitear (`tsc`, `eslint`, `next build`, contraste en los tres temas).

- L7 (defecto propio, corregido a petición): el panel de éxito decía «Respondo a didier.huerta.dev@gmail.com en menos de 24 horas», que se lee como si el autor respondiera a su propia dirección. Ahora dice «Te respondo en menos de 24 horas»; el correo ya está en la tarjeta de información con su enlace `mailto`, así que no se pierde información y se retira el import de `profile` en `ContactForm`.

- L8 (endurecimiento para despliegue, a petición): cuerpo del correo con codificación de salida y alternativa en texto plano; remitente y variables en `contact.config.json`, leído por la app y por `scripts/check-contact-config.mjs` para no duplicar la lista; guardia en ejecución (error explícito en log, mensaje honesto al visitante) y aviso durante el despliegue sin bloquearlo; `engines` fijado en Node ≥20.9; tarjeta de compartir en `public/og.png`, generada desde `public/og.svg` (las etiquetas OG esperan la URL definitiva).
