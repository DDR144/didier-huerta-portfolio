'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

const navItems = [
  { name: 'Inicio', href: '/' },
  { name: 'Sobre mí', href: '/#sobre-mi', desktop: 'lg' },
  { name: 'Proyectos', href: '/projects' },
  { name: 'Método', href: '/metodo' },
  { name: 'Stack', href: '/#stack', desktop: 'lg' },
  { name: 'Contacto', href: '/#contacto' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="font-mono text-base text-primary" aria-hidden="true">
            &gt;_
          </span>
          <span>didier.dev</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={cn(
                'text-sm font-medium transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                item.desktop === 'lg' && 'hidden lg:inline',
                pathname === item.href ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <span
            className="hidden lg:inline-flex items-center gap-2 rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Disponible
          </span>
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="outline" size="icon" aria-label="GitHub">
              <Link
                href="https://github.com/DDR144"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/#contacto">Hablemos</Link>
            </Button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 md:hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Alternar menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[240px] sm:w-[300px]">
                <div className="flex flex-col gap-6 mt-6">
                  <Link
                    href="/"
                    className="flex items-center gap-2 text-sm font-semibold"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="font-mono text-base text-primary" aria-hidden="true">
                      &gt;_
                    </span>
                    <span>didier.dev</span>
                  </Link>
                  <nav className="flex flex-col gap-1" aria-label="Principal móvil">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={pathname === item.href ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                          pathname === item.href ? 'text-foreground' : 'text-muted-foreground',
                        )}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </nav>
                  <ThemeToggle className="mt-2" />
                  <Button asChild size="sm" className="w-full mt-2 min-h-[44px]">
                    <Link href="/#contacto" onClick={() => setIsOpen(false)}>
                      Hablemos
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
