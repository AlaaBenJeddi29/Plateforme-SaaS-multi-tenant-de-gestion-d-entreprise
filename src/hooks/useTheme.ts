// src/hooks/useTheme.ts
// Thème clair/sombre des pages publiques (persisté, défaut = préférence système)

import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'noventra-theme';

function readAccessibilityContrast(): string | null {
  try {
    const saved = JSON.parse(localStorage.getItem('accessibility-settings') || 'null');
    return saved?.contrast ?? null;
  } catch {
    return null;
  }
}

function getInitialTheme(): Theme {
  if (readAccessibilityContrast() === 'dark') return 'dark';
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  // Le contraste "Sombre" du panneau d'accessibilité pilote le thème des pages publiques
  useEffect(() => {
    const handleContrastChange = (event: Event) => {
      const contrast = (event as CustomEvent<string>).detail;
      setTheme(contrast === 'dark' ? 'dark' : 'light');
    };
    window.addEventListener('accessibility:contrast-change', handleContrastChange);
    return () => window.removeEventListener('accessibility:contrast-change', handleContrastChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    window.dispatchEvent(new CustomEvent('theme:change', { detail: next }));
  };

  return { theme, setTheme, toggleTheme };
}

export function applyStoredTheme() {
  const theme = getInitialTheme();
  document.documentElement.classList.toggle('dark', theme === 'dark');
}
