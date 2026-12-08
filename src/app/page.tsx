import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, MapPin, CodeXml } from 'lucide-react';

import { CaptureFrame } from '@/components/projects/CaptureFrame';
import { ContactForm } from '@/components/contact/ContactForm';
import { projects } from '@/data/projects';
import { criteria, education, experiences, languages, marqueeTech, profile, stack, stackOrbit } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Didier Huerta | Desarrollador Full Stack',
  description:
    'Desarrollador Full Stack en Lima, Perú. Aplicaciones web con TypeScript, React, Next.js y PostgreSQL, construidas dirigiendo agentes de código bajo reglas verificables.',
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[11px] text-foreground ${className}`}
    >
      {children}
    </span>
  );
}

function Dot({ className = '' }: { className?: string }) {
  return <span className={`h-[5px] w-[5px] flex-none rounded-full bg-primary ${className}`} aria-hidden="true" />;
}

function SectionHead({
  eyebrow,
  title,
  sub,
  id,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  id: string;
}) {
  return (
    <div className="mb-8 max-w-[62ch]">
      <span className="block font-mono text-[11px] uppercase tracking-[0.09em] text-primary">
        {'// '}
        {eyebrow}
      </span>
      <h2 id={id} className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-[34px]">
        {title}
      </h2>
      {sub ? <p className="mt-2.5 text-sm text-muted-foreground sm:text-[15px]">{sub}</p> : null}
    </div>
  );
}

/* ---------- Tarjeta de código del hero ---------- */

type CodeToken = { tone: 'key' | 'str' | 'plain'; text: string };

const codeLines: CodeToken[][] = [
  [
    { tone: 'key', text: 'const' },
    { tone: 'plain', text: ' didier = {' },
  ],
  [
    { tone: 'plain', text: '  ' },
    { tone: 'key', text: 'rol: ' },
    { tone: 'str', text: "'Full Stack Developer'" },
    { tone: 'plain', text: ',' },
  ],
  [
    { tone: 'plain', text: '  ' },
    { tone: 'key', text: 'base: ' },
    { tone: 'str', text: "'Lima, Perú'" },
    { tone: 'plain', text: ',' },
  ],
  [
    { tone: 'plain', text: '  ' },
    { tone: 'key', text: 'práctica: ' },
    { tone: 'str', text: "'dirigir agentes de código'" },
    { tone: 'plain', text: ',' },
  ],
  [
    { tone: 'plain', text: '  ' },
    { tone: 'key', text: 'noDelego: [' },
  ],
  [
    { tone: 'plain', text: '    ' },
    { tone: 'str', text: "'arquitectura y modelo de datos'" },
    { tone: 'plain', text: ',' },
  ],
  [
    { tone: 'plain', text: '    ' },
    { tone: 'str', text: "'contratos de API y permisos'" },
    { tone: 'plain', text: ',' },
  ],
  [
    { tone: 'plain', text: '    ' },
    { tone: 'str', text: "'despliegue e infraestructura'" },
    { tone: 'plain', text: ',' },
  ],
  [
    { tone: 'plain', text: '    ' },
    { tone: 'str', text: "'revisión final y merge'" },
    { tone: 'plain', text: ',' },
  ],
  [{ tone: 'plain', text: '  ],' }],
  [
    { tone: 'plain', text: '  ' },
    { tone: 'key', text: 'verificación: ' },
    { tone: 'str', text: "'build · lint · medición real'" },
    { tone: 'plain', text: ',' },
  ],
  [
    { tone: 'plain', text: '  ' },
    { tone: 'key', text: 'estado: ' },
    { tone: 'str', text: "'disponible'" },
    { tone: 'plain', text: ',' },
  ],
  [{ tone: 'plain', text: '}' }],
];

function CodeCard() {
  return (
    <aside
      aria-label="Perfil en formato de código"
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="flex items-center gap-2.5 border-b border-border bg-muted px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </span>
        <span className="font-mono text-[11px] text-foreground">perfil.ts</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[12px] leading-[1.85] text-foreground sm:text-[12.5px]">
        <code>
          {codeLines.map((line, i) => (
            <span key={i}>
              {line.map((token, j) => (
                <span
                  key={j}
                  className={
                    token.tone === 'key'
                      ? 'text-muted-foreground'
                      : token.tone === 'str'
                        ? 'text-primary'
                        : undefined
                  }
                >
                  {token.text}
                </span>
              ))}
              {i < codeLines.length - 1 ? '\n' : null}
            </span>
          ))}
        </code>
      </pre>
      <div className="flex items-center gap-2 border-t border-border bg-muted px-3.5 py-2.5 font-mono text-[11px] text-foreground">
        <span className="text-primary" aria-hidden="true">
          ✓
        </span>
        20 páginas en producción · cada fusión pasa build, lint y medición
      </div>
    </aside>
  );
}

/* ---------- Marquesina ---------- */

function MarqueeList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex items-center gap-3" aria-hidden={hidden || undefined}>
      {marqueeTech.map((tech) => (
        <li key={tech}>
          <Chip>
            <Dot />
            {tech}
          </Chip>
        </li>
      ))}
    </ul>
  );
}

function MarqueeBand() {
  return (
    <div
      role="region"
      aria-label="Tecnologías que uso"
      className="overflow-hidden border-y border-border bg-card py-3 sm:py-3.5"
    >
      <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:animate-none">
        <MarqueeList />
        <MarqueeList hidden />
      </div>
    </div>
  );
}

/* ---------- Retrato provisional ---------- */

function PortraitCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-[4/5] bg-muted">
        <svg
          viewBox="0 0 320 400"
          className="h-full w-full"
          role="img"
          aria-label="Retrato provisional de Didier Huerta"
        >
          <circle cx="160" cy="150" r="66" fill="none" className="stroke-primary" strokeWidth="2" opacity="0.55" />
          <circle cx="160" cy="132" r="38" className="fill-border" />
          <path d="M92 300c0-38 30-68 68-68s68 30 68 68v20H92z" className="fill-border" />
          <rect x="132" y="120" width="26" height="22" rx="6" fill="none" className="stroke-muted-foreground" strokeWidth="2" />
          <rect x="162" y="120" width="26" height="22" rx="6" fill="none" className="stroke-muted-foreground" strokeWidth="2" />
          <path d="M158 131h4" className="stroke-muted-foreground" strokeWidth="2" />
          <text x="160" y="372" textAnchor="middle" fontSize="11" className="fill-foreground font-mono">
            perfil.svg
          </text>
        </svg>
        <span className="absolute bottom-2 left-2 rounded-full border border-dashed border-border bg-card/80 px-2 py-0.5 font-mono text-[10px] text-foreground">
          slot: foto real
        </span>
      </div>
      <div className="border-t border-border px-3.5 py-3">
        <strong className="block text-sm font-semibold text-foreground">Didier Huerta Rojas</strong>
        <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">
          Full Stack Developer · Lima, Perú
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5 px-3.5 pb-3.5">
        {['React', 'TypeScript', 'Next.js', 'NestJS', 'Java', 'PostgreSQL'].map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>
    </div>
  );
}

/* ---------- Diagrama circular del stack ---------- */

const ORBIT_RINGS = [
  { radius: 28, inset: '22%', angles: [-90, 0, 90, 180] },
  { radius: 40, inset: '10%', angles: [-45, 45, 135, 225] },
];

function OrbitCard() {
  const nodes = ORBIT_RINGS.flatMap((ring, ringIndex) =>
    ring.angles.map((angle, index) => {
      const name = stackOrbit[ringIndex * 4 + index];
      const radians = (angle * Math.PI) / 180;

      return {
        name,
        left: 50 + Math.cos(radians) * ring.radius,
        top: 50 + Math.sin(radians) * ring.radius,
      };
    }),
  );

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <ul aria-label="Tecnologías del stack" className="flex flex-wrap justify-center gap-2 min-[480px]:hidden">
        {stackOrbit.map((name) => (
          <li
            key={name}
            className="whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 font-mono text-[10.5px] text-foreground"
          >
            {name}
          </li>
        ))}
      </ul>

      <div className="relative mx-auto hidden aspect-square w-full max-w-[340px] min-[480px]:block">
        <div aria-hidden="true" className="absolute inset-[10%] rounded-full border border-border" />
        <div aria-hidden="true" className="absolute inset-[22%] rounded-full border border-border" />
        <div
          aria-hidden="true"
          className="absolute inset-[34%] grid place-items-center rounded-full border border-primary/30 bg-primary/10 text-center"
        >
          <span className="grid gap-0.5 place-items-center">
            <CodeXml className="size-4 text-primary" />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-muted-foreground">stack</span>
          </span>
        </div>

        <ul aria-label="Tecnologías del stack" className="absolute inset-0">
          {nodes.map((node) => (
            <li
              key={node.name}
              style={{ left: `${node.left}%`, top: `${node.top}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 font-mono text-[10.5px] text-foreground"
            >
              {node.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Página ---------- */

export default function Home() {
  const featured = projects[0];
  const rest = projects.slice(1);

  const facts = [
    { key: 'Ubicación', value: `${profile.location} · UTC-5` },
    { key: 'Enfoque', value: 'Full Stack · TypeScript + Java' },
    { key: 'Calidad', value: 'build, lint y medición en cada cambio' },
    { key: 'Estado', value: profile.availability },
  ];

  const trayectoria = [
    {
      title: `${experiences[0].position} — ${experiences[0].company}`,
      detail: `${experiences[0].period} · 20 de 22 páginas de servicio en producción con Next.js y React.`,
    },
    {
      title: `Egresado en ${education[0].program} — ${education[0].institution}`,
      detail: 'ene 2024 – abr 2026 · formación en backend, bases de datos y arquitectura.',
    },
    {
      title: `${languages[0].program} — ${languages[0].institution}`,
      detail: languages[0].detail,
    },
  ];

  return (
    <main>
      {/* Rejilla tenue de fondo, en los tres temas. */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern opacity-35" aria-hidden="true" />

      {/* Hero */}
      <section
        id="inicio"
        aria-labelledby="hero-title"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div>
            <Chip>Disponible para contratar</Chip>
            <span className="mt-4 block font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              {'// full stack · dirijo agentes de código · lima, perú'}
            </span>
            <h1
              id="hero-title"
              className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[56px]"
            >
              Hola, soy
              <br />
              <span className="text-primary">Didier Huerta</span>
            </h1>
            <p className="mt-4 text-base font-medium text-muted-foreground sm:text-lg">
              Full Stack · decido qué se delega, qué se rechaza y qué se fusiona
            </p>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {profile.lead}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#proyectos"
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 sm:min-h-0 ${focusRing}`}
              >
                Ver proyectos <span aria-hidden="true">↘</span>
              </a>
              <a
                href="#contacto"
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-input bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-accent sm:min-h-0 ${focusRing}`}
              >
                Contáctame
              </a>
              <div className="flex gap-2">
                <a
                  href="https://github.com/DDR144"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de GitHub"
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-input bg-card text-muted-foreground transition-colors hover:border-primary hover:bg-accent hover:text-foreground sm:h-10 sm:w-10 ${focusRing}`}
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/didier-huerta/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de LinkedIn"
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-input bg-card text-muted-foreground transition-colors hover:border-primary hover:bg-accent hover:text-foreground sm:h-10 sm:w-10 ${focusRing}`}
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="mailto:didier.huerta.dev@gmail.com"
                  aria-label="Enviar correo"
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-input bg-card text-muted-foreground transition-colors hover:border-primary hover:bg-accent hover:text-foreground sm:h-10 sm:w-10 ${focusRing}`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-border">
              <dl className="grid grid-cols-1 sm:grid-cols-3 sm:gap-4 sm:pt-5">
                {profile.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between border-b border-border py-3 sm:block sm:border-b-0 sm:py-0"
                  >
                    <dt className="sr-only">{stat.label}</dt>
                    <dd
                      className={`font-mono text-xl font-bold tracking-tight sm:text-3xl ${
                        index === 0 ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {stat.value}
                    </dd>
                    <dd className="max-w-[60%] text-right font-mono text-[10px] uppercase leading-snug tracking-[0.06em] text-muted-foreground sm:mt-1 sm:max-w-none sm:text-left sm:text-[11px]">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <CodeCard />
        </div>
      </section>

      <MarqueeBand />

      <div className="mx-auto max-w-6xl space-y-24 px-4 py-16 sm:space-y-32 sm:px-6 sm:py-20 lg:px-8">
        {/* Sobre mí */}
        <section id="sobre-mi" aria-labelledby="about-title" className="scroll-mt-24">
          <SectionHead
            eyebrow="sobre mí"
            id="about-title"
            title="Un poco sobre mí"
            sub="Cómo trabajo: qué delego en agentes de código, qué no delego y cómo decido qué se fusiona."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[340px_1fr]">
            <PortraitCard />

            <div>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                Soy desarrollador full stack con formación en Desarrollo de Sistemas de Información.
                Hoy construyo dirigiendo agentes de código: escribo la especificación antes
                de que se toque una línea, con reglas numeradas y el criterio de aceptación
                de cada una, y delimito qué archivos puede tocar el agente.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                No delego la arquitectura y el modelo de datos, los contratos de API y los
                permisos, el despliegue ni la revisión final del diff. Cada entrega pasa
                verificación obligatoria —compilación, lint y medición real— y no se
                fusiona por defecto: lo que rechazo queda registrado, junto con la deuda
                pendiente.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.key} className="rounded-lg border border-border bg-card p-3 sm:p-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                      {fact.key}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-foreground">{fact.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-muted-foreground">
                  {'// trayectoria'}
                </h3>
                <ol className="mt-3">
                  {trayectoria.map((item, index) => (
                    <li
                      key={item.title}
                      className="grid grid-cols-[20px_1fr] gap-2.5 border-t border-border py-3 sm:py-3.5"
                    >
                      <span className="font-mono text-[11px] text-primary" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <strong className="block text-sm font-semibold text-foreground">{item.title}</strong>
                        <span className="mt-0.5 block text-[13px] text-muted-foreground">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" aria-labelledby="projects-title" className="scroll-mt-24">
          <SectionHead
            eyebrow="proyectos"
            id="projects-title"
            title="Cosas que he construido"
            sub="Cinco proyectos documentados. Cada caso explica el problema, la decisión, la evidencia y el resultado."
          />

          <article className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2">
            <div className="flex items-center justify-center border-b border-border bg-muted p-4 sm:p-5 lg:border-b-0 lg:border-r">
              <CaptureFrame
                src={featured.captures?.primarySrc}
                alt={featured.captures?.primary ?? featured.title}
                caption={featured.captures?.primary ?? featured.description}
                label="proyecto principal"
              />
            </div>
            <div className="flex flex-col gap-3 p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
                {'// proyecto principal'}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {featured.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{featured.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {featured.tech.slice(0, 6).map((tech) => (
                  <Chip key={tech} className="text-[10px]">
                    {tech}
                  </Chip>
                ))}
              </div>
              <Link
                href={`/projects/${featured.slug}`}
                className={`mt-2 w-fit font-mono text-xs text-primary underline-offset-4 transition-colors hover:underline ${focusRing}`}
              >
                Ver caso completo <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {rest.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary"
              >
                <div className="border-b border-border bg-muted p-2.5">
                  <CaptureFrame
                    src={project.captures?.primarySrc}
                    alt={project.captures?.primary ?? project.title}
                    caption={project.captures?.primary ?? project.description}
                    label={project.year}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <h3 className="text-base font-bold text-foreground">{project.title}</h3>
                  <p className="flex-1 text-[13px] leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <Chip key={tech} className="text-[10px]">
                        {tech}
                      </Chip>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`w-fit font-mono text-xs text-primary underline-offset-4 transition-colors hover:underline ${focusRing}`}
                  >
                    Ver caso completo <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <Link
            href="/projects"
            className={`mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-muted ${focusRing}`}
          >
            Ver los cinco casos <span aria-hidden="true">→</span>
          </Link>
        </section>

        {/* Stack */}
        <section id="stack" aria-labelledby="stack-title" className="scroll-mt-24">
          <SectionHead
            eyebrow="stack"
            id="stack-title"
            title="Mi stack tecnológico"
            sub="Las tecnologías con las que trabajo a diario: sin barras de porcentaje, solo lo que uso."
          />

          <div className="grid items-start gap-6 lg:grid-cols-[360px_1fr] lg:gap-8">
            <OrbitCard />

            <div className="grid gap-3.5 sm:grid-cols-3">
              {stack.map((group) => (
                <div key={group.title} className="rounded-xl border border-border bg-card p-4">
                  <h3 className="flex items-center gap-2 border-b border-border pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {group.title}
                  </h3>
                  <ul className="mt-2.5 grid gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="text-[13px] text-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {criteria.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-[12.5px] text-foreground"
              >
                <Dot />
                {item.title}
              </div>
            ))}
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" aria-labelledby="contact-title" className="scroll-mt-24">
          <SectionHead
            eyebrow="contacto"
            id="contact-title"
            title="Hablemos de tu proyecto"
            sub="¿Tienes una idea, una oferta o simplemente quieres saludar? Envíame un mensaje y te responderé lo antes posible."
          />

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(300px,360px)_1fr]">
            <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-muted-foreground">
                Información
              </span>
              <p className="mt-3 flex items-start gap-2 text-[13.5px] leading-relaxed text-foreground">
                <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-primary" aria-hidden="true" />
                {profile.availabilityDetail}
              </p>

              <ul className="mt-4 grid gap-2.5">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className={`flex items-center gap-2.5 rounded-lg border border-border bg-muted px-3 py-2.5 hover:border-muted-foreground/40 ${focusRing}`}
                  >
                    <span className="grid size-8 flex-none place-items-center rounded-md border border-border bg-card text-muted-foreground">
                      <Mail className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 truncate text-[13px] text-foreground">{profile.email}</span>
                  </a>
                </li>
                <li className="flex items-center gap-2.5 rounded-lg border border-border bg-muted px-3 py-2.5">
                  <span className="grid size-8 flex-none place-items-center rounded-md border border-border bg-card text-muted-foreground">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-[13px] text-foreground">{profile.location} · UTC-5</span>
                </li>
              </ul>

              <div className="my-4 h-px bg-border" role="separator" aria-hidden="true" />

              <div className="rounded-lg border border-border bg-muted p-3 font-mono text-[11.5px] leading-relaxed text-foreground">
                <p>$ contacto --estado</p>
                <p className="mt-1">
                  <span className="text-primary" aria-hidden="true">
                    →{' '}
                  </span>
                  200 OK · server action
                </p>
                <p>
                  <span className="text-primary" aria-hidden="true">
                    →{' '}
                  </span>
                  tiempo de respuesta: &lt; 24 h
                </p>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </div>
    </main>
  );
}
