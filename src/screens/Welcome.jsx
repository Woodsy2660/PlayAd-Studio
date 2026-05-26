import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

// Full-bleed splash — the first thing the audience sees. No AppShell (no
// sidebar/topbar). Decorative only; "Let's create" just navigates to /login.
const SPARKLES = [
  { className: 'left-[16%] top-[20%] text-blue-500', size: 22 },
  { className: 'right-[15%] top-[28%] text-mint-500', size: 16 },
  { className: 'left-[22%] bottom-[24%] text-amber-500', size: 18 },
  { className: 'right-[20%] bottom-[28%] text-teal-500', size: 14 },
];

export default function Welcome() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  return (
    <div
      className="relative grid h-screen place-items-center overflow-hidden bg-cream-100 px-8 text-center"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(47,107,255,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(31,184,199,0.07) 0%, transparent 60%)',
      }}
    >
      {/* Decorative floating sparkles — vibe only */}
      {SPARKLES.map((s, i) => (
        <Sparkles
          key={i}
          aria-hidden="true"
          size={s.size}
          strokeWidth={1.75}
          className={`pointer-events-none absolute opacity-50 ${s.className}`}
        />
      ))}

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.32, ease: [0.2, 0, 0, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <img
          src="/assets/playad-logo.png"
          alt="PlayAd Studios"
          className="mb-7 h-24 w-24 object-contain"
        />
        <p className="mb-9 text-body-lg font-medium text-ink-700">PlayAd Studios</p>

        <h1 className="mb-4 max-w-[760px] font-display text-[3.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-900">
          Welcome to PlayAd Studios
        </h1>
        <p className="mb-11 max-w-[540px] text-body-lg text-ink-500">
          Self-serve playable ads for every brand. No code, no agency, no waiting — just drag,
          drop, and ship.
        </p>

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="group inline-flex h-[50px] items-center gap-2.5 rounded-lg bg-blue-500 px-7 text-body font-medium text-white shadow-warm-md transition-colors duration-fast ease-out hover:bg-blue-600 focus-visible:outline-none focus-visible:shadow-focus active:scale-[0.98]"
        >
          Let&apos;s create
          <ArrowRight
            size={18}
            strokeWidth={2}
            className="transition-transform duration-base ease-out group-hover:translate-x-0.5"
          />
        </button>

        <p className="mt-6 text-body-sm text-ink-500">
          Returning?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="font-medium text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:shadow-focus"
          >
            Sign in to your workspace
          </button>
        </p>
      </motion.div>
    </div>
  );
}
