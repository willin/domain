import React, {
  type ReactNode,
  createContext,
  useState,
  useEffect,
  useContext
} from 'react';
import { defaultDarkTheme, defaultLightTheme, themes } from '~/themes';

type ThemeContextType = [
  string | null,
  React.Dispatch<React.SetStateAction<string | null>>
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

ThemeContext.displayName = 'ThemeContext';

const prefersLightMQ = '(prefers-color-scheme: light)';
const THEME_STORAGE_KEY = 'theme';

function isTheme(value: string | null): value is string {
  return !!value && themes.some(({ id }) => id === value);
}

export function ThemeProvider({
  children,
  specifiedTheme
}: {
  children: ReactNode;
  specifiedTheme?: string | null;
}) {
  const [theme, setTheme] = useState<string | null>(() => {
    if (specifiedTheme && isTheme(specifiedTheme)) {
      return specifiedTheme;
    }
    return defaultLightTheme;
  });

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isTheme(saved)) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
      return;
    }

    const next = window.matchMedia(prefersLightMQ).matches
      ? defaultLightTheme
      : defaultDarkTheme;
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  }, []);

  useEffect(() => {
    if (!theme) return;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(prefersLightMQ);
    const handleChange = () => {
      setTheme(mediaQuery.matches ? defaultLightTheme : defaultDarkTheme);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <ThemeContext.Provider value={[theme, setTheme]}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
