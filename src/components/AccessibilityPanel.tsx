// src/components/AccessibilityPanel.tsx
import type { ComponentType, ReactNode } from 'react';
import {
  Accessibility,
  BookOpen,
  Check,
  Contrast,
  Hand,
  Link as LinkIcon,
  Minus,
  MousePointer,
  Palette,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Target,
  Type,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useReadingMode } from '../hooks/useReadingMode';
import { useColorTheme } from '../hooks/useColorTheme';

export default function AccessibilityPanel() {
  const {
    settings, updateSetting, resetSettings,
    isAccessibilityPanelOpen, toggleAccessibilityPanel,
    isFingerScrollActive, toggleFingerScroll,
  } = useAccessibility();

  const { isReadingMode, toggleReadingMode } = useReadingMode();
  const { colorTheme, changeColorTheme } = useColorTheme();

  if (!isAccessibilityPanelOpen) return null;

  const lineHeight = Number(settings.lineHeight || 1.5);
  const letterSpacing = Number(settings.letterSpacing || 0);
  const fontSize = Number(settings.fontSize || 16);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-md z-[100] transition-opacity"
        onClick={toggleAccessibilityPanel}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="accessibility-panel a11y-panel fixed right-0 top-0 h-full w-full sm:w-[420px] max-w-full flex flex-col overflow-hidden border-l border-white/[0.08] bg-[#0B0B11] text-white shadow-[0_0_100px_rgba(0,0,0,0.7)] z-[101]"
        role="dialog"
        aria-labelledby="accessibility-title"
        aria-modal="true"
      >
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-violet-600/20 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-fuchsia-600/10 blur-[90px]"
        />

        {/* Header */}
        <div className="relative z-10 shrink-0 border-b border-white/[0.08] bg-[#0B0B11]/85 px-5 py-5 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 shadow-lg shadow-violet-600/30 ring-1 ring-white/20">
                <Accessibility className="h-5 w-5" />
              </span>
              <div>
                <h2
                  id="accessibility-title"
                  className="font-display text-lg font-semibold tracking-tight text-white"
                >
                  Accessibilité
                </h2>
                <p className="text-xs text-white/55">Adaptez l'interface à vos besoins</p>
              </div>
            </div>
            <button
              onClick={toggleAccessibilityPanel}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white"
              aria-label="Fermer le panneau d'accessibilité"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="relative z-10 flex-1 overflow-y-auto px-4 py-5">
          <div className="space-y-3">

            {/* ── Taille du texte ─────────────────────────────────── */}
            <Section icon={Type} title="Taille du texte" hint="Ajustez la taille de lecture">
              <div className="flex items-stretch gap-2.5">
                <button
                  onClick={() => updateSetting('fontSize', Math.max(12, fontSize - 2))}
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white"
                  aria-label="Diminuer la taille du texte"
                >
                  <Minus className="h-5 w-5" />
                </button>
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-black/30">
                  <span className="font-display text-2xl font-semibold leading-none text-white">
                    {fontSize}
                  </span>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                    pixels
                  </span>
                </div>
                <button
                  onClick={() => updateSetting('fontSize', Math.min(24, fontSize + 2))}
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white"
                  aria-label="Augmenter la taille du texte"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </Section>

            {/* ── Contraste ───────────────────────────────────────── */}
            <Section icon={Contrast} title="Contraste" hint="Renforcez la lisibilité de l'écran">
              <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.06] bg-black/30 p-1.5">
                {(['normal', 'high', 'dark'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => updateSetting('contrast', c)}
                    className={`rounded-lg px-2 py-2.5 text-xs font-semibold transition-all ${
                      settings.contrast === c
                        ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-600/25'
                        : 'text-white/60 hover:bg-white/[0.05] hover:text-white/90'
                    }`}
                    aria-pressed={settings.contrast === c}
                  >
                    {c === 'normal' ? 'Normal' : c === 'high' ? 'Élevé' : 'Sombre'}
                  </button>
                ))}
              </div>
            </Section>

            {/* ── Thème de couleur ────────────────────────────────── */}
            <Section icon={Palette} title="Thème de couleur" hint="Palettes adaptées au daltonisme">
              <div className="space-y-1.5">
                {([
                  { value: 'normal', label: 'Normal', desc: 'Couleurs standard' },
                  { value: 'protanopia', label: 'Protanopie', desc: 'Rouge-vert (rouge)' },
                  { value: 'deuteranopia', label: 'Deutéranopie', desc: 'Rouge-vert (vert)' },
                  { value: 'tritanopia', label: 'Tritanopie', desc: 'Bleu-jaune' },
                  { value: 'monochrome', label: 'Monochrome', desc: 'Noir et blanc' },
                ] as const).map((theme) => {
                  const active = colorTheme === theme.value;
                  return (
                    <button
                      key={theme.value}
                      onClick={() => changeColorTheme(theme.value)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        active
                          ? 'border-violet-400/40 bg-violet-500/10'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]'
                      }`}
                      aria-pressed={active}
                    >
                      <div>
                        <div
                          className={`text-sm font-medium ${
                            active ? 'text-white' : 'text-white/85'
                          }`}
                        >
                          {theme.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-white/45">{theme.desc}</div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? 'border-transparent bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white'
                            : 'border-white/15 text-transparent'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </Section>

            {/* ── Hauteur de ligne ────────────────────────────────── */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <label
                  htmlFor="line-height"
                  className="flex items-center gap-2.5 text-sm font-semibold text-white/90"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                    <Type className="h-4 w-4" />
                  </span>
                  Hauteur de ligne
                </label>
                <span className="rounded-md border border-white/[0.08] bg-black/30 px-2 py-0.5 font-mono text-[11px] text-violet-200">
                  {lineHeight.toFixed(1)}
                </span>
              </div>
              <input
                id="line-height"
                type="range"
                min="1"
                max="2.5"
                step="0.1"
                value={lineHeight}
                onChange={(e) => updateSetting('lineHeight', parseFloat(e.target.value))}
                className="a11y-range w-full"
              />
            </div>

            {/* ── Espacement des lettres ──────────────────────────── */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <label
                  htmlFor="letter-spacing"
                  className="flex items-center gap-2.5 text-sm font-semibold text-white/90"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                    <Type className="h-4 w-4" />
                  </span>
                  Espacement des lettres
                </label>
                <span className="rounded-md border border-white/[0.08] bg-black/30 px-2 py-0.5 font-mono text-[11px] text-violet-200">
                  {letterSpacing}px
                </span>
              </div>
              <input
                id="letter-spacing"
                type="range"
                min="0"
                max="5"
                step="0.5"
                value={letterSpacing}
                onChange={(e) => updateSetting('letterSpacing', parseFloat(e.target.value))}
                className="a11y-range w-full"
              />
            </div>

            {/* ── Taille du curseur ───────────────────────────────── */}
            <Section icon={MousePointer} title="Taille du curseur" hint="Facilite le pointage à l'écran">
              <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.06] bg-black/30 p-1.5">
                {(['normal', 'large', 'extra-large'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => updateSetting('cursorSize', s)}
                    className={`rounded-lg px-2 py-2.5 text-xs font-semibold transition-all ${
                      settings.cursorSize === s
                        ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-600/25'
                        : 'text-white/60 hover:bg-white/[0.05] hover:text-white/90'
                    }`}
                    aria-pressed={settings.cursorSize === s}
                  >
                    {s === 'normal' ? 'Normal' : s === 'large' ? 'Grand' : 'Très grand'}
                  </button>
                ))}
              </div>
            </Section>

            {/* ── Options avancées ────────────────────────────────── */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
              <div className="mb-1 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <SlidersHorizontal className="h-4 w-4" />
                </span>
                <h3 className="text-sm font-semibold text-white/90">Options avancées</h3>
              </div>
              <div className="divide-y divide-white/[0.06]">
                <ModernToggle
                  icon={Target}
                  label="Mode Simplifié"
                  description="Interface ultra-simple avec gros boutons et moins d'options"
                  checked={settings.simplifiedMode}
                  onChange={(v) => updateSetting('simplifiedMode', v)}
                  color="teal"
                />
                <ModernToggle
                  icon={Target}
                  label="Mode Focus"
                  description="Assombrit tout sauf l'élément actif"
                  checked={settings.focusMode}
                  onChange={(v) => updateSetting('focusMode', v)}
                  color="orange"
                />
                <ModernToggle
                  icon={BookOpen}
                  label="Mode Lecture"
                  description="Simplifie la page pour une lecture confortable"
                  checked={isReadingMode}
                  onChange={toggleReadingMode}
                  color="yellow"
                />
                <ModernToggle
                  icon={Volume2}
                  label="Lecteur vocal"
                  description="Lit le texte sélectionné à voix haute"
                  checked={settings.textToSpeech}
                  onChange={(v) => updateSetting('textToSpeech', v)}
                  color="purple"
                />
                <ModernToggle
                  icon={Hand}
                  label="Contrôle par geste"
                  description="Navigation avec les mains"
                  checked={isFingerScrollActive}
                  onChange={toggleFingerScroll}
                  color="blue"
                />
                <ModernToggle
                  icon={BookOpen}
                  label="Police dyslexie"
                  description="Police adaptée pour la dyslexie"
                  checked={settings.dyslexiaFont}
                  onChange={(v) => updateSetting('dyslexiaFont', v)}
                  color="green"
                />
                <ModernToggle
                  icon={LinkIcon}
                  label="Surligner les liens"
                  description="Rend les liens plus visibles"
                  checked={settings.highlightLinks}
                  onChange={(v) => updateSetting('highlightLinks', v)}
                  color="indigo"
                />
                <ModernToggle
                  icon={Zap}
                  label="Réduire les animations"
                  description="Moins de mouvements à l'écran"
                  checked={settings.reduceAnimations}
                  onChange={(v) => updateSetting('reduceAnimations', v)}
                  color="yellow"
                />
              </div>
            </div>

            {/* ── Reset ───────────────────────────────────────────── */}
            <button
              onClick={resetSettings}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] py-3.5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              Réinitialiser tous les paramètres
            </button>

            <p className="pb-2 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-white/20">
              Paramètres enregistrés automatiquement
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

/* ────────────────────────── Sub-components ────────────────────────── */

function Section({
  icon: Icon,
  title,
  hint,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-white/90">{title}</h3>
          {hint && <p className="text-[11px] text-white/50">{hint}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

interface ModernToggleProps {
  icon: ComponentType<{ className?: string }>;
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  color: 'orange' | 'purple' | 'blue' | 'green' | 'indigo' | 'yellow' | 'teal' | 'pink';
}

function ModernToggle({ icon: Icon, label, description, checked, onChange }: ModernToggleProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3.5 py-3.5">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
          checked
            ? 'border-violet-400/30 bg-violet-500/15 text-violet-300'
            : 'border-white/[0.06] bg-white/[0.03] text-white/45'
        }`}
      >
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className={`text-sm font-medium ${checked ? 'text-white' : 'text-white/85'}`}>
          {label}
        </div>
        <div className="mt-0.5 text-[11px] leading-relaxed text-white/45">{description}</div>
      </div>
      <div className="relative shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${
            checked ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500' : 'bg-white/15'
          }`}
        >
          <div
            className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
              checked ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </div>
      </div>
    </label>
  );
}
