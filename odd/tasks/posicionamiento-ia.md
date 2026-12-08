# Posicionamiento en IA del portafolio

Enfoque del contenido del sitio en la práctica de dirigir agentes de código, con evidencia
auditable por proyecto. Riesgo declarado: el hero, «sobre mí», los cuatro casos y el nuevo caso
del propio sitio cambian a la vez; una afirmación sin artefacto detrás es daño reputacional, no
un detalle de copy.

## Specs

- **S1** — «enfocar el contenido a eso, sin que me haga parecer un vibecoder que solo da enter a todo lo que le entrega la ia»: el sitio presenta **criterio al delegar** (qué se delega, qué se rechaza, cómo se verifica), nunca la cantidad de código generado por IA ni la herramienta como credencial.
- **S2** — «todos mi proyectos los hice usando gentle-shell»: los cuatro casos existentes pueden presentar su proceso, pero **solo con evidencia presente en su repositorio** (documentos de tareas, ADR, tests, CI, commits). Donde el rastro sea delgado, el caso cuenta su problema y su medida y **no afirma un proceso** que no puede sostener.
- **S3** — «Enfoque en todo el sitio, casos completos»: hero, «sobre mí», una página de método y los cuatro casos reescritos, más el caso del propio portafolio.
- **S4** — el método se explica **una sola vez**, en su propia página: especificar → delegar con superficies acotadas → verificar → revisar → registrar, con la lista «lo que no delego». Los casos enlazan a él y no lo repiten.
- **S5** — ninguna cifra, herramienta o capacidad sin artefacto que la sostenga. Nombres de herramientas exactos, sin inventar métricas de productividad. No se insinúa desarrollo de productos con LLM si no existe.
- **S6** — se mantienen las reglas vigentes del rediseño: solo tokens de `design/system.md` con los tres temas (S2 del doc `home-terminal`), datos reales de `profile`/`projects` (S3) y contraste AA en texto pequeño.

## Tasks

- **T1** · S2 · explorador · auditar evidencia por repositorio (`eterna-flor`, `task-management-app`, `devblog`, `joyas-dido`, `extracto`/`reto-backend`) y mapear slug → ruta local → evidencia fuerte → hueco
- **T2** · S3, S4, S5 · inline · página de método (`/metodo`) con el ciclo, «lo que no delego» y las decisiones rechazadas
- **T3** · S1, S3, S5 · delegado · hero y «sobre mí» reposicionados sobre dirigir agentes
- **T4** · S1, S2, S5 · delegado · cuatro casos reescritos con su evidencia real y caso nuevo del portafolio
- **T5** · S1–S6 · verificar · `next build`, `eslint`, contraste y **revisión afirmación por afirmación contra el artefacto**; revisión nativa del candidato

## Log

- L1 (usuario, verbatim): «ahora, me gusta como va quedando, pero siento que el contenido es un tanto generico, como que no tiene lo que pide altualmente la industria, que es el saber utilizar la inteligencia artifial, que es algo que si hacemos tu y yo, me gustaria enfocar el contenido a eso, sin que me haga parecer un vibecoder que solo da enter a todo lo que le entrega la ia, porque no es como trabajamos, que te parece?»
- L2 (usuario, verbatim): «pero todos mi proyectos los hice usando gentle-shell». Corrige la premisa de que la evidencia vivía solo en este repositorio; habilita auditar los otros cuatro.
- L3 (usuario, decisiones): «Enfoque en todo el sitio, casos completos» · «Sí, audita los cuatro proyectos».
- L4 (evidencia, auditoría preliminar): `eterna-flor` 78 commits (76 convencionales), 5 documentos de tarea, 13 documentos, 9 archivos de test, 1 workflow de CI; `task-management-app` 39/38, 3 documentos, 1 test, 1 CI; `devblog` 43/36, 0 documentos de tarea, 0 tests, 0 CI, sin README; `joyas-dido` 78/70, 6 documentos, 0 tests, 1 CI (fuera del catálogo actual); `extracto` sin historial git. El rastro es desigual: ningún caso puede presentar el mismo proceso.
- L5 (decisión de diseño): el método se explica una vez y cada caso demuestra un aspecto distinto con su evidencia; cinco páginas repitiendo el mismo ciclo se vuelven monotonía y pierden credibilidad.

## Commits de esta feature

Rama `feat/rediseno-terminal`, desde `main` (`a0e6b88`). El rediseño completo quedó en seis
unidades revisables; esta feature vive en las cuatro primeras y en la última.

- `74727d1` `docs(design)` — artboards de la dirección terminal y sistema de diseño.
- `f28a167` `docs(odd)` — specs de ambas features y el pack de evidencia auditado.
- `fff2a26` `feat(theme)` — JetBrains Mono y los tres temas.
- `42a1d8b` `feat(home)` — home terminal con el eje de dirigir agentes (T3), formulario de contacto y retiro de `/contact` (T1, T2, T3, T5 de `home-terminal`).
- `8a52461` `feat(metodo)` — página de método (T2).
- `773caa4` `feat(projects)` — cinco casos con evidencia auditada (T4).

T4 de esta feature en adelante es verificación: `tsc`, `eslint`, `next build` y medición de contraste
en los tres temas, ejecutada antes de commitear.
