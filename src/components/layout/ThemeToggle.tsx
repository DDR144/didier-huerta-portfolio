'use client';

import { useSyncExternalStore } from 'react';

import { cn } from '@/lib/utils';
import {
  getServerTheme,
  getTheme,
  setTheme,
  subscribeTheme,
  themes,
  type Theme,
} from '@/lib/theme';

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);

  return (
    <label className={cn('inline-flex', className)}>
      <span className="sr-only">Tema de la interfaz</span>
      <select
        value={theme}
        onChange={(event) => setTheme(event.target.value as Theme)}
        className="h-9 rounded-md border border-input bg-background px-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {themes.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
