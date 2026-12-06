import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  History,
  KeyRound,
  Layers,
  Lock,
  Menu,
  Package,
  Receipt,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
  Users,
  Wallet,
  Warehouse,
  X,
  Zap,
} from 'lucide-react';
import { plansApi } from '../../api/plans.api';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../hooks/useTheme';

/* ────────────────────────────── Data ────────────────────────────── */

const NAV_LINKS = [
  { id: 'modules', label: 'Product' },
  { id: 'workflow', label: 'How it works' },
  { id: 'ai', label: 'AI' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
];

const TICKER = [
  'Sales',
  'Purchasing',
  'Inventory',
  'Treasury',
  'Payroll',
  'Reporting',
  'AI assistant',
  'Client portals',
  'Supplier portals',
];

type BentoKind =
  | 'sales'
  | 'purchases'
  | 'inventory'
  | 'treasury'
  | 'reports'
  | 'ai'
  | 'portals';

const BENTO: {
  kind: BentoKind;
  span: string;
  icon: typeof ShoppingCart;
  tag: string;
  title: string;
  description: string;
}[] = [
  {
    kind: 'sales',
    span: 'md:col-span-7',
    icon: ShoppingCart,
    tag: 'Quote → cash',
    title: 'Sales & invoicing',
    description:
      'Quotes, sales orders, delivery notes and invoices in one continuous flow — with recurring billing built in.',
  },
  {
    kind: 'purchases',
    span: 'md:col-span-5',
    icon: Truck,
    tag: 'Spend control',
    title: 'Purchasing & suppliers',
    description:
      'Purchase orders, goods receipts, three-way matching and supplier scoring that keeps spend honest.',
  },
  {
    kind: 'inventory',
    span: 'md:col-span-4',
    icon: Warehouse,
    tag: 'Stock',
    title: 'Inventory',
    description: 'Live quantities per warehouse, movement history and low-stock alerts.',
  },
  {
    kind: 'treasury',
    span: 'md:col-span-4',
    icon: Wallet,
    tag: 'Cash',
    title: 'Treasury',
    description: 'Accounts, expenses, payment schedules and salaries in a single cash view.',
  },
  {
    kind: 'reports',
    span: 'md:col-span-4',
    icon: BarChart3,
    tag: 'Numbers',
    title: 'Reporting',
    description: 'Real-time dashboards and audit-ready exports to PDF and Excel.',
  },
  {
    kind: 'ai',
    span: 'md:col-span-7',
    icon: Bot,
    tag: 'Intelligence',
    title: 'AI that knows your business',
    description:
      'Ask questions in plain language. Get forecasts, pricing suggestions and supplier recommendations.',
  },
  {
    kind: 'portals',
    span: 'md:col-span-5',
    icon: Store,
    tag: 'Outside the walls',
    title: 'Portals for clients & suppliers',
    description:
      'Share quotes, orders and statements with partners — without paying for extra seats.',
  },
];

const WORKFLOW = [
  {
    index: '01',
    title: 'Create your workspace',
    text: 'Tell us about the business and choose a plan. It takes minutes.',
    icon: Layers,
  },
  {
    index: '02',
    title: 'Get reviewed & approved',
    text: 'We verify the workspace, then send a secure activation link.',
    icon: ShieldBadge,
  },
  {
    index: '03',
    title: 'Invite the team',
    text: 'Owners, admins, accountants and members — each with exact permissions.',
    icon: Users,
  },
  {
    index: '04',
    title: 'Start operating',
    text: 'Sell, purchase, stock, pay and report — all from one place.',
    icon: Zap,
  },
];

const SECURITY = [
  {
    icon: KeyRound,
    title: 'Granular permissions',
    text: 'Role-based access down to individual actions.',
  },
  {
    icon: History,
    title: 'Full audit trail',
    text: 'Every critical change is recorded and traceable.',
  },
  {
    icon: Lock,
    title: '2FA admin console',
    text: 'Platform administration is protected by TOTP.',
  },
  {
    icon: Package,
    title: 'Isolated data',
    text: 'Each business keeps its own clean, separated workspace.',
  },
];

const FAQ = [
  {
    q: 'Is there a free plan?',
    a: 'Yes. The Free plan covers core invoicing and a small team, so you can explore the platform before upgrading.',
  },
  {
    q: 'How does approval work?',
    a: 'After registration our team reviews your workspace. Once approved you receive an activation email with a payment link, and the account becomes active as soon as the subscription is paid.',
  },
  {
    q: 'Can I manage multiple businesses?',
    a: 'Your plan defines how many businesses and users you can manage. Each business has isolated data, stock and documents.',
  },
  {
    q: 'What about roles and permissions?',
    a: 'Invite your team with roles such as business owner, admin, accountant or member, and fine-tune what each one can see and do.',
  },
  {
    q: 'Can I export my data?',
    a: 'Invoices, statements, stock reports and dashboards export to PDF or Excel whenever you need them.',
  },
];

const PLAN_DISPLAY: Record<
  string,
  { tagline: string; features: string[]; popular?: boolean }
> = {
  free: {
    tagline: 'To get moving',
    features: ['Core invoicing & clients', 'Basic dashboard', 'Up to 5 users', 'Community support'],
  },
  standard: {
    tagline: 'For growing teams',
    features: [
      'Full sales & purchasing',
      'Inventory & warehouses',
      'Treasury & reports',
      'Email support',
    ],
  },
  premium: {
    tagline: 'For scaling businesses',
    features: [
      'Everything in Standard',
      'AI assistant & forecasting',
      'Supplier intelligence',
      'Priority support',
    ],
    popular: true,
  },
};

/* ──────────────────────────── Helpers ──────────────────────────── */

function ShieldBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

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

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-black/40 dark:text-white/40">
      <span className="text-violet-600 dark:text-violet-300">{index}</span>
      <span className="h-px w-8 bg-black/15 dark:bg-white/15" />
      {children}
    </p>
  );
}

