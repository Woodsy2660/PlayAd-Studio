import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Layers,
  Image as ImageIcon,
  Type,
  Square,
  Move,
  Frame,
  Hand,
  Send,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import Button from '../components/ui/Button';
import PhoneFrame from '../components/phone/PhoneFrame';
import PhonePreview from '../components/phone/PhonePreview';
import AgentPanel from '../components/agent/AgentPanel';
import PublishModal from './PublishModal';

const LEFT_TABS = ['Layers', 'Templates', 'Assets'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

const LAYERS = [
  { label: 'Main Frame', icon: Layers, depth: 0 },
  { label: 'Brick Game Content', icon: ImageIcon, depth: 1 },
  { label: 'Header Text', icon: Type, depth: 1 },
  { label: 'CTA Button', icon: Square, depth: 1 },
];

const TOOLS = [
  { icon: Move, label: 'Move' },
  { icon: Frame, label: 'Frame' },
  { icon: Hand, label: 'Pan' },
  { icon: Type, label: 'Text' },
];

const SWATCH_LABELS = ['Primary', 'Secondary', 'Surface', 'Neutral'];

const inputCls =
  'w-full rounded-md border border-cream-400 bg-white px-3 text-body-sm text-ink-900 ' +
  'placeholder:text-ink-400 transition-shadow duration-fast ease-out ' +
  'focus:border-blue-500 focus:shadow-focus focus:outline-none';

function SectionLabel({ children }) {
  return <p className="mb-3 text-eyebrow uppercase text-ink-500">{children}</p>;
}

export default function Builder() {
  const { state, dispatch } = useDemo();
  const reduce = useReducedMotion();

  const slide = (axis, from) =>
    reduce
      ? { initial: false, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, [axis]: from },
          animate: { opacity: 1, [axis]: 0 },
          transition: { duration: 0.32, ease: [0.2, 0, 0, 1] },
        };

  const [tab, setTab] = useState('Layers');
  const [activeLayer, setActiveLayer] = useState('Brick Game Content');
  const [tool, setTool] = useState(0);
  const [swatch, setSwatch] = useState(0);
  const [headline, setHeadline] = useState(state.creative.headline);
  const [cta, setCta] = useState(state.creative.ctaText);

  // CTA drives the phone live — debounce keystrokes by 100ms.
  useEffect(() => {
    const t = setTimeout(() => {
      if (cta !== state.creative.ctaText) {
        dispatch({ type: 'UPDATE_CREATIVE', field: 'ctaText', value: cta });
      }
    }, 100);
    return () => clearTimeout(t);
  }, [cta]); // eslint-disable-line react-hooks/exhaustive-deps

  // When the agent rewrites the CTA, reflect it back into the field (one-way
  // from context). No-op during manual typing since the values already match.
  useEffect(() => {
    setCta(state.creative.ctaText);
  }, [state.creative.ctaText]);

  const paletteSwatches = [
    state.brand.primaryColor,
    state.brand.secondaryColor,
    '#FAF7F0',
    '#6B665C',
  ];

  return (
    <div className="relative flex h-full min-h-0">
      {/* Left — Layers */}
      <motion.aside
        {...slide('x', -16)}
        className="flex w-60 shrink-0 flex-col border-r border-cream-300 bg-cream-50"
      >
        <div className="flex gap-1 border-b border-cream-300 p-2">
          {LEFT_TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={[
                'flex-1 rounded-md py-1.5 text-label transition-colors duration-fast ease-out',
                'focus-visible:outline-none focus-visible:shadow-focus',
                tab === t ? 'bg-blue-50 text-blue-600' : 'text-ink-500 hover:bg-cream-200',
              ].join(' ')}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 'Layers' ? (
          <div className="flex flex-col gap-0.5 p-2">
            {LAYERS.map(({ label, icon: Icon, depth }) => {
              const active = activeLayer === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveLayer(label)}
                  aria-pressed={active}
                  style={{ paddingLeft: 8 + depth * 16 }}
                  className={[
                    'flex h-8 items-center gap-2 rounded-md pr-2 text-left text-body-sm',
                    'transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus',
                    active ? 'bg-blue-50 font-medium text-blue-600' : 'text-ink-700 hover:bg-cream-200',
                  ].join(' ')}
                >
                  <Icon size={16} strokeWidth={1.75} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="p-6 text-center text-body-sm text-ink-400">
            {tab} panel — coming soon
          </div>
        )}
      </motion.aside>

      {/* Centre — canvas */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0 : 0.32, ease: [0.2, 0, 0, 1] }}
        className="relative flex min-w-0 flex-1 flex-col bg-cream-100"
        style={{
          backgroundImage: 'radial-gradient(circle, #EBE4D2 1.2px, transparent 1.2px)',
          backgroundSize: '16px 16px',
        }}
      >
        <span className="absolute left-4 top-4 z-10 rounded-md bg-cream-50 px-2 py-1 font-mono text-caption text-ink-500 ring-1 ring-inset ring-cream-300">
          {state.template}.play
        </span>

        {/* Tool dock */}
        <div className="absolute left-1/2 top-4 z-10 flex -translate-x-1/2 items-center gap-1 rounded-md bg-cream-50 p-1 shadow-warm-sm ring-1 ring-inset ring-cream-300">
          {TOOLS.map(({ icon: Icon, label }, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setTool(i)}
              aria-pressed={tool === i}
              aria-label={label}
              title={label}
              className={`grid h-7 w-7 place-items-center rounded-sm transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus ${
                tool === i ? 'bg-blue-50 text-blue-600' : 'text-ink-500 hover:bg-cream-200'
              }`}
            >
              <Icon size={16} strokeWidth={1.75} />
            </button>
          ))}
        </div>

        {/* Phone preview region */}
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="scale-[0.7]">
            <PhoneFrame>
              <PhonePreview />
            </PhoneFrame>
          </div>
        </div>

        {/* Scripted builder agent (Scene 3) */}
        <AgentPanel />
      </motion.div>

      {/* Right — properties */}
      <motion.aside
        {...slide('x', 16)}
        className="flex w-80 shrink-0 flex-col overflow-y-auto border-l border-cream-300 bg-cream-50"
      >
        <div className="p-5">
          <SectionLabel>Game</SectionLabel>
          <div className="grid grid-cols-3 gap-1 rounded-md bg-cream-200 p-1">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => dispatch({ type: 'UPDATE_CREATIVE', field: 'difficulty', value: d })}
                className={[
                  'rounded-sm py-1.5 text-label capitalize transition-colors duration-fast ease-out',
                  'focus-visible:outline-none focus-visible:shadow-focus',
                  state.creative.difficulty === d
                    ? 'bg-blue-500 text-white'
                    : 'text-ink-700 hover:bg-cream-100',
                ].join(' ')}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-cream-300 p-5">
          <SectionLabel>Copy</SectionLabel>
          <label htmlFor="headline" className="mb-1.5 block text-label text-ink-700">
            Headline
          </label>
          <input
            id="headline"
            className={inputCls + ' h-9'}
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            onBlur={() => {
              if (headline !== state.creative.headline) {
                dispatch({ type: 'UPDATE_CREATIVE', field: 'headline', value: headline });
              }
            }}
          />

          <label htmlFor="cta" className="mb-1.5 mt-4 block text-label text-ink-700">
            CTA Text
          </label>
          <textarea
            id="cta"
            rows={2}
            className={inputCls + ' resize-none py-2'}
            value={cta}
            placeholder="Type your call to action..."
            onChange={(e) => setCta(e.target.value)}
          />
        </div>

        <div className="border-t border-cream-300 p-5">
          <SectionLabel>Theme</SectionLabel>
          <div className="flex items-center gap-3">
            {paletteSwatches.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSwatch(i)}
                aria-pressed={swatch === i}
                aria-label={`${SWATCH_LABELS[i]} colour`}
                title={`${SWATCH_LABELS[i]} · ${c}`}
                className={`h-8 w-8 rounded-full ring-inset transition-all duration-fast ease-out hover:scale-110 focus-visible:outline-none focus-visible:shadow-focus ${
                  swatch === i ? 'ring-2 ring-blue-500' : 'ring-1 ring-cream-400'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        <div className="mt-auto border-t border-cream-300 p-5">
          <Button
            size="lg"
            fullWidth
            onClick={() => dispatch({ type: 'OPEN_PUBLISH_MODAL' })}
          >
            <Send size={16} strokeWidth={2} />
            Publish
          </Button>
        </div>
      </motion.aside>

      <PublishModal />
    </div>
  );
}
