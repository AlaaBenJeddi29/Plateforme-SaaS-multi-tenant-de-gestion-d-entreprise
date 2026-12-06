// src/components/ThemeToggle.tsx
import { Moon, Sun } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface Props {
  theme: Theme;
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: Props) {
  const isDark = theme === 'dark';
  const label = isDark ? 'Activer le mode clair' : 'Activer le mode sombre';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white/70 text-black/55 shadow-sm transition-all hover:bg-white hover:text-black dark:border-white/10 dark:bg-white/[0.04] dark:text-white/60 dark:shadow-none dark:hover:bg-white/[0.08] dark:hover:text-white"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
