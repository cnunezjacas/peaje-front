import { computed } from 'vue';
import { useQuasar } from 'quasar';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'cubapeaje.theme';

function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

function getPreferredTheme(): Theme {
  const stored = getStoredTheme();
  if (stored) return stored;

  const prefersDark =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return prefersDark ? 'dark' : 'light';
}

/**
 * Tema claro/oscuro de la aplicación.
 * La preferencia se guarda en `localStorage` y se aplica con el plugin Dark de Quasar.
 */
export function useTheme() {
  const $q = useQuasar();

  const isDark = computed(() => $q.dark.isActive);

  const setTheme = (theme: Theme): void => {
    $q.dark.set(theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Sin almacenamiento disponible: el tema se aplica solo en esta sesión
    }
  };

  const toggleTheme = (): void => {
    setTheme($q.dark.isActive ? 'light' : 'dark');
  };

  const applyStoredTheme = (): void => {
    $q.dark.set(getPreferredTheme() === 'dark');
  };

  return { isDark, setTheme, toggleTheme, applyStoredTheme };
}
