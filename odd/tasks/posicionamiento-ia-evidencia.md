# Evidencia auditada por proyecto (2026-12-08)

Auditoría de solo lectura sobre `/home/didier/Projects/*` y `/home/didier/Sandbox/reto-backend`,
autorizada por el usuario. **Regla de uso: solo se puede afirmar lo que aparece aquí.**
Si algo no está en esta lista, no se escribe.

## Reglas de redacción (decididas por el usuario)

- **Sin marca de herramienta**: se describe la práctica, no se nombra el producto con el que se trabaja.
- **Lo que no se delega** (confirmado por el usuario, se puede afirmar literalmente): arquitectura y modelo de datos; contratos de API y permisos; despliegue e infraestructura; revisión final y merge.
- Ciclo que se describe: especificar → delegar con superficies acotadas → verificar → revisar → registrar.

## EternaFlor — evidencia fuerte

- Documentos de tarea en `odd/tasks/` con `## Specs`, `## Tasks`, `## Log`, y secciones propias:
  `Hallazgos de la fase N`, `Pendientes abiertos de la fase N`, `Desviaciones documentales conocidas`.
- `docs/architecture.md` sustituye a 13 archivos anteriores y a los ADR-001…ADR-006; incluye una
  **tabla de decisiones retiradas** que nombra lo abandonado en vez de borrarlo: MySQL en Railway,
  backend en Railway, y el esquema «JWT solo en cookie» que el cliente no cumple.
- Desviaciones medidas: el botón primario declarado en el sistema de diseño daba 2.19:1 de contraste;
  se invirtió el texto a 6.1:1. `--color-lilac` queda prohibido como color de texto (2.7:1).
- Regresión atrapada por la compuerta de producción: `forbidNonWhitelisted` rechazaba `recetas[].nombre`,
  campo que el panel **desplegado** sí enviaba; el commit `1a9019c` quedó **NO-GO** y el documento
  registra la lección: validar contra el código en vivo, no contra el que se prepara.
- Deuda reconocida por escrito: la rama no tenía runner de tests; la revisión independiente no llegó a
  completarse por un límite de la herramienta.
- Historial: 78 commits, 76 con formato convencional; mensajes como
  `docs(odd): record the independent verification of the slice`.
- Tests: 9 archivos `.spec.ts` en el backend (auth, catálogo, pedidos, materias primas, filtros, guard
  de base local). CI: 1 workflow.
- **Corrección obligatoria**: el sitio dice hoy «documentación de PRD más seis ADR». Los ADR existen
  como histórico retirado dentro de `docs/architecture.md`, no como seis documentos vigentes.

## TaskFlow (`task-management-app`) — evidencia media

- `odd/tasks/*.md` con `## Specs`, `## Tasks`, `## Log`, `## Verification`, `## Delivery slice`,
  `## Commit evidence`, `## Merge`.
- Historial: 39 commits, 38 convencionales; mensajes como
  `docs(odd): record the CI-verified outcome and PR delivery`; PR #1 fusionado.
- Tests: 1 archivo (`tests/task-dates.test.ts`). CI: 1 workflow.

## DevBlog (`devblog`) — evidencia delgada

- Sin documentos de tarea, sin tests, sin CI, sin README.
- Historial: 43 commits, 36 convencionales, entregado por PRs (#3 a #6) con un commit de
  «parity verification».
- Se puede afirmar: problema, decisiones de producto y estado entregado. **No** afirmar verificación
  automatizada ni documentos de especificación.

## Order Management Platform (`reto-backend`) — evidencia delgada

- Un solo commit: `feat: first functional version of reto-backend`. Sin tests, sin CI.
- Sí existe: `PRD.md`, `odd/tasks/reorder-order.md` y `odd/tasks/archify-diagrams.md` (este con log
  de decisiones; L2 registra que el usuario descartó trabajar sobre `feat/reorder-order`).
- Arquitectura descrita: `api-gateway`, `order-service`, `inventory-service` (Spring Cloud Gateway,
  Keycloak). Se puede afirmar la arquitectura y el PRD; **no** una verificación automatizada.

## Este portafolio — evidencia fuerte, caso nuevo

- `odd/tasks/home-terminal.md`: S1–S9, cada regla con la cita literal del usuario, y log L1–L9.
- `odd/tasks/posicionamiento-ia.md`: este cambio (S1–S6) y su trazabilidad.
- Verificación ejecutada y reproducible: `eslint` 0 errores, `next build` exit 0; mediciones en el DOM
  real (contraste 4.83:1 en etiquetas mono de 10 px, 18.1:1 en el bloque terminal; geometría del
  diagrama 340×340 con radios 95 y 136, ocho nodos sin solapes).
- Decisiones rechazadas, todas verificables en el log: no copiar el stack ajeno de las capturas
  (Supabase, Vite, Figma, Deno); no introducir violeta ni lima sin tokens; mantener los tres temas;
  sustituir el radar por el diagrama circular; retirar la leyenda «uso diario» y los números de versión.

## Fuera de alcance

`joyas-dido` no está en el catálogo actual del sitio; no se usa como caso salvo petición explícita.
