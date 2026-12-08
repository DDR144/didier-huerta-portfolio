export type Theme = 'system' | 'light' | 'dark' | 'tokyo-night';

export const THEME_STORAGE_KEY = 'theme';

export const themes: { value: Theme; label: string }[] = [
  { value: 'system', label: 'Sistema' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'tokyo-night', label: 'Tokyo Night' },
];

const listeners = new Set<() => void>();

function isTheme(value: string | null): value is Theme {
  return value === 'system' || value === 'light' || value === 'dark' || value === 'tokyo-night';
}

function notify() {
  for (const listener of listeners) listener();
}

/** Aplica el tema al documento: sin atributo, el CSS sigue la preferencia del sistema. */
function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'system') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', theme);
  }
}

export function getTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : 'tokyo-night';
  } catch {
    return 'tokyo-night';
  }
}

export function setTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // sin almacenamiento disponible: el tema se aplica igual para esta sesión
  }
  apply(theme);
  notify();
}

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getServerTheme(): Theme {
  return 'tokyo-night';
}