function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]:not(.revealed)'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function useSpotlight() {
  return (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
}

/* ─────────────────────── Bento mini-visuals ─────────────────────── */

function BentoVisual({ kind }: { kind: BentoKind }) {
  switch (kind) {
    case 'sales':
      return (
        <div className="mt-6 overflow-hidden rounded-xl border border-black/[0.06] bg-[#F7F5FC] font-mono dark:border-white/10 dark:bg-[#0B0B11]">
          <div className="flex items-center justify-between border-b border-black/5 px-3 py-2 text-[10px] uppercase tracking-wider text-black/30 dark:border-white/5 dark:text-white/30">
            <span>Invoices</span>
            <span>This month</span>
          </div>
          {[
            { id: 'INV-2041', client: 'Client Alpha', amount: '2,450', status: 'Paid' },
            { id: 'INV-2040', client: 'Atlas SARL', amount: '890', status: 'Sent' },
            { id: 'INV-2039', client: 'Nova Studio', amount: '4,120', status: 'Paid' },
          ].map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between border-b border-black/5 px-3 py-2 text-[11px] last:border-0 dark:border-white/5"
            >
              <span className="w-16 text-black/35 dark:text-white/35">{row.id}</span>
              <span className="flex-1 truncate text-black/60 dark:text-white/60">{row.client}</span>
              <span className="mr-3 text-black/80 dark:text-white/80">{row.amount} TND</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[9px] ${
                  row.status === 'Paid'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300'
                    : 'bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300'
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      );

    case 'purchases':
      return (
        <div className="mt-6 rounded-xl border border-black/[0.06] bg-[#F7F5FC] p-4 dark:border-white/10 dark:bg-[#0B0B11]">
          <div className="flex items-center justify-between font-mono text-[10px] text-black/40 dark:text-white/40">
            {['PO', 'Receipt', 'Invoice'].map((stage, i) => (
              <div key={stage} className="flex flex-1 items-center">
                <span className="flex items-center gap-1.5 rounded-md border border-black/10 bg-white px-2 py-1 dark:border-white/10 dark:bg-white/[0.03]">
                  <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  {stage}
                </span>
                {i < 2 && (
                  <span className="mx-1.5 h-px flex-1 bg-gradient-to-r from-black/15 to-black/5 dark:from-white/20 dark:to-white/5" />
                )}
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
            ● Three-way match complete
          </p>
        </div>
      );

    case 'inventory':
      return (
        <div className="mt-6 rounded-xl border border-black/[0.06] bg-[#F7F5FC] p-4 dark:border-white/10 dark:bg-[#0B0B11]">
          <div className="flex h-20 items-end gap-1.5">
            {[34, 52, 40, 68, 46, 60, 38, 74, 50, 64, 44, 80].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-sm ${
                  i === 11
                    ? 'bg-gradient-to-t from-fuchsia-500 to-violet-400'
                    : 'bg-black/10 dark:bg-white/15'
                }`}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-amber-600 dark:text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
            Paper A4 · 12 left
          </div>
        </div>
      );

    case 'treasury':
      return (
        <div className="relative mt-6 overflow-hidden rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 p-4 shadow-[0_18px_40px_-20px_rgba(139,92,246,0.6)] dark:shadow-none">
          <div className="noise pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light" aria-hidden="true" />
          <p className="relative font-mono text-[10px] uppercase tracking-wider text-white/70">Cash position</p>
          <p className="relative mt-1 font-display text-2xl font-semibold text-white">142,860 TND</p>
          <div className="relative mt-3 flex items-center justify-between font-mono text-[10px] text-white/75">
            <span>•••• 4821</span>
            <span>+8.2%</span>
          </div>
        </div>
      );

    case 'reports':
      return (
        <div className="mt-6 rounded-xl border border-black/[0.06] bg-[#F7F5FC] p-4 dark:border-white/10 dark:bg-[#0B0B11]">
          <svg viewBox="0 0 200 48" className="h-12 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="bento-spark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,38 C20,34 34,22 52,24 C70,26 82,36 100,30 C118,24 130,12 150,15 C170,18 184,8 200,6 L200,48 L0,48 Z"
              fill="url(#bento-spark)"
            />
            <path
              d="M0,38 C20,34 34,22 52,24 C70,26 82,36 100,30 C118,24 130,12 150,15 C170,18 184,8 200,6"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-2 flex gap-1.5 font-mono text-[9px] text-black/40 dark:text-white/40">
            {['P&L', 'Stock', 'Taxes'].map((chip) => (
              <span
                key={chip}
                className="rounded border border-black/10 px-1.5 py-0.5 dark:border-white/10"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="mt-6 space-y-2 rounded-xl border border-black/[0.06] bg-[#F7F5FC] p-3 dark:border-white/10 dark:bg-[#0B0B11]">
          <p className="ml-auto w-fit rounded-lg rounded-br-sm bg-violet-500/10 px-2.5 py-1.5 text-[11px] text-violet-800 dark:bg-violet-500/20 dark:text-violet-100">
            What runs out next month?
          </p>
          <p className="w-fit rounded-lg rounded-bl-sm bg-black/[0.04] px-2.5 py-1.5 text-[11px] text-black/70 dark:bg-white/[0.06] dark:text-white/70">
            Paper A4 in ~18 days. Suggested order: 120 units from your top supplier.
          </p>
        </div>
      );

    case 'portals':
      return (
        <div className="mt-6 space-y-2">
          {['Client portal', 'Supplier portal'].map((portal) => (
            <div
              key={portal}
              className="flex items-center justify-between rounded-lg border border-black/10 bg-white px-3 py-2 text-[11px] text-black/60 shadow-sm dark:border-white/10 dark:bg-[#0B0B11] dark:text-white/60 dark:shadow-none"
            >
              <span className="flex items-center gap-2">
                <ArrowUpRight className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" />
                {portal}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-black/25 dark:text-white/25">
                No seat
              </span>
            </div>
          ))}
        </div>
      );
  }
}

/* ───────────────────────────── Page ───────────────────────────── */

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [plans, setPlans] = useState<any[]>([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const { theme, toggleTheme } = useTheme();

  const spotlight = useSpotlight();
  useReveal([plansLoading]);

  useEffect(() => {
    document.body.classList.toggle('landing-dark', theme === 'dark');
    return () => document.body.classList.remove('landing-dark');
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    plansApi
      .getPublicPlans()
      .then(setPlans)
      .catch((error) => console.error('Error fetching plans:', error))
      .finally(() => setPlansLoading(false));
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F7F5FC] font-sans text-[#0E0E16] antialiased transition-colors duration-300 selection:bg-violet-500/25 selection:text-[#0E0E16] dark:bg-[#060609] dark:text-white dark:selection:bg-violet-500/30 dark:selection:text-white">
      {/* Ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-violet-400/20 blur-[140px] dark:bg-violet-600/15" />
        <div className="absolute right-[-10%] top-[30%] h-[26rem] w-[26rem] rounded-full bg-fuchsia-400/15 blur-[120px] dark:bg-fuchsia-600/10" />
        <div
          className="absolute inset-0 opacity-[0.4] dark:hidden"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(24,16,48,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,16,48,0.05) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, black 40%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 50% at 50% 0%, black 40%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden opacity-[0.25] dark:block"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, black 40%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 50% at 50% 0%, black 40%, transparent 100%)',
          }}
        />
        <div className="noise absolute inset-0 opacity-[0.02] dark:opacity-[0.035]" />
      </div>

      {/* ── Nav ─────────────────────────────────────────────── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-black/[0.06] bg-white/70 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#060609]/75'
            : ''
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" aria-label="NovEntra home">
            <Logo />
            <span className="font-display text-lg font-semibold tracking-tight">NovEntra</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-black/60 transition-colors hover:bg-black/5 hover:text-black dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />

            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-black/70 transition-colors hover:text-black dark:text-white/70 dark:hover:text-white"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#0E0E16] px-4 py-2 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-black dark:bg-white dark:text-[#060609] dark:hover:bg-violet-100"
              >
                Start free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <button
              className="rounded-lg p-2 text-black/80 lg:hidden dark:text-white/80"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-black/[0.06] bg-white/95 px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden dark:border-white/[0.06] dark:bg-[#08080D]/95">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-black/70 hover:bg-black/5 hover:text-black dark:text-white/70 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {link.label}
              </button>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                to="/login"
                className="rounded-lg border border-black/10 px-4 py-2.5 text-center text-sm font-medium text-black/80 dark:border-white/10 dark:text-white/80"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#0E0E16] px-4 py-2.5 text-center text-sm font-semibold text-white dark:bg-white dark:text-[#060609]"
              >
                Start free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ── Hero ────────────────────────────────────────────── */}
      <main className="relative z-10">
        <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pt-40 lg:px-8">
          <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[30rem] w-[52rem] -translate-x-1/2">
            <div className="animate-aurora h-full w-full rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,rgba(139,92,246,0.18),rgba(217,70,239,0.12),rgba(99,102,241,0.18),rgba(139,92,246,0.18))] blur-[90px]" />
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-black/60 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/60">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 dark:bg-emerald-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                </span>
                Business operating system
              </div>

              <h1 className="mt-7 font-display text-[2.7rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.15rem]">
                Run the whole business.
                <span className="mt-2 block text-gradient">Not twelve tabs.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-black/55 sm:text-lg dark:text-white/55">
                Sales, purchasing, inventory, treasury and payroll — unified in one real-time
                system, with an AI that tells you what happens next.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/register"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 px-6 py-3.5 text-base font-semibold text-white shadow-[0_20px_50px_-16px_rgba(139,92,246,0.75)] transition-all hover:-translate-y-0.5 hover:shadow-[0_26px_60px_-16px_rgba(217,70,239,0.85)] dark:bg-white dark:bg-none dark:text-[#060609] dark:shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)] dark:hover:bg-violet-50"
                >
                  Start free — 14 days
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <button
                  onClick={() => scrollTo('modules')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white/70 px-6 py-3.5 text-base font-semibold text-black/80 transition-all hover:border-black/20 hover:bg-white dark:border-white/10 dark:bg-white/[0.02] dark:text-white/85 dark:hover:border-white/20 dark:hover:bg-white/[0.05]"
                >
                  Explore the stack
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-black/35 dark:text-white/35">
                {['NO CREDIT CARD', 'SETUP IN MINUTES', 'CANCEL ANYTIME'].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Product mock */}
            <div className="relative mx-auto w-full max-w-[600px] lg:mx-0 lg:max-w-none">
              <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(139,92,246,0.25),transparent)] blur-2xl" />

              <div className="transition-transform duration-700 lg:[transform:perspective(1600px)_rotateY(-7deg)_rotateX(2.5deg)] lg:hover:[transform:perspective(1600px)_rotateY(0deg)_rotateX(0deg)]">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B11]/95 text-white shadow-[0_50px_120px_-30px_rgba(124,58,237,0.45)] backdrop-blur">
                  <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <div className="mx-auto flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-white/35">
                      <Lock className="h-2.5 w-2.5" />
                      app.noventra.com
                    </div>
                    <span className="flex items-center gap-1.5 rounded-md bg-emerald-400/10 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                      Live
                    </span>
                  </div>

                  <div className="flex">
                    <aside className="hidden w-36 shrink-0 border-r border-white/[0.06] bg-black/20 p-3 sm:block">
                      <div className="mb-4 flex items-center gap-2 px-1">
                        <Logo />
                        <span className="font-display text-xs font-semibold">NovEntra</span>
                      </div>
                      {[
                        { icon: BarChart3, label: 'Overview', active: true },
                        { icon: ShoppingCart, label: 'Sales' },
                        { icon: Truck, label: 'Purchases' },
                        { icon: Warehouse, label: 'Stock' },
                        { icon: Wallet, label: 'Treasury' },
                        { icon: Users, label: 'Team' },
                      ].map(({ icon: Icon, label, active }) => (
                        <div
                          key={label}
                          className={`mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${
                            active
                              ? 'bg-gradient-to-r from-violet-500/20 to-transparent text-white ring-1 ring-inset ring-violet-400/20'
                              : 'text-white/40'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {label}
                        </div>
                      ))}
                    </aside>

                    <div className="min-w-0 flex-1 p-3.5 sm:p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <div>
                          <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                            Overview
                          </p>
                          <p className="font-display text-sm font-semibold">Command center</p>
                        </div>
                        <span className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1 font-mono text-[9px] text-white/40">
                          This month
                        </span>
                      </div>

                      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {[
                          { label: 'Revenue', value: '187.2k', delta: '+12.5%', up: true },
                          { label: 'Receivables', value: '34.8k', delta: '+3', up: true },
                          { label: 'Low stock', value: '6', delta: 'Action', up: false },
                          { label: 'Team', value: '18', delta: 'Active', up: true },
                        ].map((kpi) => (
                          <div
                            key={kpi.label}
                            className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2"
                          >
                            <p className="font-mono text-[8px] uppercase tracking-wider text-white/30">
                              {kpi.label}
                            </p>
                            <p className="mt-0.5 font-display text-sm font-semibold">{kpi.value}</p>
                            <p
                              className={`font-mono text-[8px] ${
                                kpi.up ? 'text-emerald-400' : 'text-amber-400'
                              }`}
                            >
                              {kpi.delta}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-lg border border-white/[0.06] bg-black/20 p-3">
                        <div className="mb-2 flex items-center justify-between">
                          <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                            Revenue
                          </p>
                          <p className="font-mono text-[8px] text-white/25">Last 6 months</p>
                        </div>
                        <svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
                          <defs>
                            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
                              <stop offset="55%" stopColor="#d946ef" stopOpacity="0.12" />
                              <stop offset="100%" stopColor="#d946ef" stopOpacity="0" />
                            </linearGradient>
                            <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#a78bfa" />
                              <stop offset="55%" stopColor="#e879f9" />
                              <stop offset="100%" stopColor="#818cf8" />
                            </linearGradient>
                          </defs>
                          {[24, 48, 72].map((y) => (
                            <line
                              key={y}
                              x1="0"
                              y1={y}
                              x2="320"
                              y2={y}
                              stroke="rgba(255,255,255,0.05)"
                              strokeDasharray="3 5"
                            />
                          ))}
                          <path
                            d="M0,78 C28,70 48,48 78,52 C108,56 126,70 156,58 C186,46 204,26 236,32 C268,38 292,18 320,10 L320,96 L0,96 Z"
                            fill="url(#hero-area)"
                          />
                          <path
                            d="M0,78 C28,70 48,48 78,52 C108,56 126,70 156,58 C186,46 204,26 236,32 C268,38 292,18 320,10"
                            fill="none"
                            stroke="url(#hero-line)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <circle cx="320" cy="10" r="3" fill="#e879f9" />
                        </svg>
                      </div>

                      <div className="mt-2.5 space-y-1.5">
                        {[
                          { label: 'Payment received · Client Alpha', value: '+2,450 TND', accent: true },
                          { label: 'PO #1042 approved', value: 'Purchasing', accent: false },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between rounded-md border border-white/[0.04] bg-white/[0.02] px-2 py-1.5"
                          >
                            <span className="text-[10px] text-white/45">{row.label}</span>
                            <span
                              className={`font-mono text-[9px] ${
                                row.accent ? 'text-emerald-300' : 'text-white/35'
                              }`}
                            >
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -right-3 top-24 hidden items-center gap-2.5 rounded-xl border border-white/10 bg-[#0E0E15]/90 px-3.5 py-2.5 shadow-2xl backdrop-blur md:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/10">
                  <Receipt className="h-3.5 w-3.5 text-emerald-300" />
                </span>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-white/35">
                    Invoice paid
                  </p>
                  <p className="text-[11px] font-semibold text-white">INV-2041 · 2,450 TND</p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 hidden items-center gap-2.5 rounded-xl border border-white/10 bg-[#0E0E15]/90 px-3.5 py-2.5 shadow-2xl backdrop-blur md:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-400/10">
                  <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                </span>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-white/35">
                    AI suggestion
                  </p>
                  <p className="text-[11px] font-semibold text-white">Reorder Paper A4 · 120 units</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Ticker ─────────────────────────────────────────── */}
        <div className="relative overflow-hidden border-y border-black/[0.06] bg-white/40 py-4 dark:border-white/[0.06] dark:bg-white/[0.02]">
          <div className="animate-marquee flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {TICKER.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center gap-6 pr-6 font-mono text-[11px] uppercase tracking-[0.25em] text-black/30 dark:text-white/30"
                  >
                    {item}
                    <span className="text-violet-500/50 dark:text-violet-400/50">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Bento / Product ───────────────────────────────── */}
        <section id="modules" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl" data-reveal>
              <SectionLabel index="01">The stack</SectionLabel>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                Your stack, collapsed
                <span className="text-black/35 dark:text-white/35"> into one.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-black/50 sm:text-lg dark:text-white/50">
                Stop paying for twelve disconnected tools. Every module shares the same data,
                the same permissions and the same source of truth.
              </p>
            </div>

            <div className="mt-12 grid gap-3.5 md:grid-cols-12">
              {BENTO.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.kind}
                    data-reveal
                    onMouseMove={spotlight}
                    className={`spotlight group relative flex flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm transition-colors hover:border-violet-300 dark:border-white/[0.08] dark:bg-white/[0.025] dark:shadow-none dark:hover:border-white/[0.16] ${card.span}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] bg-violet-500/[0.06] text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-violet-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/25 dark:text-white/25">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold">{card.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-black/45 dark:text-white/45">
                      {card.description}
                    </p>
                    <div className="mt-auto">
                      <BentoVisual kind={card.kind} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Workflow ───────────────────────────────────────── */}
        <section
          id="workflow"
          className="relative scroll-mt-20 border-y border-black/[0.06] bg-white/40 px-4 py-24 dark:border-white/[0.06] dark:bg-white/[0.015] sm:px-6 sm:py-28 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between" data-reveal>
              <div className="max-w-xl">
                <SectionLabel index="02">Onboarding</SectionLabel>
                <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                  Live in an afternoon.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-black/45 dark:text-white/45">
                A guided path from first login to your first invoice — no consultants, no
                six-week rollout.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.index} data-reveal className="relative pt-8">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-black/20 via-black/10 to-transparent dark:from-white/20 dark:via-white/10" />
                    <span className="absolute left-0 top-0 h-2 w-2 -translate-y-1/2 rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.8)] dark:bg-violet-400 dark:shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
                    <p className="font-mono text-xs tracking-[0.2em] text-black/25 dark:text-white/25">{step.index}</p>
                    <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] bg-white text-violet-600 shadow-sm dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-violet-300 dark:shadow-none">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-black/45 dark:text-white/45">{step.text}</p>
                    {i === WORKFLOW.length - 1 && (
                      <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Operating
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── AI ─────────────────────────────────────────────── */}
        <section id="ai" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-7xl" data-reveal>
            <div className="rounded-3xl bg-gradient-to-r from-violet-500/50 via-fuchsia-500/30 to-indigo-500/50 p-px shadow-[0_30px_120px_-40px_rgba(217,70,239,0.5)]">
              <div className="grid gap-10 rounded-[calc(1.5rem-1px)] bg-white p-7 dark:bg-[#08080D] sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-12">
                <div>
                  <SectionLabel index="03">Intelligence</SectionLabel>
                  <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                    Ask your business
                    <span className="block text-gradient">a real question.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-black/50 dark:text-white/50">
                    The assistant is grounded in your sales, stock and suppliers — so the answers
                    are specific, not generic.
                  </p>

                  <ul className="mt-7 space-y-4">
                    {[
                      {
                        title: 'Demand & sales forecasting',
                        text: 'Know what to reorder before you run out.',
                      },
                      {
                        title: 'AI pricing suggestions',
                        text: 'Margins protected by recommended selling prices.',
                      },
                      {
                        title: 'Supplier intelligence',
                        text: 'Rank suppliers by price, reliability and delivery.',
                      },
                    ].map((item) => (
                      <li key={item.title} className="flex gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-violet-500/[0.06] text-violet-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                          <Bot className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-black/85 dark:text-white/90">{item.title}</p>
                          <p className="text-sm text-black/45 dark:text-white/40">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-black/[0.08] bg-white p-4 text-[#0E0E16] shadow-[0_30px_80px_-40px_rgba(88,28,135,0.3)] backdrop-blur dark:border-white/10 dark:bg-[#0B0B11] dark:text-white dark:shadow-[0_30px_80px_-40px_rgba(88,28,135,0.5)]">
                  <div className="mb-4 flex items-center gap-2.5 border-b border-black/[0.06] pb-3 dark:border-white/[0.06]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
                      <Sparkles className="h-4 w-4 text-white" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">NovEntra AI</p>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                        ● Connected to workspace
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-r from-violet-500 to-indigo-500 px-3.5 py-2.5 text-sm text-white">
                      Which products will run out next month?
                    </p>
                    <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-black/[0.04] px-3.5 py-2.5 text-sm leading-relaxed text-black/70 dark:bg-white/[0.06] dark:text-white/70">
                      Based on 90 days of sales, <span className="font-semibold text-black dark:text-white">Paper A4</span>{' '}
                      and <span className="font-semibold text-black dark:text-white">Toner HP 26A</span> will run out
                      in ~18 days. Suggested order: 120 and 40 units.
                    </p>
                    <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-2.5 text-sm text-black/75 dark:border-emerald-400/20 dark:bg-emerald-400/[0.06] dark:text-white/75">
                      <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                        Suggested action
                      </span>
                      Create a PO with Supplier Atlas — score 92/100.
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-black/10 bg-[#F7F5FC] px-3 py-2.5 text-xs text-black/30 dark:border-white/10 dark:bg-black/30 dark:text-white/30">
                    Ask anything about your business…
                    <span className="rounded-md bg-black/[0.06] px-2 py-0.5 font-mono text-[9px] text-black/50 dark:bg-white/10 dark:text-white/50">
                      AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Security ───────────────────────────────────────── */}
        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-px overflow-hidden rounded-2xl border border-black/[0.06] bg-black/[0.06] dark:border-white/[0.06] dark:bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
              {SECURITY.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} data-reveal className="bg-[#FDFCFE] p-6 dark:bg-[#060609]">
                    <Icon className="h-5 w-5 text-violet-600 dark:text-violet-300" />
                    <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-black/45 dark:text-white/40">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Pricing ────────────────────────────────────────── */}
        <section
          id="pricing"
          className="scroll-mt-20 border-y border-black/[0.06] bg-white/40 px-4 py-24 dark:border-white/[0.06] dark:bg-white/[0.015] sm:px-6 sm:py-28 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center" data-reveal>
              <div className="flex justify-center">
                <SectionLabel index="04">Pricing</SectionLabel>
              </div>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                Honest pricing. No surprises.
              </h2>
              <p className="mt-4 text-base text-black/50 dark:text-white/50">
                Start free. Upgrade when the business asks for more.
              </p>

              <div className="mt-8 inline-flex items-center rounded-xl border border-black/10 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-black/30 dark:shadow-none">
                {(['monthly', 'annual'] as const).map((cycle) => (
                  <button
                    key={cycle}
                    onClick={() => setBillingCycle(cycle)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium capitalize transition-all ${
                      billingCycle === cycle
                        ? 'bg-black/[0.05] text-black shadow-sm dark:bg-white/[0.08] dark:text-white'
                        : 'text-black/40 hover:text-black/70 dark:text-white/40 dark:hover:text-white/70'
                    }`}
                  >
                    {cycle}
                    {cycle === 'annual' && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                        -17%
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12">
              {plansLoading ? (
                <div className="flex justify-center py-20">
                  <div className="h-9 w-9 animate-spin rounded-full border-2 border-black/10 border-t-violet-500 dark:border-white/10 dark:border-t-violet-400" />
                </div>
              ) : plans.length === 0 ? (
                <p className="py-16 text-center text-black/40 dark:text-white/40">No plans available right now.</p>
              ) : (
                <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
                  {plans.map((plan) => {
                    const display = PLAN_DISPLAY[plan.slug] ?? {
                      tagline: 'For your business',
                      features: Array.isArray(plan.features) ? plan.features : [],
                      popular: false,
                    };
                    const price =
                      billingCycle === 'monthly' ? plan.price_monthly : plan.price_annual;
                    const popular = display.popular;

                    return (
                      <div
                        key={plan.id}
                        data-reveal
                        className={
                          popular
                            ? 'rounded-2xl bg-gradient-to-b from-violet-400/80 via-fuchsia-400/60 to-indigo-400/80 p-px shadow-[0_30px_80px_-30px_rgba(139,92,246,0.5)] md:-translate-y-2'
                            : ''
                        }
                      >
                        <div
                          className={`relative flex h-full flex-col rounded-2xl p-7 ${
                            popular
                              ? 'rounded-[calc(1rem-1px)] bg-white dark:bg-[#0B0B11]'
                              : 'border border-black/[0.08] bg-white shadow-sm dark:border-white/[0.08] dark:bg-white/[0.025] dark:shadow-none'
                          }`}
                        >
                          {popular && (
                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-white">
                              Most popular
                            </span>
                          )}

                          <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                          <p className="mt-1 text-sm text-black/40 dark:text-white/40">{display.tagline}</p>

                          <div className="mt-6 flex items-baseline gap-1.5">
                            <span className="font-display text-4xl font-semibold tracking-tight">
                              {Number(price).toLocaleString(undefined, {
                                maximumFractionDigits: 0,
                              })}
                            </span>
                            <span className="font-mono text-[11px] text-black/40 dark:text-white/40">
                              TND / {billingCycle === 'monthly' ? 'mo' : 'yr'}
                            </span>
                          </div>

                          <ul className="my-7 space-y-3">
                            {display.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2.5 text-sm text-black/60 dark:text-white/60"
                              >
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                                {feature}
                              </li>
                            ))}
                          </ul>

                          <Link
                            to="/register"
                            className={`mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                              popular
                                ? 'bg-[#0E0E16] text-white hover:bg-black dark:bg-white dark:text-[#060609] dark:hover:bg-violet-50'
                                : 'border border-black/10 bg-white text-black/80 hover:border-violet-300 hover:bg-violet-50 dark:border-white/10 dark:bg-white/[0.02] dark:text-white/85 dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                            }`}
                          >
                            Start with {plan.name}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────── */}
        <section id="faq" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div data-reveal>
              <SectionLabel index="05">FAQ</SectionLabel>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Questions,
                <span className="block text-black/35 dark:text-white/35">answered.</span>
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-black/45 dark:text-white/45">
                Still curious? Write to{' '}
                <a
                  href="mailto:contact@noventra.com"
                  className="text-violet-600 underline decoration-violet-500/30 underline-offset-4 hover:text-violet-700 dark:text-violet-300 dark:decoration-violet-400/30 dark:hover:text-violet-200"
                >
                  contact@noventra.com
                </a>
                .
              </p>
            </div>

            <div className="space-y-2.5">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  data-reveal
                  className="group rounded-xl border border-black/[0.08] bg-white px-5 py-4 shadow-sm transition-colors open:border-violet-300 open:bg-white dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none dark:open:border-white/[0.14] dark:open:bg-white/[0.035] [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-black/85 sm:text-base dark:text-white/85">
                    {item.q}
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black/10 text-black/50 transition-transform duration-300 group-open:rotate-45 dark:border-white/10 dark:text-white/50">
                      <span className="relative block h-3 w-3">
                        <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-current" />
                        <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-current" />
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-black/45 dark:text-white/45">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────────── */}
        <section className="relative overflow-hidden px-4 pb-28 pt-10 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[26rem] max-w-3xl -translate-y-1/2">
            <div className="animate-aurora h-full w-full rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.28),rgba(217,70,239,0.12),transparent)] blur-3xl" />
          </div>

          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-black/35 dark:text-white/35">
              Ready when you are
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Bring calm to
              <span className="block text-gradient">the numbers.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-black/50 dark:text-white/50">
              One workspace for the whole business — and an AI that keeps you ahead of it.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 px-7 py-3.5 text-base font-semibold text-white shadow-[0_22px_55px_-16px_rgba(139,92,246,0.8)] transition-all hover:-translate-y-0.5 hover:shadow-[0_28px_65px_-16px_rgba(217,70,239,0.9)] dark:bg-white dark:bg-none dark:text-[#060609] dark:shadow-[0_0_50px_-12px_rgba(167,139,250,0.7)] dark:hover:bg-violet-50"
              >
                Start your free trial
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white/70 px-7 py-3.5 text-base font-semibold text-black/80 transition-colors hover:bg-white dark:border-white/10 dark:bg-transparent dark:text-white/80 dark:hover:bg-white/[0.04]"
              >
                Compare plans
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-black/[0.06] px-4 py-14 dark:border-white/[0.06] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <Logo />
                <span className="font-display text-lg font-semibold tracking-tight">NovEntra</span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-black/45 dark:text-white/40">
                The business operating system — sales, purchasing, inventory, treasury, payroll
                and AI in one place.
              </p>
            </div>

            {[
              {
                title: 'Product',
                items: [
                  { label: 'Modules', action: () => scrollTo('modules') },
                  { label: 'AI assistant', action: () => scrollTo('ai') },
                  { label: 'Pricing', action: () => scrollTo('pricing') },
                  { label: 'FAQ', action: () => scrollTo('faq') },
                ],
              },
              {
                title: 'Account',
                items: [
                  { label: 'Sign in', to: '/login' },
                  { label: 'Create account', to: '/register' },
                  { label: 'Manage subscription', to: '/subscription-manage' },
                ],
              },
              {
                title: 'Partners',
                items: [
                  { label: 'Client portal', to: '/portal' },
                  { label: 'Supplier portal', to: '/supplier-portal' },
                  { label: 'Contact', href: 'mailto:contact@noventra.com' },
                ],
              },
            ].map((column) => (
              <div key={column.title}>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/30 dark:text-white/30">
                  {column.title}
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {column.items.map((item: any) => (
                    <li key={item.label}>
                      {item.to ? (
                        <Link to={item.to} className="text-black/55 transition-colors hover:text-black dark:text-white/55 dark:hover:text-white">
                          {item.label}
                        </Link>
                      ) : item.href ? (
                        <a
                          href={item.href}
                          className="text-black/55 transition-colors hover:text-black dark:text-white/55 dark:hover:text-white"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <button
                          onClick={item.action}
                          className="text-black/55 transition-colors hover:text-black dark:text-white/55 dark:hover:text-white"
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-black/[0.06] pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-black/25 dark:border-white/[0.06] dark:text-white/25 sm:flex-row">
            <p>© {new Date().getFullYear()} NovEntra</p>
            <p>Built for businesses that run on numbers</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
