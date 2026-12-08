export interface ProjectPlane {
  title: string;
  body: string;
}

/** Artefacto presente en el repositorio que sostiene una afirmación del caso. */
export interface ProjectEvidence {
  /** Etiqueta corta del artefacto (p. ej. «Documentos de tarea»). */
  label: string;
  /** Qué muestra el artefacto; solo lo afirmable con la evidencia auditada. */
  body: string;
}

export interface ProjectCaptures {
  /** Qué debe mostrar la captura principal (16:10). */
  primary: string;
  /** Qué deben mostrar las dos capturas de detalle (4:3). */
  secondary: string[];
  /** Ruta pública del archivo de la captura principal, cuando exista. */
  primarySrc?: string;
  /** Rutas públicas de las capturas de detalle, en el mismo orden que `secondary`. */
  secondarySrc?: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  outcome?: string;
  /** Cómo se dirigió el trabajo; enlaza al método, no lo repite. Solo cuando el repositorio sostiene el proceso. */
  process?: string;
  /** Artefactos que sostienen las afirmaciones del caso. Solo cuando existen en el repositorio. */
  evidence?: ProjectEvidence[];
  /** Límite declarado del rastro de evidencia del caso. */
  evidenceNote?: string;
  tech: string[];
  planes?: ProjectPlane[];
  captures?: ProjectCaptures;
  link?: string;
  repo?: string;
  image?: string;
  year: string;
  role: string;
}

