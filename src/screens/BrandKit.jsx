import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ImagePlus, Check } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import Button from '../components/ui/Button';
import PhoneFrame from '../components/phone/PhoneFrame';
import PhonePreview from '../components/phone/PhonePreview';

const PALETTE = [
  '#FF6B1A', // Mason orange
  '#0D1B3D', // Mason navy
  '#2F6BFF', // Cobalt
  '#1FB8C7', // Teal
  '#34C28A', // Mint
  '#F4B740', // Amber
  '#E5484D', // Red
  '#171614', // Ink
];

const inputCls =
  'h-9 w-full rounded-md border border-cream-400 bg-white px-3 text-body-sm text-ink-900 ' +
  'placeholder:text-ink-400 transition-shadow duration-fast ease-out ' +
  'focus:border-blue-500 focus:shadow-focus focus:outline-none';

function ColorField({ label, value, open, onToggle, onSelect }) {
  return (
    <div data-colorfield className="relative">
      <label className="mb-1.5 block text-label text-ink-700">{label}</label>
      <button
        type="button"
        onClick={onToggle}
        className="flex h-9 items-center gap-2 rounded-md border border-cream-400 bg-white px-2 pr-3 transition-shadow duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus"
      >
        <span
          className="h-6 w-6 rounded-sm ring-1 ring-inset ring-cream-400"
          style={{ backgroundColor: value }}
        />
        <span className="font-mono text-body-sm uppercase text-ink-700">{value}</span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 grid grid-cols-4 gap-2 rounded-lg border border-cream-300 bg-cream-50 p-3 shadow-warm-lg">
          {PALETTE.map((c) => {
            const selected = c.toLowerCase() === (value || '').toLowerCase();
            return (
              <button
                key={c}
                type="button"
                onClick={() => onSelect(c)}
                aria-label={c}
                className="grid h-8 w-8 place-items-center rounded-md ring-1 ring-inset ring-cream-400 transition-transform duration-fast ease-out hover:scale-110 focus-visible:outline-none focus-visible:shadow-focus"
                style={{ backgroundColor: c }}
              >
                {selected && <Check size={14} strokeWidth={3} className="text-white drop-shadow" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function BrandKit() {
  const { state, dispatch } = useDemo();
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  const [name, setName] = useState(state.brand.name);
  const [openPicker, setOpenPicker] = useState(null); // 'primary' | 'secondary' | null
  const formRef = useRef(null);

  // Close any open colour popover on outside click.
  useEffect(() => {
    if (!openPicker) return;
    const onDown = (e) => {
      if (!e.target.closest('[data-colorfield]')) setOpenPicker(null);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [openPicker]);

  const commitName = () => {
    if (name !== state.brand.name) dispatch({ type: 'UPDATE_BRAND', field: 'name', value: name });
  };

  const populateLogo = () =>
    dispatch({ type: 'UPDATE_BRAND', field: 'logoUrl', value: '/assets/mason-logo.svg' });

  const selectColor = (field) => (value) => {
    dispatch({ type: 'UPDATE_BRAND', field, value });
    setOpenPicker(null);
  };

  return (
    <div className="mx-auto max-w-[1120px] px-8 py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[60fr_40fr]">
        {/* Left: form */}
        <motion.div
          ref={formRef}
          initial={reduce ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduce ? 0 : 0.32, ease: [0.2, 0, 0, 1] }}
        >
          <h1 className="font-display text-h2 tracking-tight text-ink-900">Set up your brand kit</h1>
          <p className="mt-2 text-body text-ink-500">Upload once, apply everywhere.</p>

          <div className="mt-8 max-w-[440px] space-y-6">
            <div>
              <label htmlFor="bizname" className="mb-1.5 block text-label text-ink-700">
                Business name
              </label>
              <input
                id="bizname"
                className={inputCls}
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={commitName}
                placeholder="Your business name"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-label text-ink-700">Logo</label>
              <button
                type="button"
                onClick={populateLogo}
                className="flex h-[120px] w-full flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-cream-400 bg-cream-50 text-ink-500 transition-colors duration-fast ease-out hover:border-blue-500 hover:bg-blue-50 focus-visible:outline-none focus-visible:shadow-focus"
              >
                {state.brand.logoUrl ? (
                  <>
                    <img src={state.brand.logoUrl} alt="Brand logo" className="max-h-10" />
                    <span className="text-caption text-ink-400">Click to replace</span>
                  </>
                ) : (
                  <>
                    <ImagePlus size={24} strokeWidth={1.75} />
                    <span className="text-body-sm">Click to upload your logo</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <ColorField
                label="Primary colour"
                value={state.brand.primaryColor}
                open={openPicker === 'primary'}
                onToggle={() => setOpenPicker((p) => (p === 'primary' ? null : 'primary'))}
                onSelect={selectColor('primaryColor')}
              />
              <ColorField
                label="Secondary colour"
                value={state.brand.secondaryColor}
                open={openPicker === 'secondary'}
                onToggle={() => setOpenPicker((p) => (p === 'secondary' ? null : 'secondary'))}
                onSelect={selectColor('secondaryColor')}
              />
            </div>

            <div className="pt-2">
              <Button onClick={() => navigate('/builder')}>
                Continue
                <ArrowRight size={16} strokeWidth={2} />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Right: live preview */}
        <motion.div
          className="flex flex-col items-center justify-center gap-3"
          initial={reduce ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduce ? 0 : 0.32, ease: [0.2, 0, 0, 1], delay: reduce ? 0 : 0.08 }}
        >
          <PhoneFrame>
            <PhonePreview />
          </PhoneFrame>
          <p className="text-body-sm text-ink-500">Preview updates as you edit ↑</p>
        </motion.div>
      </div>
    </div>
  );
}
