import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Eye, EyeOff } from 'lucide-react';

// Decorative login — theatre, not security. Credentials are pre-filled so the
// presenter never types; "Sign in" unconditionally navigates to /templates.
// There is no auth check, no backend, no ProtectedRoute.
export default function Login() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  const [email, setEmail] = useState('sarah@masonbricklayers.com.au');
  const [password, setPassword] = useState('Mason2024!');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  const signIn = (e) => {
    e.preventDefault();
    navigate('/templates');
  };

  const fieldCls =
    'h-[42px] w-full rounded-md border border-cream-400 bg-white px-3.5 text-body-sm text-ink-900 ' +
    'transition-shadow duration-fast ease-out focus:border-blue-500 focus:shadow-focus focus:outline-none';

  return (
    <div
      className="grid h-screen place-items-center bg-cream-100 px-8"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(47,107,255,0.08) 0%, transparent 60%)',
      }}
    >
      <motion.form
        onSubmit={signIn}
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.32, ease: [0.2, 0, 0, 1] }}
        className="w-full max-w-[440px] rounded-xl border border-cream-300 bg-cream-50 p-10 shadow-warm-xl"
      >
        <img
          src="/assets/playad-logo.png"
          alt="PlayAd Studios"
          className="mx-auto mb-3 h-11 w-11 object-contain"
        />
        <p className="mb-8 text-center text-label text-ink-500">PlayAd Studios</p>

        <h2 className="mb-1.5 text-center text-h3 text-ink-900">Welcome back, Sarah</h2>
        <p className="mb-7 text-center text-body-sm text-ink-500">
          Sign in to continue building your playable ads.
        </p>

        <div className="mb-4">
          <label htmlFor="email" className="mb-1.5 block text-label text-ink-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldCls}
          />
        </div>

        <div className="mb-2">
          <label htmlFor="password" className="mb-1.5 block text-label text-ink-700">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${fieldCls} pr-11 font-mono tracking-wide`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded text-ink-400 transition-colors duration-fast ease-out hover:text-ink-700 focus-visible:outline-none focus-visible:shadow-focus"
            >
              {showPassword ? (
                <EyeOff size={16} strokeWidth={1.75} />
              ) : (
                <Eye size={16} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <div className="mb-6 mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setKeepSignedIn((v) => !v)}
            className="flex items-center gap-2 text-body-sm text-ink-700 focus-visible:outline-none"
          >
            <span
              className={`grid h-4 w-4 place-items-center rounded border transition-colors duration-fast ease-out ${
                keepSignedIn
                  ? 'border-blue-500 bg-blue-500 text-white'
                  : 'border-cream-400 bg-white text-transparent'
              }`}
            >
              <Check size={11} strokeWidth={3} />
            </span>
            Keep me signed in
          </button>
          <button
            type="button"
            className="text-body-sm font-medium text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:shadow-focus"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="h-11 w-full rounded-md bg-blue-500 text-body-sm font-medium text-white shadow-warm-sm transition-colors duration-fast ease-out hover:bg-blue-600 focus-visible:outline-none focus-visible:shadow-focus active:scale-[0.99]"
        >
          Sign in
        </button>

        <p className="mt-7 border-t border-cream-300 pt-5 text-center text-body-sm text-ink-500">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            className="font-medium text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:shadow-focus"
          >
            Start free trial
          </button>
        </p>
      </motion.form>
    </div>
  );
}
