export interface ExperienceHighlight {
  text: string;
}

export interface Experience {
  position: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  program: string;
  detail: string;
}

export const profile = {
  name: 'Didier Huerta Rojas',
  role: 'Desarrollador Full Stack',
  location: 'Lima, Perú',
  availability: 'Disponibilidad inmediata',
  availabilityDetail: 'Full Stack, frontend o backend. Presencial, híbrido o remoto desde Lima, Perú.',
  email: 'didier.huerta.dev@gmail.com',
  eyebrow: 'Desarrollador Full Stack · Lima, Perú · Dirijo agentes de código',
  headline: 'Aplicaciones web completas, construidas dirigiendo agentes de código.',
  lead:
    'Construyo aplicaciones web completas con TypeScript, React, Next.js, Node.js, NestJS, Java y Spring Boot sobre PostgreSQL. La implementación la delego en agentes de código, pero bajo reglas que escribo antes de empezar: qué archivos se pueden tocar, qué debe cumplir cada cambio y cómo se va a verificar. Cada entrega pasa compilación, lint y medición real; luego reviso el diff completo y decido qué se fusiona. No apruebo por defecto: lo que no cumple el criterio se rechaza y queda registrado, junto con la deuda pendiente.',
  stats: [
    { value: '20', label: 'páginas en producción' },
    { value: '5', label: 'proyectos documentados' },
    { value: '68', label: 'pruebas automatizadas' },
  ],
  links: [
    { label: 'Correo', value: 'Formulario de contacto', href: '/#contacto' },
    { label: 'Email', value: 'didier.huerta.dev@gmail.com', href: 'mailto:didier.huerta.dev@gmail.com' },
    { label: 'LinkedIn', value: '/in/didier-huerta', href: 'https://www.linkedin.com/in/didier-huerta/' },
    { label: 'GitHub', value: '/DDR144', href: 'https://github.com/DDR144' },
  ],
}

export const experiences: Experience[] = [
  {
    position: 'Desarrollador Full Stack',
    company: 'NHL Decoración Comercial',
    location: 'Lima, Perú',
    period: 'dic 2025 — abr 2026',
    highlights: [
      'Implementé 20 de las 22 páginas de servicio del sitio corporativo de Digimedia con Next.js y React: contenido, metadatos SEO y diseño responsive. El sitio está en producción.',
      'Desarrollé en el panel de administración el editor de plantillas de WhatsApp: texto enriquecido, previsualización y cola de campañas, con modo oscuro.',
      'Estandaricé el header y footer compartidos traduciendo diseños de Figma a componentes reutilizables, y mejoré rendimiento y accesibilidad de las páginas de servicio.',
      'Colaboré en un flujo por ramas con Git y GitHub e integré funcionalidades backend mediante APIs REST.',
    ],
  },
]

export const education: Education[] = [
  {
    institution: 'Instituto IDAT',
    program: 'Desarrollo de Sistemas de Información',
    detail: 'Egresado · ene 2024 – abr 2026',
  },
]

export const languages = [
  {
    institution: 'Instituto Cultural Peruano Británico',
    program: 'Inglés avanzado',
    detail: 'Lectura de documentación técnica y comunicación profesional',
  },
]

/**
 * Ciclo de trabajo con agentes de código: especificar → delegar con superficies
 * acotadas → verificar → revisar → registrar. No se renderiza en la home (se
 * explica una sola vez en `/metodo`); se exporta como datos del ciclo.
 */
export const process = [
  {
    step: '01',
    title: 'Especificar',
    body: 'La regla se escribe antes del código: qué se pide, qué se rechaza y cómo se va a verificar. Cada especificación queda en un documento de tarea, con sus reglas, sus tareas y su log.',
  },
  {
    step: '02',
    title: 'Delegar con superficies acotadas',
    body: 'El trabajo se delega por porciones, no por proyectos enteros: la tarea define qué se entrega y qué verificación debe pasar antes del merge.',
  },
  {
    step: '03',
    title: 'Verificar',
    body: 'Nada se acepta porque compile: la verificación definida se ejecuta y lo que se puede medir, se mide.',
  },
  {
    step: '04',
    title: 'Revisar',
    body: 'Lo que llega se revisa contra el código en vivo, no contra el que se está preparando.',
  },
  {
    step: '05',
    title: 'Registrar',
    body: 'Lo que pasó queda por escrito: hallazgos, desvíos, deuda y decisiones, con commits que registran la verificación además del cambio.',
  },
]

export interface StackGroup {
  title: string;
  items: string[];
}

/**
 * Tecnologías del diagrama circular del stack: ocho, cortas, todas presentes en
 * `stack`. El orden importa: las cuatro primeras van en el anillo interior
 * (arriba, derecha, abajo, izquierda) y las cuatro últimas en el exterior
 * (diagonales).
 */
export const stackOrbit = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Tailwind',
  'Git',
  'Vitest',
];

export const stack: StackGroup[] = [
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    title: 'Backend y datos',
    items: ['NestJS', 'Node.js', 'Java · Spring Boot', 'PostgreSQL', 'Prisma · Drizzle'],
  },
  {
    title: 'Herramientas',
    items: ['Git · GitHub', 'GitHub Actions', 'Docker', 'Vitest · Jest · JUnit', 'Vercel · Render'],
  },
];

/** Tecnologías de la marquesina, en el orden en que aparecen en la home. */
export const marqueeTech = [
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'NestJS',
  'Node.js',
  'Java',
  'Spring Boot',
  'PostgreSQL',
  'Prisma',
  'Drizzle ORM',
  'Docker',
  'GitHub Actions',
  'Keycloak',
  'Vitest',
];

export const criteria = [
  { title: 'Accesible por defecto', body: 'contraste AA, foco visible y navegación por teclado.' },
  { title: 'Rápido donde se nota', body: 'renderizado estático cuando el contenido no cambia por usuario.' },
  { title: 'Lógica en el servidor', body: 'validación y permisos fuera del cliente, siempre.' },
  { title: 'Fácil de retomar', body: 'nombres claros, componentes pequeños y decisiones documentadas.' },
]
