import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { process } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Método | Didier Huerta',
  description:
    'Cómo dirijo trabajo con agentes de código: especificar, delegar con superficies acotadas, verificar, revisar y registrar; lo que no delego y lo que incluye un registro honesto.',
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

/* ---------- El ciclo ---------- */

const cycleChips = ['especificar', 'delegar', 'verificar', 'revisar', 'registrar'];

const examples = [
  'En el rediseño de este portafolio, cada una de las nueve reglas quedó registrada junto a la cita literal del usuario que la motivó.',
  'En TaskFlow, el documento de cada tarea registra su porción de entrega, su verificación y su evidencia de commit hasta el merge.',
  'En EternaFlor, el botón primario declarado en el sistema de diseño medía 2.19:1 de contraste; el texto se invirtió y quedó en 6.1:1.',
  'En EternaFlor, una validación rechazaba un campo que el panel desplegado sí enviaba: el commit 1a9019c quedó marcado NO-GO y la lección quedó registrada.',
  'En EternaFlor, el historial incluye mensajes como docs(odd): record the independent verification of the slice.',
];

/* El ciclo se define una vez en `profile.process`; aquí solo se le añade el ejemplo real de cada paso. */
const steps = process.map((step, index) => ({
  name: step.title,
  body: step.body,
  example: examples[index] ?? '',
}));

/* ---------- Lo que no delego ---------- */

const retained = [
  'Arquitectura y modelo de datos',
  'Contratos de API y permisos',
  'Despliegue e infraestructura',
  'Revisión final y merge',
];

/* ---------- Registro honesto ---------- */

const record = [
  {
    title: 'Deuda reconocida por escrito',
    body: 'En EternaFlor, la propia tarea reconoce que la rama no tenía runner de tests y que la revisión independiente no llegó a completarse por un límite de la herramienta.',
  },
  {
    title: 'Decisiones retiradas, no borradas',
    body: 'Los ADR-001 a ADR-006 se retiraron y fueron sustituidos por docs/architecture.md, que mantiene una tabla de decisiones retiradas: MySQL en Railway, el backend en Railway y el esquema «JWT solo en cookie» que el cliente no cumple siguen nombrados.',
  },
];

/* ---------- Página ---------- */

export default function MetodoPage() {
  return (
    <main>
      {/* Rejilla tenue de fondo, en los tres temas. */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern opacity-35" aria-hidden="true" />

      {/* Encabezado */}
      <section
        aria-labelledby="metodo-title"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-4 pt-14 sm:px-6 lg:px-8"
      >
        <span className="block font-mono text-[11px] uppercase tracking-[0.09em] text-primary">
          {'// método'}
        </span>
        <h1
          id="metodo-title"
          className="mt-4 max-w-[24ch] text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl"
        >
          Dirigir agentes de código
          <br />
          <span className="text-primary">con criterio y registro</span>
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
          Delego porciones acotadas de trabajo: la regla se escribe antes del código, el resultado se
          verifica contra lo que ya funciona y todo queda registrado donde se pueda auditar.
        </p>

        <ul className="mt-6 flex flex-wrap items-center gap-1.5" aria-label="El ciclo en cinco pasos">
          {cycleChips.map((chip, index) => (
            <li key={chip} className="flex items-center gap-1.5">
              {index > 0 ? (
                <span className="font-mono text-[11px] text-muted-foreground" aria-hidden="true">
                  →
                </span>
              ) : null}
              <Chip>
                <Dot />
                {chip}
              </Chip>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-6xl space-y-24 px-4 py-16 sm:space-y-32 sm:px-6 sm:py-20 lg:px-8">
        {/* El ciclo */}
        <section id="ciclo" aria-labelledby="ciclo-title" className="scroll-mt-24">
          <SectionHead
            eyebrow="ciclo"
            id="ciclo-title"
            title="Cinco pasos, en este orden"
            sub="La regla va antes del código y la verificación va después; nada entra al historial sin pasar por revisión."
          />
          <ol className="grid gap-3">
            {steps.map((step, index) => (
              <li
                key={step.name}
                className="grid grid-cols-[28px_1fr] gap-3 rounded-xl border border-border bg-card p-4 sm:p-5"
              >
                <span className="font-mono text-[11px] text-primary" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
                    {step.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{step.body}</p>
                  <p className="mt-3 rounded-md border border-border bg-muted px-3 py-2 text-[13px] leading-relaxed text-foreground">
                    <span className="mr-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-primary">
                      ejemplo
                    </span>
                    {step.example}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Lo que no delego */}
        <section id="no-delego" aria-labelledby="no-delego-title" className="scroll-mt-24">
          <SectionHead
            eyebrow="límites"
            id="no-delego-title"
            title="Lo que no delego"
            sub="Estas cuatro áreas son decisión mía en todos los proyectos."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {retained.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-3"
              >
                <span className="font-mono text-[11px] text-primary" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Registro honesto */}
        <section id="registro" aria-labelledby="registro-title" className="scroll-mt-24">
          <SectionHead
            eyebrow="registro"
            id="registro-title"
            title="Lo que un registro honesto incluye"
            sub="Un registro que solo cuenta lo que salió bien no sirve para decidir nada."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {record.map((item) => (
              <article key={item.title} className="rounded-xl border border-border bg-card p-5">
                <h3 className="flex items-center gap-2 text-base font-bold tracking-tight text-foreground">
                  <Dot />
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Cierre */}
        <section aria-labelledby="cierre-title" className="scroll-mt-24">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <span className="block font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              {'// cierre'}
            </span>
            <h2 id="cierre-title" className="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              El método en los casos
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              Cada caso de la sección de proyectos muestra una parte distinta de este ciclo, con la
              evidencia que le corresponde.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/projects"
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 ${focusRing}`}
              >
                Ver los casos <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/#contacto"
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-input bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-accent ${focusRing}`}
              >
                Hablemos
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
