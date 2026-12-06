// src/pages/frontoffice/LoginPage.tsx
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../hooks/useTheme';
import { loginSchema, LoginFormData } from '../../schemas/auth.schemas';

// Field component with error display
const Field = ({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) => (
  <div>
    <label className="mb-2 block text-sm font-medium text-black/60 dark:text-white/70">
      {label} {required && <span className="text-rose-500 dark:text-rose-400">*</span>}
    </label>
    {children}
    {error && (
      <div className="mt-1.5 flex items-start gap-1.5">
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
        <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{error}</p>
      </div>
    )}
  </div>
);

const inputCls = (error?: string) =>
  `w-full rounded-xl border py-3.5 pl-11 pr-4 text-[15px] outline-none transition-all ${
    error
      ? 'border-rose-400 bg-rose-50/60 text-[#0E0E16] placeholder:text-black/30 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 dark:border-rose-400/50 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-white/25 dark:focus:border-rose-400'
      : 'border-black/10 bg-white text-[#0E0E16] placeholder:text-black/30 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-white/25 dark:focus:border-violet-400/60 dark:focus:bg-white/[0.05]'
  }`;

function Logo() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-600/25">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2.2" fill="white" opacity="0.95" />
        <rect x="13" y="3" width="8" height="5" rx="2" fill="white" opacity="0.55" />
        <rect x="13" y="10" width="8" height="11" rx="2.2" fill="white" opacity="0.8" />
        <rect x="3" y="13" width="8" height="8" rx="2.2" fill="white" opacity="0.45" />
      </svg>
    </span>
  );
}

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  const {
    register: registerField,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });

  // Check if redirected from successful registration
  useEffect(() => {
    if (searchParams.get('registered') === 'true') {
      setSuccessMessage('Inscription réussie ! Veuillez vous connecter avec vos identifiants.');
    }
  }, [searchParams]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      // Navigation handled by AuthContext based on user role
    } catch (err: any) {
      setError('root', {
        message: err.message || t('errors.generic'),
      });
    }
  };

  return (
    <div className="relative flex min-h-screen bg-gradient-to-br from-[#F7F5FC] via-[#FCFBFF] to-[#F2EEFA] font-sans text-[#0E0E16] antialiased transition-colors duration-300 dark:from-[#060609] dark:via-[#080710] dark:to-[#0d0716] dark:text-white">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-violet-400/20 blur-[130px] dark:bg-violet-600/15" />
        <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-fuchsia-400/15 blur-[120px] dark:bg-fuchsia-600/10" />
        <div
          className="absolute inset-0 opacity-[0.35] dark:hidden"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(24,16,48,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,16,48,0.05) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 30% 40%, black 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 60% at 30% 40%, black 30%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden opacity-[0.22] dark:block"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 30% 40%, black 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 60% at 30% 40%, black 30%, transparent 100%)',
          }}
        />
        <div className="noise absolute inset-0 opacity-[0.02] dark:opacity-[0.035]" />
      </div>

      {/* Left — form */}
      <main className="relative z-10 flex w-full flex-1 items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-[420px]">
          <div className="mb-10 flex items-center justify-between">
            <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="NovEntra">
              <Logo />
              <span className="font-display text-lg font-semibold tracking-tight">NovEntra</span>
            </Link>
            <div className="flex items-center gap-2">
              <LanguageSwitcher variant={theme === 'dark' ? 'page-dark' : 'minimal'} />
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </div>
          </div>

          <div className="mb-8">
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
              <span className="h-px w-6 bg-black/20 dark:bg-white/20" />
              Accès sécurisé
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">
              {t('auth.login')}
            </h1>
            <p className="mt-2 text-[15px] text-black/50 dark:text-white/50">
              {t('dashboard.welcome')}
            </p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 dark:border-emerald-400/20 dark:bg-emerald-400/[0.07]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-400/10">
                <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
              </span>
              <p className="pt-0.5 text-sm font-medium leading-relaxed text-emerald-700 dark:text-emerald-200">
                {successMessage}
              </p>
            </div>
          )}

          {/* Global Error Message */}
          {errors.root && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3.5 dark:border-rose-400/20 dark:bg-rose-500/[0.08]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-100 dark:bg-rose-500/10">
                <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-300" />
              </span>
              <p className="pt-0.5 text-sm font-medium leading-relaxed text-rose-700 dark:text-rose-200">
                {errors.root.message}
              </p>
            </div>
          )}

          {/* Validation Errors Summary */}
          {Object.keys(errors).length > 0 && !errors.root && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3.5 dark:border-rose-400/20 dark:bg-rose-500/[0.08]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-100 dark:bg-rose-500/10">
                <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-300" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-rose-700 dark:text-rose-200">
                  Erreurs de validation
                </h3>
                <p className="mt-0.5 text-xs text-rose-600/80 dark:text-rose-300/80">
                  Veuillez corriger les erreurs ci-dessous avant de continuer.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <Field label={t('auth.email')} error={errors.email?.message} required>
              <div className="group relative">
                <Mail className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-black/30 transition-colors group-focus-within:text-violet-500 dark:text-white/30 dark:group-focus-within:text-violet-300" />
                <input
                  type="email"
                  {...registerField('email')}
                  className={inputCls(errors.email?.message)}
                  placeholder="vous@exemple.com"
                  disabled={isSubmitting}
                />
              </div>
            </Field>

            <Field label={t('auth.password')} error={errors.password?.message} required>
              <div className="group relative">
                <Lock className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-black/30 transition-colors group-focus-within:text-violet-500 dark:text-white/30 dark:group-focus-within:text-violet-300" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...registerField('password')}
                  className={`${inputCls(errors.password?.message)} pr-12`}
                  placeholder="••••••••"
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-black/35 transition-colors hover:bg-black/[0.04] hover:text-black/70 dark:text-white/35 dark:hover:bg-white/[0.06] dark:hover:text-white/80"
                  disabled={isSubmitting}
                  aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                  {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                </button>
              </div>
            </Field>

            <div className="flex items-center justify-between">
              <label className="group flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  {...registerField('remember')}
                  className="peer sr-only"
                  disabled={isSubmitting}
                />
                <span className="flex h-4 w-4 items-center justify-center rounded border border-black/20 bg-white transition-all peer-checked:border-transparent peer-checked:bg-gradient-to-br peer-checked:from-violet-500 peer-checked:to-fuchsia-500 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-400/50 peer-checked:[&>svg]:opacity-100 dark:border-white/20 dark:bg-white/[0.03]">
                  <Check className="h-3 w-3 text-white opacity-0 transition-opacity" strokeWidth={3} />
                </span>
                <span className="text-sm text-black/60 transition-colors group-hover:text-black/80 dark:text-white/60 dark:group-hover:text-white/80">
                  {t('auth.rememberMe')}
                </span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
              >
                {t('auth.forgotPassword')}
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-14px_rgba(139,92,246,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-14px_rgba(217,70,239,0.9)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-70"
              />
              <span className="relative flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    {t('auth.loading')}
                  </>
                ) : (
                  <>
                    {t('auth.loginButton')}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </span>
            </button>
          </form>

          <div className="mt-7">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.08]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-black/35 dark:text-white/35">
                {t('common.or', { defaultValue: 'Ou continuer avec' })}
              </span>
              <span className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.08]" />
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() =>
                  (window.location.href = `${
                    import.meta.env.VITE_API_URL || 'https://pi-dev-backend.onrender.com'
                  }/auth/google`)
                }
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm font-semibold text-black/80 shadow-sm transition-all hover:border-black/20 hover:bg-gray-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/85 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>{t('auth.continueWithGoogle', { defaultValue: 'Continuer avec Google' })}</span>
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-black/45 dark:text-white/45">
            {t('auth.noAccount')}{' '}
            <Link
              to="/register"
              className="font-semibold text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
            >
              {t('auth.registerButton')}
            </Link>
          </p>
        </div>
      </main>

      {/* Right — product showcase */}
      <aside className="relative z-10 hidden w-[46%] items-center justify-center overflow-hidden border-l border-black/[0.06] px-10 lg:flex xl:w-[48%] xl:px-14 dark:border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-violet-400/20 blur-[110px] dark:bg-violet-600/15" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-fuchsia-400/15 blur-[100px] dark:bg-fuchsia-600/10" />
          <div className="noise absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" />
        </div>

        <div className="relative w-full max-w-md">
          <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            Business operating system
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight xl:text-4xl">
            Vos chiffres,
            <span className="block text-gradient">en temps réel.</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-black/50 dark:text-white/45">
            Ventes, achats, trésorerie et stock — une seule source de vérité pour toute
            l'entreprise.
          </p>

          {/* Mini dashboard (stays dark in both themes, like a product screenshot) */}
          <div className="relative mt-8">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B11]/95 text-white shadow-[0_40px_100px_-40px_rgba(139,92,246,0.55)] backdrop-blur">
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-3.5 py-2.5">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <div className="mx-auto flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9px] text-white/35">
                  <Lock className="h-2.5 w-2.5" />
                  app.noventra.com
                </div>
                <span className="flex items-center gap-1 rounded-md bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-emerald-300">
                  Live
                </span>
              </div>

              <div className="p-4">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Revenu', value: '187.2k', delta: '+12.5%', tone: 'text-emerald-400' },
                    { label: 'Trésorerie', value: '142.8k', delta: '+8.2%', tone: 'text-emerald-400' },
                    { label: 'Stock bas', value: '6', delta: 'Action', tone: 'text-amber-400' },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5"
                    >
                      <p className="font-mono text-[8px] uppercase tracking-wider text-white/30">
                        {kpi.label}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-semibold">{kpi.value}</p>
                      <p className={`font-mono text-[8px] ${kpi.tone}`}>{kpi.delta}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 rounded-lg border border-white/[0.06] bg-black/20 p-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                      Flux de trésorerie
                    </p>
                    <p className="font-mono text-[8px] text-white/25">6 mois</p>
                  </div>
                  <svg viewBox="0 0 300 72" className="h-20 w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="login-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#d946ef" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="login-line" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="55%" stopColor="#e879f9" />
                        <stop offset="100%" stopColor="#818cf8" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,58 C24,52 42,36 66,40 C90,44 108,54 132,44 C156,34 174,20 200,26 C226,32 246,14 272,10 C284,8 292,6 300,4 L300,72 L0,72 Z"
                      fill="url(#login-area)"
                    />
                    <path
                      d="M0,58 C24,52 42,36 66,40 C90,44 108,54 132,44 C156,34 174,20 200,26 C226,32 246,14 272,10 C284,8 292,6 300,4"
                      fill="none"
                      stroke="url(#login-line)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="300" cy="4" r="2.5" fill="#e879f9" />
                  </svg>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  {[
                    { label: 'Facture INV-2041 payée', value: '+2,450 TND', tone: 'text-emerald-300' },
                    { label: 'Commande PO-1042 approuvée', value: 'Achats', tone: 'text-white/35' },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between rounded-md border border-white/[0.04] bg-white/[0.02] px-2 py-1.5"
                    >
                      <span className="text-[10px] text-white/45">{row.label}</span>
                      <span className={`font-mono text-[9px] ${row.tone}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E0E15] px-3 py-2 shadow-xl">
              <Lock className="h-3.5 w-3.5 text-emerald-300" />
              <span className="font-mono text-[10px] text-white/60">Session chiffrée · TLS 1.3</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
            {[
              { value: '2.5K+', label: 'Entreprises' },
              { value: '50K+', label: 'Factures' },
              { value: '99.9%', label: 'Uptime' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-xl font-semibold tracking-tight">{stat.value}</p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-black/30 dark:text-white/30">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