export const projects: Project[] = [
  {
    slug: 'eterna-flor',
    title: 'EternaFlor',
    description:
      'Del registro suelto de un negocio de ramos florales a un sistema único: inventario, costeo por receta, pedidos, reportes y catálogo público.',
    problem:
      'Un negocio de ramos florales llevaba inventario, materias primas, recetas y pedidos en registros separados, sin costeo por receta ni catálogo público. La primera decisión fue de arquitectura, y se dejó escrita para poder retirarla con rastro: se descartó MySQL en Railway, se descartó el backend en Railway y se retiró un esquema de sesión «JWT solo en cookie» que el cliente desplegado no cumplía; las tres quedaron nombradas en una tabla de decisiones retiradas, no borradas.',
    solution:
      'API en NestJS con Prisma sobre PostgreSQL, migraciones versionadas, JWT en cookie httpOnly y Cloudinary para imágenes; frontend en Next.js con React y Tailwind CSS. Los módulos de negocio son catálogo, inventario, materias primas, recetas, pedidos y reportes.',
    process:
      'Cada fase se abrió con un documento de tarea (especificación, tareas, log) y se cerró registrando hallazgos, pendientes abiertos y desviaciones documentales conocidas. Las decisiones vigentes y las retiradas viven en un único documento de arquitectura.',
    evidence: [
      {
        label: 'Documentos de tarea',
        body: 'Cinco documentos en el repositorio, cada uno con especificaciones, tareas y log, más secciones de hallazgos, pendientes abiertos y desviaciones documentales conocidas.',
      },
      {
        label: 'Decisiones retiradas',
        body: 'El documento de arquitectura sustituye a 13 archivos y a los ADR-001…006, que quedan como histórico retirado; la tabla nombra lo abandonado en lugar de borrarlo.',
      },
      {
        label: 'Compuerta de producción',
        body: 'El validador de entrada rechazaba un campo que el panel desplegado sí enviaba; el commit 1a9019c quedó NO-GO y la lección quedó escrita: validar contra el código en vivo, no contra el que se prepara.',
      },
      {
        label: 'Desviaciones medidas',
        body: 'El botón primario declarado en el sistema de diseño daba 2.19:1 de contraste y se invirtió a 6.1:1; un color del sistema quedó prohibido como color de texto (2.7:1).',
      },
    ],
    outcome:
      'En producción, con la API en Render y el frontend en Vercel. Nueve archivos de pruebas de servicios (autenticación, catálogo, pedidos, materias primas, filtros y guard de base local), un workflow de CI y 78 commits con 76 en formato convencional, con mensajes que registran la verificación de cada entrega.',
    evidenceNote:
      'Deuda declarada por escrito: esa rama no tenía runner de pruebas y la revisión independiente no llegó a completarse por un límite de la herramienta.',
    tech: ['NestJS', 'Prisma', 'PostgreSQL', 'Cloudinary', 'JWT', 'Next.js', 'React', 'Tailwind CSS'],
    planes: [
      { title: 'API', body: 'NestJS con Prisma sobre PostgreSQL y migraciones versionadas.' },
      { title: 'Módulos', body: 'Catálogo, inventario, materias primas, recetas, pedidos y reportes.' },
      { title: 'Seguridad', body: 'JWT en cookie httpOnly, secreto obligatorio al arrancar y throttling en autenticación.' },
      { title: 'Operación', body: 'API en Render, frontend en Vercel, endpoint /health para keep-alive.' },
    ],
    captures: {
      primary: 'Catálogo público de ramos con sus filtros',
      secondary: ['Inventario y materias primas', 'Pedidos en el panel de administración'],
      primarySrc: '/projects/eterna-flor/01-principal.webp',
      secondarySrc: ['/projects/eterna-flor/02-detalle.webp', '/projects/eterna-flor/03-detalle.webp'],
    },
    year: '2026',
    role: 'Full Stack Developer',
  },
  {
    slug: 'order-management-platform',
    title: 'Order Management Platform',
    description:
      'Gestión de pedidos repartida en servicios detrás de un gateway, con un proveedor de identidad real y un PRD que la especifica.',
    problem:
      'Una plataforma de pedidos necesitaba separar responsabilidades entre servicios y autenticar contra un proveedor de identidad real, no contra un usuario de prueba en memoria. La decisión concreta fue la forma: un gateway como punto de entrada único, dos servicios de negocio (pedidos e inventario) y la especificación escrita en un PRD antes de construir. También quedó registrada una decisión rechazada: continuar sobre una rama de reordenamiento ya iniciada, que se descartó.',
    solution:
      'Arquitectura de tres piezas: api-gateway con Spring Cloud Gateway, order-service e inventory-service, con la autenticación contra Keycloak como proveedor de identidad.',
    outcome:
      'Entregado como primera versión funcional, en un solo commit. Se puede afirmar la arquitectura y su especificación; este caso no afirma verificación automatizada porque su repositorio no la tiene.',
    evidenceNote:
      'Límite declarado: sin pruebas ni CI en el repositorio. El caso se sostiene en el PRD, en dos documentos de tarea (uno con log de decisiones, incluida la rama descartada) y en la arquitectura descrita; no afirma un proceso verificado.',
    tech: ['Java', 'Spring Boot', 'Spring Cloud Gateway', 'Keycloak'],
    planes: [
      { title: 'Gateway', body: 'api-gateway con Spring Cloud Gateway como punto de entrada único.' },
      { title: 'Servicios', body: 'order-service e inventory-service como servicios de negocio separados.' },
      { title: 'Seguridad', body: 'Autenticación contra Keycloak como proveedor de identidad.' },
      { title: 'Especificación', body: 'PRD y dos documentos de tarea; uno de ellos con log de decisiones.' },
    ],
    captures: {
      primary: 'Diagrama de la arquitectura: gateway y dos servicios',
      secondary: ['PRD del sistema de pedidos', 'Documento de tarea con log de decisiones'],
    },
    repo: 'https://github.com/DDR144/reto-backend',
    year: '2026',
    role: 'Backend Developer',
  },
  {
    slug: 'taskflow',
    title: 'TaskFlow',
    description:
      'Tablero Kanban para gestionar tareas personales, entregado por cortes verificados y fusionado por pull request.',
    problem:
      'Necesitaba una herramienta simple pero completa para mis tareas personales, con autenticación real y una interfaz que soportara reordenar sin perder datos. La decisión de trabajo fue definir el corte antes de construir: cada documento de tarea fija especificaciones, tareas, un corte de entrega y su verificación, y nada se fusiona sin ese registro.',
    solution:
      'Tablero Kanban por proyecto con Next.js (App Router), React y TypeScript, sobre PostgreSQL con Drizzle ORM. Lectura en Server Components, mutaciones por Server Actions y arrastrar y soltar en Client Components, con prioridades y fechas de vencimiento por tarea.',
    process:
      'Cada corte de entrega se especificó en un documento de tarea y se cerró con verificación, evidencia de commits y merge registrados en el propio historial.',
    evidence: [
      {
        label: 'Documentos de tarea',
        body: 'Documentos en el repositorio con especificaciones, tareas, log, verificación, corte de entrega, evidencia de commits y merge.',
      },
      {
        label: 'Historial',
        body: '39 commits, 38 con formato convencional; mensajes que registran el resultado verificado por CI y la entrega por pull request, con el PR #1 fusionado.',
      },
      {
        label: 'Verificación',
        body: 'Un archivo de pruebas sobre las fechas de las tareas y un workflow de CI; el resultado verificado quedó registrado antes del merge.',
      },
    ],
    outcome:
      'Entregado por cortes: cada uno con su verificación registrada y un pull request fusionado. Un archivo de pruebas sobre las fechas de las tareas corre junto a un workflow de CI, y el historial registra el resultado verificado de cada entrega.',
    tech: ['Next.js', 'React', 'TypeScript', 'Drizzle ORM', 'Better Auth', 'PostgreSQL', 'Tailwind CSS'],
    planes: [
      { title: 'Interfaz', body: 'Tablero Kanban por proyecto con arrastrar y soltar, prioridades y fechas de vencimiento.' },
      { title: 'Sesiones', body: 'Autenticación con email y contraseña mediante Better Auth.' },
      { title: 'Datos', body: 'PostgreSQL con Drizzle ORM y migraciones versionadas.' },
      { title: 'Calidad', body: 'Un archivo de pruebas sobre las fechas de las tareas y un workflow de CI; el resultado verificado quedó registrado en el historial.' },
    ],
    captures: {
      primary: 'Pantalla de inicio de sesión',
      secondary: ['Registro de cuenta', 'Tablero Kanban (requiere una sesión activa)'],
      primarySrc: '/projects/taskflow/01-principal.webp',
      secondarySrc: ['/projects/taskflow/02-detalle.webp'],
    },
    repo: 'https://github.com/DDR144/task-management-app',
    year: '2026',
    role: 'Full Stack Developer',
  },
  {
    slug: 'devblog',
    title: 'DevBlog',
    description:
      'Blog personal con CRUD de publicaciones, Markdown renderizado en el servidor, búsqueda y SEO dinámico.',
    problem:
      'Necesitaba un espacio propio para publicar artículos técnicos con control sobre el contenido, el SEO y el diseño. La decisión de producto fue renderizar el Markdown en el servidor y entregar por pull requests; la de honestidad, declarar qué falta: este repositorio no tiene documentos de especificación, pruebas ni CI, y este caso no los afirma.',
    solution:
      'Blog en Next.js (App Router) con TypeScript, Prisma sobre PostgreSQL y Tailwind CSS. Publicaciones en Markdown renderizadas en el servidor, CRUD completo, búsqueda por categorías y tags, SEO dinámico con metadata, sitemap y robots, y un panel de administración protegido.',
    outcome:
      'Estado entregado: blog funcionando, con 43 commits (36 en formato convencional) entregados por pull requests (#3 a #6) y un commit de verificación de paridad. Nada más se afirma: sin documentos de tarea, sin pruebas, sin CI.',
    evidenceNote:
      'Límite declarado: el rastro de este repositorio es delgado. El caso cuenta su problema, sus decisiones de producto y su estado entregado; no afirma método, documentos de especificación ni verificación automatizada.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    planes: [
      { title: 'Renderizado', body: 'Markdown renderizado en el servidor, con rutas pregeneradas y Server Actions.' },
      { title: 'Contenido', body: 'CRUD de publicaciones con categorías, tags y búsqueda.' },
      { title: 'Datos', body: 'PostgreSQL con Prisma.' },
      { title: 'Administración', body: 'Panel protegido para gestionar las publicaciones.' },
    ],
    captures: {
      primary: 'Listado de artículos con navegación por categorías y tags',
      secondary: ['Categorías del blog', 'Inicio de sesión del panel de administración'],
      primarySrc: '/projects/devblog/01-principal.webp',
      secondarySrc: ['/projects/devblog/02-detalle.webp', '/projects/devblog/03-detalle.webp'],
    },
    repo: 'https://github.com/DDR144/devblog',
    year: '2026',
    role: 'Full Stack Developer',
  },
  {
    slug: 'portafolio-agentes',
    title: 'Este portafolio',
    description:
      'El sitio donde estás: reescrito para mostrar cómo se dirige trabajo con agentes de código, con reglas citadas y verificación reproducible.',
    problem:
      'El contenido era genérico: otro portafolio con lista de tecnologías y cifras sin rastro. La decisión fue reescribirlo con reglas verificables: cada regla nace de una petición citada palabra por palabra, cada cambio se verifica antes de registrarse y las decisiones rechazadas quedan escritas en el log.',
    solution:
      'Reescritura completa sobre tokens: tres temas conmutables (claro, oscuro y nocturno), tipografía sans para lectura y mono para etiquetas, texto pequeño sobre fondos apagados siempre en color de primer plano, y una página por caso generada desde datos.',
    process:
      'Cada cambio del sitio nace de un documento de tarea con reglas numeradas, la cita que motiva cada una y un log de decisiones; el caso que estás leyendo es una de esas tareas.',
    evidence: [
      {
        label: 'Reglas con cita',
        body: 'El rediseño quedó especificado en un documento con nueve reglas, cada una con la cita literal del usuario que la motiva, y un log de decisiones L1–L9.',
      },
      {
        label: 'Trazabilidad de este cambio',
        body: 'La reescritura de los casos, incluido este, está especificada como reglas S1–S6 en un documento de tarea del propio repositorio.',
      },
      {
        label: 'Mediciones en el DOM real',
        body: 'Contraste medido en la página renderizada: 4.83:1 en etiquetas mono de 10 px y 18.1:1 en el bloque terminal; geometría del diagrama circular verificada (340×340, radios 95 y 136, ocho nodos sin solapes).',
      },
      {
        label: 'Decisiones rechazadas',
        body: 'No copiar el stack de las capturas de referencia; no introducir violeta ni lima fuera de los tokens; mantener los tres temas; sustituir el radar por el diagrama circular; retirar la leyenda «uso diario» y los números de versión.',
      },
    ],
    outcome:
      'En producción: el sitio que estás viendo. Verificado antes de registrar: lint en cero errores, build con código de salida 0, y mediciones de contraste y geometría tomadas sobre la página renderizada, no sobre un diseño estático.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    planes: [
      { title: 'Temas', body: 'Tres temas conmutables definidos solo con tokens; el texto pequeño sobre fondos apagados usa color de primer plano.' },
      { title: 'Tipografía', body: 'Sans para lectura; mono para etiquetas, código y datos.' },
      { title: 'Casos', body: 'Una página estática por proyecto, generada desde los mismos datos que este índice.' },
      { title: 'Registro', body: 'Las decisiones vigentes y las rechazadas viven en documentos de tarea dentro del repositorio.' },
    ],
    captures: {
      primary: 'Portada del sitio en el tema nocturno',
      secondary: ['Selector de los tres temas', 'Diagrama circular del stack'],
    },
    year: '2026',
    role: 'Full Stack Developer',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
