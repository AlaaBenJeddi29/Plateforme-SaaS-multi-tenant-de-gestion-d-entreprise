// src/pages/frontoffice/ForgotPasswordPage.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../hooks/useTheme';
import { toast } from 'sonner';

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

const STEPS = [
  {
    title: 'Saisissez votre adresse email',
    desc: "Celle utilisée lors de la création de votre compte NovEntra.",
  },
  {
    title: 'Ouvrez le lien reçu',
    desc: 'Un email contenant un lien de réinitialisation sécurisé vous est envoyé.',
  },
  {
    title: 'Choisissez un nouveau mot de passe',
    desc: 'Le lien est à usage unique et expire automatiquement après 1 heure.',
  },
];

export default function ForgotPasswordPage() {
  const { theme, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await axiosInstance.post('/auth/forgot-password', { email });
      setSuccess(true);
      toast.success('Email de réinitialisation envoyé !');
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Une erreur est survenue';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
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
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>

          {success ? (
            <>
              <div className="mb-8">
                <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
                  <span className="h-px w-6 bg-black/20 dark:bg-white/20" />
                  Récupération d'accès
                </p>
                <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <CheckCircle className="h-6 w-6" />
                </span>
                <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight">
                  Vérifiez votre boîte mail
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-black/50 dark:text-white/50">
                  Si un compte existe avec l'adresse{' '}
                  <span className="font-medium text-black/80 dark:text-white/80">{email}</span>,
                  vous recevrez un lien pour réinitialiser votre mot de passe.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-black/[0.08] bg-black/[0.02] px-4 py-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-black/40 dark:text-white/40" />
                <p className="text-sm leading-relaxed text-black/55 dark:text-white/55">
                  Le lien expire après <span className="font-medium">1 heure</span>. Pensez à
                  vérifier votre dossier spam si l'email n'apparaît pas.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  to="/login"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm font-semibold text-black/80 shadow-sm transition-all hover:border-black/20 hover:bg-gray-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/85 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  Retour à la connexion
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    setError('');
                  }}
                  className="w-full text-center text-sm font-medium text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
                >
                  Utiliser une autre adresse email
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-8">
                <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
                  <span className="h-px w-6 bg-black/20 dark:bg-white/20" />
                  Récupération d'accès
                </p>
                <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">
                  Mot de passe oublié ?
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-black/50 dark:text-white/50">
                  Indiquez votre adresse email : nous vous enverrons un lien pour choisir un
                  nouveau mot de passe.
                </p>
              </div>

              {error && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3.5 dark:border-rose-400/20 dark:bg-rose-500/[0.08]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-100 dark:bg-rose-500/10">
                    <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-300" />
                  </span>
                  <p className="pt-0.5 text-sm font-medium leading-relaxed text-rose-700 dark:text-rose-200">
                    {error}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-black/60 dark:text-white/70"
                  >
                    Adresse email <span className="text-rose-500 dark:text-rose-400">*</span>
                  </label>
                  <div className="group relative">
                    <Mail className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-black/30 transition-colors group-focus-within:text-violet-500 dark:text-white/30 dark:group-focus-within:text-violet-300" />
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputCls(error)}
                      placeholder="vous@exemple.com"
                      autoComplete="email"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-14px_rgba(139,92,246,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-14px_rgba(217,70,239,0.9)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-70"
                  />
                  <span className="relative flex items-center justify-center gap-2">
                    {isLoading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer le lien
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </span>
                </button>
              </form>

              <div className="mt-8">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Retour à la connexion
                </Link>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Right — security showcase */}
      <aside className="relative z-10 hidden w-[46%] items-center justify-center overflow-hidden border-l border-black/[0.06] px-10 lg:flex xl:w-[48%] xl:px-14 dark:border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-violet-400/20 blur-[110px] dark:bg-violet-600/15" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-fuchsia-400/15 blur-[100px] dark:bg-fuchsia-600/10" />
          <div className="noise absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" />
        </div>

        <div className="relative w-full max-w-md">
          <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            Sécurité du compte
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight xl:text-4xl">
            Récupérez l'accès,
            <span className="block text-gradient">en toute sécurité.</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-black/50 dark:text-white/45">
            Un lien à usage unique, valable une heure, pour définir un nouveau mot de passe sans
            jamais le transmettre par email.
          </p>

          <div className="relative mt-8">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B11]/95 text-white shadow-[0_40px_100px_-40px_rgba(139,92,246,0.55)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] ring-1 ring-white/10">
                    <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold leading-tight">Récupération sécurisée</p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-white/35">
                      Compte NovEntra
                    </p>
                  </div>
                </div>
                <span className="rounded-md bg-emerald-400/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-emerald-300">
                  TLS 1.3
                </span>
              </div>

              <div className="space-y-3 p-4">
                {STEPS.map((step, index) => (
                  <div key={step.title} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] font-mono text-[10px] text-white/50">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[12px] font-medium text-white/85">{step.title}</p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-white/40">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-white/[0.06] px-4 py-3">
                <Clock className="h-3.5 w-3.5 text-amber-300/80" />
                <p className="font-mono text-[10px] text-white/40">
                  Lien valable 1 heure · usage unique
                </p>
              </div>
            </div>

            <div className="mt-3 flex w-fit items-center gap-2 rounded-xl border border-black/[0.08] bg-white/70 px-3 py-2 backdrop-blur dark:border-white/10 dark:bg-white/[0.04]">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-300" />
              <span className="text-[11px] font-medium text-black/60 dark:text-white/60">
                Aucun mot de passe n'est jamais envoyé par email
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
            {[
              { value: '1 h', label: 'Validité du lien' },
              { value: '24/7', label: 'Support' },
              { value: '100%', label: 'Chiffré' },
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
