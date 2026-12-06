import { Accessibility } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

interface AccessibilityButtonProps {
  variant?: 'floating' | 'dock';
}

export default function AccessibilityButton({ variant = 'floating' }: AccessibilityButtonProps) {
  const { toggleAccessibilityPanel } = useAccessibility();

  if (variant === 'dock') {
    return (
      <button
        onClick={toggleAccessibilityPanel}
        className="assistant-dock-a11y group relative flex h-10 w-10 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
        aria-label="Ouvrir le panneau d'accessibilité"
        title="Accessibilité"
      >
        <Accessibility className="h-5 w-5" strokeWidth={2} />
        <span className="pointer-events-none absolute bottom-full left-1/2 mb-3 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0B0B11] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-opacity duration-150 group-hover:opacity-100 md:block">
          Accessibilité
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleAccessibilityPanel}
      className="accessibility-button group fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-black/[0.06] bg-white/90 text-gray-600 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.25)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:text-indigo-600 hover:shadow-[0_14px_32px_-10px_rgba(79,70,229,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/50"
      aria-label="Ouvrir le panneau d'accessibilité"
      title="Accessibilité"
    >
      <Accessibility className="h-5 w-5" strokeWidth={2} />
      <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#0B0B11] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 md:block">
        Accessibilité
      </span>
    </button>
  );
}
