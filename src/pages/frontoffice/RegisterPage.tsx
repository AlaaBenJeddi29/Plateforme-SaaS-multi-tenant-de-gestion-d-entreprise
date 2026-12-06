// src/pages/frontoffice/RegisterPage.tsx
import { Fragment, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Globe,
  Briefcase,
  FileText,
  XCircle,
  CreditCard,
  Check,
  ChevronDown,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import PhoneInput from '../../components/common/PhoneInput';
import AddressAutocomplete, { AddressData } from '../../components/common/AddressAutocomplete';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../hooks/useTheme';
import { plansApi } from '../../api/plans.api';
import {
  registerStep1Schema,
  registerStep2Schema,
  registerStep3Schema,
  registerStep4Schema,
} from '../../schemas/auth.schemas';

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

const fieldBase =
  'w-full rounded-xl border py-3.5 pl-11 pr-4 text-[15px] outline-none transition-all text-[#0E0E16] placeholder:text-black/30 dark:text-white dark:placeholder:text-white/25';

const stateCls = (error?: string) =>
  error
    ? 'border-rose-400 bg-rose-50/60 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 dark:border-rose-400/50 dark:bg-white/[0.03] dark:focus:border-rose-400'
    : 'border-black/10 bg-white focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:focus:border-violet-400/60 dark:focus:bg-white/[0.05]';

const inputCls = (error?: string) => `${fieldBase} ${stateCls(error)}`;

const plainInputCls = (error?: string) =>
  `${fieldBase.replace('pl-11', 'px-4')} ${stateCls(error)}`;

const selectCls = (error?: string) => `${plainInputCls(error)} appearance-none pr-10`;

const iconCls =
  'absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-black/30 transition-colors group-focus-within:text-violet-500 dark:text-white/30 dark:group-focus-within:text-violet-300';

const PROGRESS_STEPS = ['Compte', 'Tenant', 'Entreprise', 'Plan'];

const ASIDE_STEPS = [
  { n: 1, label: 'Compte', desc: 'Identité et sécurité', icon: User },
  { n: 2, label: 'Tenant', desc: 'Espace de travail', icon: Building2 },
  { n: 3, label: 'Entreprise', desc: 'Facturation et adresse', icon: Briefcase },
  { n: 4, label: 'Plan', desc: 'Abonnement et activation', icon: CreditCard },
];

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

export default function RegisterPage() {
  const { register } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [plans, setPlans] = useState<any[]>([]);
  const [plansLoading, setPlansLoading] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone_number: '',
    password: '',
    confirmPassword: '',

    tenantName: '',
    domain: '',
    contactEmail: '',
    description: '',

    businessName: '',
    businessEmail: '',
    logo: '',
    tax_id: '',
    currency: 'TND',
    address: {
      street: '',
      city: '',
      postalCode: '',
      country: 'Tunisia'
    },

    taxRateName: 'TVA Standard',
    taxRate: 19,

    planId: '',
    billingCycle: 'monthly' as 'monthly' | 'annual',

    acceptTerms: false
  });

  // Calculate password strength
  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    return Math.min(strength, 4);
  };

  useEffect(() => {
    setPasswordStrength(calculatePasswordStrength(formData.password));
  }, [formData.password]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  // Fetch plans when component mounts
  useEffect(() => {
    const fetchPlans = async () => {
      setPlansLoading(true);
      try {
        const fetchedPlans = await plansApi.getPublicPlans();
        // Include all plans (Free, Standard, Premium)
        setPlans(fetchedPlans);
      } catch (error) {
        console.error('Error fetching plans:', error);
        setError('Impossible de charger les plans. Veuillez réessayer.');
      } finally {
        setPlansLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setValidationErrors({});

    // Prevent double submission
    if (isSubmitting) {
      console.log('Form already submitting, ignoring duplicate submission');
      return;
    }

    if (step === 1) {
      // Validate Step 1 with Zod
      const result = registerStep1Schema.safeParse({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone_number: formData.phone_number,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      if (!result.success) {
        const errors: Record<string, string> = {};
        result.error.errors.forEach((err) => {
          if (err.path[0]) {
            errors[err.path[0].toString()] = err.message;
          }
        });
        setValidationErrors(errors);
        // Scroll to first error
        const firstErrorField = Object.keys(errors)[0];
        if (firstErrorField) {
          const element = document.querySelector(`[name="${firstErrorField}"]`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
        return;
      }
      setStep(2);
    } 
    else if (step === 2) {
      // Validate Step 2 with Zod
      const result = registerStep2Schema.safeParse({
        tenantName: formData.tenantName,
        domain: formData.domain,
        contactEmail: formData.contactEmail,
        description: formData.description,
      });

      if (!result.success) {
        const errors: Record<string, string> = {};
        result.error.errors.forEach((err) => {
          if (err.path[0]) {
            errors[err.path[0].toString()] = err.message;
          }
        });
        setValidationErrors(errors);
        const firstErrorField = Object.keys(errors)[0];
        if (firstErrorField) {
          const element = document.querySelector(`[name="${firstErrorField}"]`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
        return;
      }
      setStep(3);
    } 
    else if (step === 3) {
      // Validate Step 3 with Zod
      const result = registerStep3Schema.safeParse({
        businessName: formData.businessName,
        businessEmail: formData.businessEmail,
        tax_id: formData.tax_id,
        currency: formData.currency,
        address: formData.address,
        taxRateName: formData.taxRateName,
        taxRate: formData.taxRate,
      });

      if (!result.success) {
        const errors: Record<string, string> = {};
        result.error.errors.forEach((err) => {
          const path = err.path.join('.');
          errors[path] = err.message;
        });
        setValidationErrors(errors);
        const firstErrorField = Object.keys(errors)[0];
        if (firstErrorField) {
          const element = document.querySelector(`[name="${firstErrorField}"]`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
        return;
      }
      setStep(4);
    }
    else {
      // Final Step 4 - Validate and submit
      const result = registerStep4Schema.safeParse({
        planId: formData.planId,
        billingCycle: formData.billingCycle,
        acceptTerms: formData.acceptTerms,
      });

      if (!result.success) {
        const errors: Record<string, string> = {};
        result.error.errors.forEach((err) => {
          if (err.path[0]) {
            errors[err.path[0].toString()] = err.message;
          }
        });
        setValidationErrors(errors);
        setError(Object.values(errors)[0] || 'Veuillez corriger les erreurs');
        return;
      }

      setIsLoading(true);
      setIsSubmitting(true);

      const registrationData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email,
        password: formData.password,
        phone_number: formData.phone_number?.trim() || undefined,

        planId: formData.planId,
        billingCycle: formData.billingCycle,

        tenant: {
          name: formData.tenantName.trim(),
          domain: formData.domain?.trim() || undefined,
          contactEmail: formData.contactEmail?.trim() || formData.email,
          description: formData.description?.trim() || undefined,
        },

        business: {
          name: formData.businessName.trim(),
          logo: formData.logo || undefined,
          tax_id: formData.tax_id?.trim() || undefined,
          currency: formData.currency,
          address: {
            street: formData.address.street.trim(),
            city: formData.address.city.trim(),
            postalCode: formData.address.postalCode.trim(),
            country: formData.address.country,
          },
        },

        taxRate: {
          name: formData.taxRateName,
          rate: formData.taxRate,
          is_default: true,
        },
      };

      try {
        await register(registrationData);
        // Success - navigation is handled by AuthContext
      } catch (err: any) {
        setError(err.message || 'Une erreur est survenue lors de l\'inscription');
        setIsSubmitting(false);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const stepCopy = [
    { title: 'Créez votre compte', subtitle: 'Commencez votre essai gratuit de 14 jours.' },
    { title: 'Configuration Tenant', subtitle: 'Configurez votre espace de travail.' },
    { title: 'Informations entreprise', subtitle: 'Finalisez les détails de votre entreprise.' },
    { title: 'Choisissez votre plan', subtitle: 'Sélectionnez le plan qui correspond à vos besoins.' },
  ][step - 1];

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
      <main className="relative z-10 flex w-full flex-1 justify-center px-4 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-[540px]">
          <div className="mb-10 flex items-center justify-between">
            <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="NovEntra">
              <Logo />
              <span className="font-display text-lg font-semibold tracking-tight">NovEntra</span>
            </Link>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>

          {/* Progress */}
          <div className="mb-8 flex items-center">
            {PROGRESS_STEPS.map((label, i) => {
              const n = i + 1;
              const done = step > n;
              return (
                <Fragment key={label}>
                  {i > 0 && (
                    <div className="relative mx-2 h-px flex-1 overflow-hidden rounded-full bg-black/10 sm:mx-3 dark:bg-white/10">
                      <div
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500 ${
                          step > i ? 'w-full' : 'w-0'
                        }`}
                      />
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold transition-all ${
                        done
                          ? 'border-transparent bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-[0_8px_20px_-8px_rgba(139,92,246,0.9)]'
                          : step === n
                          ? 'border-violet-500/40 bg-violet-500/10 text-violet-700 ring-4 ring-violet-500/10 dark:border-violet-400/50 dark:text-violet-200'
                          : 'border-black/10 bg-black/[0.02] text-black/30 dark:border-white/10 dark:bg-white/[0.02] dark:text-white/30'
                      }`}
                    >
                      {done ? <Check className="h-4 w-4" strokeWidth={3} /> : n}
                    </span>
                    <span
                      className={`hidden text-xs font-medium sm:inline ${
                        step >= n ? 'text-black/75 dark:text-white/80' : 'text-black/30 dark:text-white/30'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                </Fragment>
              );
            })}
          </div>

          <div className="mb-8">
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
              <span className="h-px w-6 bg-black/20 dark:bg-white/20" />
              Étape {step} sur 4
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">
              {stepCopy.title}
            </h1>
            <p className="mt-2 text-[15px] text-black/50 dark:text-white/50">{stepCopy.subtitle}</p>
          </div>

          {/* Error Message */}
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

          {/* Validation Errors Summary */}
          {Object.keys(validationErrors).length > 0 && !error && (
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

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {step === 1 ? (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Prénom" error={validationErrors.firstName} required>
                    <div className="group relative">
                      <User className={iconCls} />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className={inputCls(validationErrors.firstName)}
                        placeholder="Jean"
                        disabled={isLoading}
                      />
                    </div>
                  </Field>

                  <Field label="Nom" error={validationErrors.lastName} required>
                    <div className="group relative">
                      <User className={iconCls} />
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className={inputCls(validationErrors.lastName)}
                        placeholder="Dupont"
                        disabled={isLoading}
                      />
                    </div>
                  </Field>
                </div>

                <Field label="Email" error={validationErrors.email} required>
                  <div className="group relative">
                    <Mail className={iconCls} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputCls(validationErrors.email)}
                      placeholder="vous@exemple.com"
                      disabled={isLoading}
                    />
                  </div>
                </Field>

                <div>
                  <PhoneInput
                    value={formData.phone_number}
                    onChange={(value) => setFormData({ ...formData, phone_number: value || '' })}
                    label="Téléphone (optionnel)"
                    placeholder="Entrez votre numéro"
                    defaultCountry="TN"
                    disabled={isLoading}
                    required={false}
                    tone={theme === 'dark' ? 'dark' : 'light'}
                  />
                  {validationErrors.phone_number && (
                    <div className="mt-1.5 flex items-start gap-1.5">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
                      <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{validationErrors.phone_number}</p>
                    </div>
                  )}
                </div>

                <Field label="Mot de passe" error={validationErrors.password} required>
                  <div className="group relative">
                    <Lock className={iconCls} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className={`${inputCls(validationErrors.password)} pr-12`}
                      placeholder="Minimum 8 caractères"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-black/35 transition-colors hover:bg-black/[0.04] hover:text-black/70 dark:text-white/35 dark:hover:bg-white/[0.06] dark:hover:text-white/80"
                      disabled={isLoading}
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    >
                      {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                    </button>
                  </div>
                  {/* Password Strength Indicator */}
                  {formData.password && !validationErrors.password && (
                    <div className="mt-2">
                      <div className="mb-1 flex gap-1">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                              level <= passwordStrength
                                ? passwordStrength === 1
                                  ? 'bg-rose-500'
                                  : passwordStrength === 2
                                  ? 'bg-orange-500'
                                  : passwordStrength === 3
                                  ? 'bg-amber-400'
                                  : 'bg-emerald-400'
                                : 'bg-black/10 dark:bg-white/10'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs font-medium ${
                        passwordStrength === 1
                          ? 'text-rose-600 dark:text-rose-300'
                          : passwordStrength === 2
                          ? 'text-orange-600 dark:text-orange-300'
                          : passwordStrength === 3
                          ? 'text-amber-600 dark:text-amber-300'
                          : 'text-emerald-600 dark:text-emerald-300'
                      }`}>
                        {passwordStrength === 0 && 'Entrez un mot de passe'}
                        {passwordStrength === 1 && 'Faible'}
                        {passwordStrength === 2 && 'Moyen'}
                        {passwordStrength === 3 && 'Bon'}
                        {passwordStrength === 4 && 'Excellent'}
                      </p>
                    </div>
                  )}
                </Field>

                <Field label="Confirmer le mot de passe" error={validationErrors.confirmPassword} required>
                  <div className="group relative">
                    <Lock className={iconCls} />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className={`${inputCls(validationErrors.confirmPassword)} pr-12`}
                      placeholder="Confirmez votre mot de passe"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-black/35 transition-colors hover:bg-black/[0.04] hover:text-black/70 dark:text-white/35 dark:hover:bg-white/[0.06] dark:hover:text-white/80"
                      disabled={isLoading}
                      aria-label={
                        showConfirmPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
                      }
                    >
                      {showConfirmPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                    </button>
                  </div>
                  {formData.confirmPassword && formData.password !== formData.confirmPassword && !validationErrors.confirmPassword && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-300">
                      <XCircle className="h-3 w-3" />
                      Les mots de passe ne correspondent pas
                    </p>
                  )}
                  {formData.confirmPassword && formData.password === formData.confirmPassword && !validationErrors.confirmPassword && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-300">
                      <CheckCircle className="h-3 w-3" />
                      Les mots de passe correspondent
                    </p>
                  )}
                </Field>
              </>
            ) : step === 2 ? (
              <>
                <Field label="Nom du Tenant" error={validationErrors.tenantName} required>
                  <div className="group relative">
                    <Building2 className={iconCls} />
                    <input
                      type="text"
                      name="tenantName"
                      value={formData.tenantName}
                      onChange={(e) => setFormData({ ...formData, tenantName: e.target.value })}
                      className={inputCls(validationErrors.tenantName)}
                      placeholder="Mon Organisation"
                      disabled={isLoading}
                    />
                  </div>
                  {!validationErrors.tenantName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-black/40 dark:text-white/35">
                      <CheckCircle className="h-3 w-3 text-violet-500 dark:text-violet-400" />
                      Le nom de votre espace de travail
                    </p>
                  )}
                </Field>

                <Field label="Domaine (optionnel)" error={validationErrors.domain}>
                  <div className="group relative">
                    <Globe className={iconCls} />
                    <input
                      type="text"
                      name="domain"
                      value={formData.domain}
                      onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                      className={inputCls(validationErrors.domain)}
                      placeholder="monentreprise"
                      disabled={isLoading}
                    />
                  </div>
                  {!validationErrors.domain && (
                    <p className="mt-1.5 text-xs text-black/40 dark:text-white/35">
                      Sous-domaine personnalisé pour votre tenant
                    </p>
                  )}
                </Field>

                <Field label="Email de contact (optionnel)" error={validationErrors.contactEmail}>
                  <div className="group relative">
                    <Mail className={iconCls} />
                    <input
                      type="email"
                      name="contactEmail"
                      value={formData.contactEmail}
                      onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                      className={inputCls(validationErrors.contactEmail)}
                      placeholder="contact@exemple.com"
                      disabled={isLoading}
                    />
                  </div>
                  {!validationErrors.contactEmail && (
                    <p className="mt-1.5 text-xs text-black/40 dark:text-white/35">
                      Par défaut, votre email sera utilisé
                    </p>
                  )}
                </Field>

                <Field label="Description (optionnel)" error={validationErrors.description}>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className={`${plainInputCls(validationErrors.description)} resize-none`}
                    placeholder="Décrivez votre organisation..."
                    rows={3}
                    disabled={isLoading}
                  />
                </Field>
              </>
            ) : step === 3 ? (
              <>
                <Field label="Nom de l'entreprise" error={validationErrors.businessName} required>
                  <div className="group relative">
                    <Briefcase className={iconCls} />
                    <input
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className={inputCls(validationErrors.businessName)}
                      placeholder="Ma Société SARL"
                      disabled={isLoading}
                    />
                  </div>
                </Field>

                <Field label="Email de l'entreprise (optionnel)" error={validationErrors.businessEmail}>
                  <div className="group relative">
                    <Mail className={iconCls} />
                    <input
                      type="email"
                      name="businessEmail"
                      value={formData.businessEmail}
                      onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                      className={inputCls(validationErrors.businessEmail)}
                      placeholder="contact@mon-entreprise.tn"
                      disabled={isLoading}
                    />
                  </div>
                  {!validationErrors.businessEmail && (
                    <p className="mt-1.5 text-xs text-black/40 dark:text-white/35">
                      Affiché dans les bons de commande envoyés aux fournisseurs
                    </p>
                  )}
                </Field>

                <Field label="Matricule Fiscal (optionnel)" error={validationErrors.tax_id}>
                  <div className="group relative">
                    <FileText className={iconCls} />
                    <input
                      type="text"
                      name="tax_id"
                      value={formData.tax_id}
                      onChange={(e) => setFormData({ ...formData, tax_id: e.target.value })}
                      className={inputCls(validationErrors.tax_id)}
                      placeholder="1234567/A/M/E/000"
                      disabled={isLoading}
                    />
                  </div>
                  {!validationErrors.tax_id && (
                    <p className="mt-1.5 text-xs text-black/40 dark:text-white/35">
                      Format: NNNNNNN/X/A/E/NNN
                    </p>
                  )}
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Devise" error={validationErrors.currency} required>
                    <div className="relative">
                      <select
                        name="currency"
                        value={formData.currency}
                        onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                        className={`${selectCls(validationErrors.currency)} dark:[color-scheme:dark]`}
                        disabled={isLoading}
                      >
                        <option value="TND">TND - Dinar Tunisien</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="USD">USD - Dollar</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-black/35 dark:text-white/35" />
                    </div>
                  </Field>

                  <Field label="Taux TVA (%)" error={validationErrors.taxRate} required>
                    <div className="relative">
                      <input
                        type="number"
                        name="taxRate"
                        value={formData.taxRate}
                        onChange={(e) => setFormData({ ...formData, taxRate: parseFloat(e.target.value) || 0 })}
                        className={`${plainInputCls(validationErrors.taxRate)} pr-10`}
                        placeholder="19"
                        min={0}
                        max={100}
                        step={0.01}
                        disabled={isLoading}
                      />
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-black/30 dark:text-white/30">
                        %
                      </span>
                    </div>
                  </Field>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-black/60 dark:text-white/70">
                    Adresse <span className="text-rose-500 dark:text-rose-400">*</span>
                  </label>
                  <AddressAutocomplete
                    tone={theme === 'dark' ? 'dark' : 'light'}
                    value={{
                      street: formData.address.street,
                      city: formData.address.city,
                      postalCode: formData.address.postalCode,
                      country: formData.address.country,
                    }}
                    onChange={(address: AddressData) => {
                      setFormData({
                        ...formData,
                        address: {
                          street: address.street,
                          city: address.city,
                          postalCode: address.postalCode,
                          country: address.country,
                        },
                      });
                    }}
                    disabled={isLoading}
                    required={false}
                  />
                  {/* Display address validation errors */}
                  {(validationErrors['address.street'] || 
                    validationErrors['address.city'] || 
                    validationErrors['address.postalCode'] || 
                    validationErrors['address.country']) && (
                    <div className="mt-2 space-y-1">
                      {validationErrors['address.street'] && (
                        <div className="flex items-start gap-1.5">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
                          <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{validationErrors['address.street']}</p>
                        </div>
                      )}
                      {validationErrors['address.city'] && (
                        <div className="flex items-start gap-1.5">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
                          <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{validationErrors['address.city']}</p>
                        </div>
                      )}
                      {validationErrors['address.postalCode'] && (
                        <div className="flex items-start gap-1.5">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
                          <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{validationErrors['address.postalCode']}</p>
                        </div>
                      )}
                      {validationErrors['address.country'] && (
                        <div className="flex items-start gap-1.5">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
                          <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{validationErrors['address.country']}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </>
            ) : step === 4 ? (
              <>
                {/* Billing Cycle Toggle */}
                <div className="mb-6 flex justify-center">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-black/10 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
                    <button
                      type="button"
                      onClick={() => {
                        setBillingCycle('monthly');
                        setFormData({ ...formData, billingCycle: 'monthly' });
                      }}
                      className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                        billingCycle === 'monthly'
                          ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-[0_8px_20px_-8px_rgba(139,92,246,0.9)]'
                          : 'text-black/50 hover:text-black/80 dark:text-white/50 dark:hover:text-white/80'
                      }`}
                      disabled={isLoading}
                    >
                      Mensuel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBillingCycle('annual');
                        setFormData({ ...formData, billingCycle: 'annual' });
                      }}
                      className={`flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                        billingCycle === 'annual'
                          ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-[0_8px_20px_-8px_rgba(139,92,246,0.9)]'
                          : 'text-black/50 hover:text-black/80 dark:text-white/50 dark:hover:text-white/80'
                      }`}
                      disabled={isLoading}
                    >
                      Annuel
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          billingCycle === 'annual'
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                        }`}
                      >
                        -17%
                      </span>
                    </button>
                  </div>
                </div>

                {/* Plans Grid */}
                {plansLoading ? (
                  <div className="flex justify-center items-center py-12">
                    <div className="h-10 w-10 animate-spin rounded-full border-2 border-black/10 border-t-violet-500 dark:border-white/10 dark:border-t-violet-400" />
                  </div>
                ) : plans.length === 0 ? (
                  <div className="py-12 text-center text-sm text-black/40 dark:text-white/40">
                    Aucun plan disponible pour le moment.
                  </div>
                ) : (
                  <>
                    {validationErrors.planId && (
                      <div className="mb-4 flex items-start gap-1.5">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
                        <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{validationErrors.planId}</p>
                      </div>
                    )}
                    <div className="max-h-96 space-y-4 overflow-y-auto pr-1">
                    {plans.map((plan) => {
                      const price = billingCycle === 'monthly' ? plan.price_monthly : plan.price_annual;
                      const isSelected = formData.planId === plan.id;
                      
                      // Slug-based feature display
                      const getPlanDisplay = (slug: string) => {
                        switch (slug) {
                          case 'free':
                            return {
                              badge: { text: 'Gratuit', color: 'bg-emerald-500' },
                              isPopular: false,
                              priceDisplay: 'Gratuit',
                              subtitle: '7 jours d\'essai gratuit — accès complet',
                              features: [
                                { icon: '✅', text: 'Accès complet à la plateforme' },
                                { icon: '✅', text: 'Toutes les fonctionnalités' },
                                { icon: '⏱', text: 'Durée: 7 jours' },
                                { icon: '❌', text: 'IA non incluse' },
                              ]
                            };
                          case 'standard':
                            return {
                              badge: { text: 'Standard', color: 'bg-sky-500' },
                              isPopular: false,
                              priceDisplay: `${Number(price).toFixed(0)} TND`,
                              subtitle: 'Pour les petites entreprises',
                              features: [
                                { icon: '✅', text: 'Accès complet à la plateforme' },
                                { icon: '✅', text: 'Toutes les fonctionnalités' },
                                { icon: '❌', text: 'IA non incluse' },
                              ]
                            };
                          case 'premium':
                            return {
                              badge: { text: 'Premium', color: 'bg-gradient-to-r from-violet-500 to-fuchsia-500' },
                              isPopular: true,
                              priceDisplay: `${Number(price).toFixed(0)} TND`,
                              subtitle: 'Pour les entreprises avancées',
                              features: [
                                { icon: '✅', text: 'Accès complet à la plateforme' },
                                { icon: '✅', text: 'Toutes les fonctionnalités' },
                                { icon: '✅', text: 'IA illimitée incluse' },
                              ]
                            };
                          default:
                            // Fallback for unknown plans
                            return {
                              badge: { text: plan.name, color: 'bg-gray-500' },
                              isPopular: false,
                              priceDisplay: `${Number(price).toFixed(0)} TND`,
                              subtitle: '',
                              features: Array.isArray(plan.features) ? plan.features.map((f: string) => ({ icon: '✅', text: f })) : []
                            };
                        }
                      };

                      const planDisplay = getPlanDisplay(plan.slug);

                      return (
                        <div
                          key={plan.id}
                          onClick={() => setFormData({ ...formData, planId: plan.id })}
                          className={`relative cursor-pointer rounded-2xl border p-5 transition-all ${
                            isSelected
                              ? 'border-violet-500/70 bg-violet-50 shadow-[0_0_0_1px_rgba(139,92,246,0.25),0_24px_60px_-32px_rgba(139,92,246,0.5)] dark:border-violet-400/60 dark:bg-violet-500/[0.08] dark:shadow-[0_0_0_1px_rgba(167,139,250,0.35),0_24px_60px_-32px_rgba(139,92,246,0.8)]'
                              : 'border-black/[0.08] bg-white shadow-sm hover:border-violet-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.04]'
                          } ${planDisplay.isPopular ? 'ring-1 ring-fuchsia-500/40 dark:ring-fuchsia-400/40' : ''}`}
                        >
                          {planDisplay.isPopular && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-fuchsia-600/30">
                              Recommandé
                            </div>
                          )}
                          
                          <div className="mb-4 flex items-start justify-between">
                            <div>
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                                <span className={`${planDisplay.badge.color} rounded-full px-2 py-0.5 text-[10px] font-bold text-white`}>
                                  {planDisplay.badge.text}
                                </span>
                              </div>
                              {planDisplay.subtitle && (
                                <p className="mb-2 text-xs text-black/40 dark:text-white/40">{planDisplay.subtitle}</p>
                              )}
                              <div className="mt-2">
                                {plan.slug === 'free' ? (
                                  <span className="font-display text-3xl font-semibold text-emerald-600 dark:text-emerald-300">
                                    {planDisplay.priceDisplay}
                                  </span>
                                ) : (
                                  <>
                                    <span className="text-gradient font-display text-3xl font-semibold">
                                      {planDisplay.priceDisplay}
                                    </span>
                                    <span className="ml-1 text-xs text-black/35 dark:text-white/35">
                                      /{billingCycle === 'monthly' ? 'mois' : 'an'}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                            <div
                              className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                                isSelected
                                  ? 'border-transparent bg-gradient-to-br from-violet-500 to-fuchsia-500'
                                  : 'border-black/20 bg-white dark:border-white/20 dark:bg-white/[0.02]'
                              }`}
                            >
                              {isSelected && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                            </div>
                          </div>

                          <ul className="space-y-2">
                            {planDisplay.features.map((feature, i) => (
                              <li key={i} className="flex items-center gap-2.5 text-xs text-black/60 dark:text-white/55">
                                {feature.icon === '✅' ? (
                                  <CheckCircle className="h-4 w-4 flex-shrink-0 text-emerald-500 dark:text-emerald-400" />
                                ) : feature.icon === '❌' ? (
                                  <XCircle className="h-4 w-4 flex-shrink-0 text-black/25 dark:text-white/25" />
                                ) : (
                                  <Clock className="h-4 w-4 flex-shrink-0 text-amber-500 dark:text-amber-300" />
                                )}
                                <span>{feature.text}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                    </div>
                  </>
                )}

                <div>
                  <div className="flex items-start gap-3">
                    <label className="group mt-0.5 flex cursor-pointer items-center">
                      <input
                        type="checkbox"
                        id="terms"
                        name="acceptTerms"
                        checked={formData.acceptTerms}
                        onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                        className="peer sr-only"
                        disabled={isLoading}
                      />
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded border transition-all peer-checked:border-transparent peer-checked:bg-gradient-to-br peer-checked:from-violet-500 peer-checked:to-fuchsia-500 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-400/50 peer-checked:[&>svg]:opacity-100 ${
                          validationErrors.acceptTerms
                            ? 'border-rose-400/60 bg-rose-500/[0.06]'
                            : 'border-black/20 bg-white dark:border-white/20 dark:bg-white/[0.03]'
                        }`}
                      >
                        <Check className="h-3 w-3 text-white opacity-0 transition-opacity" strokeWidth={3} />
                      </span>
                    </label>
                    <label htmlFor="terms" className="text-sm leading-relaxed text-black/55 dark:text-white/55">
                      J'accepte les{' '}
                      <a href="#" className="text-violet-600 hover:underline dark:text-violet-300">Conditions d'utilisation</a>
                      {' '}et la{' '}
                      <a href="#" className="text-violet-600 hover:underline dark:text-violet-300">Politique de confidentialité</a>
                    </label>
                  </div>
                  {validationErrors.acceptTerms && (
                    <div className="mt-1.5 flex items-start gap-1.5">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500 dark:text-rose-400" />
                      <p className="text-xs font-medium text-rose-600 dark:text-rose-300">{validationErrors.acceptTerms}</p>
                    </div>
                  )}
                </div>
              </>
            ) : null}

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
                    Création en cours...
                  </>
                ) : (
                  <>
                    {step < 4 ? 'Continuer' : 'Créer mon compte'}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </span>
            </button>

            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                disabled={isLoading}
                className="w-full rounded-xl border border-black/10 py-3 text-sm font-medium text-black/55 transition-colors hover:bg-black/[0.03] hover:text-black/80 disabled:opacity-50 dark:border-white/10 dark:text-white/55 dark:hover:bg-white/[0.04] dark:hover:text-white/80"
              >
                Retour
              </button>
            )}
          </form>

          <p className="mt-8 text-center text-sm text-black/45 dark:text-white/45">
            Déjà un compte ?{' '}
            <Link to="/login" className="font-semibold text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200">
              Se connecter
            </Link>
          </p>
        </div>
      </main>

      {/* Right — onboarding showcase */}
      <aside className="relative z-10 hidden border-l border-black/[0.06] lg:block lg:w-[46%] xl:w-[48%] dark:border-white/[0.06]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-10 xl:px-14">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-violet-400/20 blur-[110px] dark:bg-violet-600/15" />
            <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-fuchsia-400/15 blur-[100px] dark:bg-fuchsia-600/10" />
            <div className="noise absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" />
          </div>

          <div className="relative w-full max-w-md">
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              Onboarding → production
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight xl:text-4xl">
              De l'inscription,
              <span className="block text-gradient">à votre premier devis.</span>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-black/50 dark:text-white/45">
              Un parcours guidé en quatre étapes — votre espace est prêt à facturer en quelques
              minutes.
            </p>

            {/* Activation checklist */}
            <div className="relative mt-8">
              <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/85 p-5 shadow-[0_30px_80px_-40px_rgba(88,28,135,0.35)] backdrop-blur dark:border-white/10 dark:bg-[#0B0B11]/90 dark:shadow-[0_40px_100px_-40px_rgba(139,92,246,0.55)]">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/40 dark:text-white/40">
                    Checklist d'activation
                  </p>
                  <span className="rounded-md border border-black/[0.06] bg-black/[0.03] px-2 py-0.5 font-mono text-[9px] text-black/50 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-white/50">
                    {step}/4
                  </span>
                </div>

                <div className="mt-4 space-y-1">
                  {ASIDE_STEPS.map((s) => {
                    const done = step > s.n;
                    const active = step === s.n;
                    return (
                      <div
                        key={s.n}
                        className={`flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors ${
                          active ? 'bg-black/[0.04] dark:bg-white/[0.05]' : ''
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border transition-all ${
                            done
                              ? 'border-transparent bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white'
                              : active
                              ? 'border-violet-500/40 bg-violet-500/10 text-violet-600 dark:border-violet-400/40 dark:text-violet-300'
                              : 'border-black/10 bg-black/[0.02] text-black/30 dark:border-white/10 dark:bg-white/[0.02] dark:text-white/30'
                          }`}
                        >
                          {done ? (
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          ) : (
                            <s.icon className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <div className="flex-1">
                          <p
                            className={`text-xs font-medium ${
                              done || active ? 'text-black/80 dark:text-white/85' : 'text-black/45 dark:text-white/45'
                            }`}
                          >
                            {s.label}
                          </p>
                          <p className="text-[10px] text-black/35 dark:text-white/30">{s.desc}</p>
                        </div>
                        {active && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500 dark:bg-violet-400" />}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 dark:border-emerald-400/15 dark:bg-emerald-400/[0.06]">
                  <Sparkles className="h-3.5 w-3.5 flex-shrink-0 text-emerald-600 dark:text-emerald-300" />
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-200/90">
                    Essai gratuit 14 jours · sans carte bancaire
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 shadow-xl dark:border-white/10 dark:bg-[#0E0E15]">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />
                <span className="font-mono text-[10px] text-black/60 dark:text-white/60">
                  Données hébergées en Tunisie
                </span>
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
        </div>
      </aside>
    </div>
  );
}
