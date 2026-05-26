import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Blocks, Check } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import Button from '../components/ui/Button';

const MECHANICS = ['All', 'Stack', 'Match', 'Spin', 'Memory'];

const VERTICALS = [
  { id: 'all', label: 'All' },
  { id: 'trades', label: 'Trades' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'retail', label: 'Retail' },
  { id: 'fitness', label: 'Fitness' },
];

const TEMPLATES = [
  { id: 'stack-bricks', mechanic: 'Stack', name: 'Bricks', caseStudy: 'Mason & Co. Bricklayers', vertical: 'trades', image: '/assets/mason-logo.jpg' },
  { id: 'stack-bakery', mechanic: 'Stack', name: 'Bakery Tier', caseStudy: 'Maison Crumb', vertical: 'hospitality', image: '/assets/maison-crumb-logo.jpg' },
  { id: 'stack-burger', mechanic: 'Stack', name: 'Burger Stack', caseStudy: 'Stack Burger', vertical: 'hospitality', image: '/assets/stack-burger-logo.png' },
];

function Chip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        'h-8 rounded-pill px-3 text-label transition-colors duration-fast ease-out',
        'focus-visible:outline-none focus-visible:shadow-focus',
        active
          ? 'bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-100'
          : 'bg-cream-50 text-ink-700 ring-1 ring-inset ring-cream-300 hover:bg-cream-200',
      ].join(' ')}
    >
      {children}
    </button>
  );
}

export default function TemplateGallery() {
  const { state, dispatch } = useDemo();
  const navigate = useNavigate();

  const reduce = useReducedMotion();
  const [mechanic, setMechanic] = useState('Stack');
  const [vertical, setVertical] = useState('all');
  const [pending, setPending] = useState(null);

  const selectedId = pending ?? state.template;

  const visible = TEMPLATES.filter(
    (t) =>
      (mechanic === 'All' || t.mechanic === mechanic) &&
      (vertical === 'all' || t.vertical === vertical),
  );

  const handleSelect = (tpl) => {
    if (pending) return;
    setPending(tpl.id);
    dispatch({ type: 'SELECT_TEMPLATE', template: tpl.id, vertical: tpl.vertical });
    setTimeout(() => navigate('/brand'), 200);
  };

  return (
    <div className="mx-auto max-w-[1120px] px-8 py-12">
      <header>
        <h1 className="font-display text-h2 tracking-tight text-ink-900">Choose a template</h1>
        <p className="mt-2 text-body text-ink-500">
          Start with a proven mechanic, customise to your brand.
        </p>
      </header>

      <div className="mt-8 space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-16 shrink-0 text-eyebrow uppercase text-ink-500">Mechanic</span>
          <div className="flex flex-wrap gap-2">
            {MECHANICS.map((m) => (
              <Chip key={m} active={mechanic === m} onClick={() => setMechanic(m)}>
                {m}
              </Chip>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-16 shrink-0 text-eyebrow uppercase text-ink-500">Vertical</span>
          <div className="flex flex-wrap gap-2">
            {VERTICALS.map((v) => (
              <Chip key={v.id} active={vertical === v.id} onClick={() => setVertical(v.id)}>
                {v.label}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((tpl, i) => {
            const isSelected = tpl.id === selectedId;
            return (
              <motion.div
                key={tpl.id}
                onClick={() => handleSelect(tpl)}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.24, ease: [0.2, 0, 0, 1], delay: reduce ? 0 : i * 0.06 }}
                whileHover={reduce ? undefined : { y: -2 }}
                className={[
                  'group cursor-pointer rounded-lg bg-cream-50 p-4 transition-shadow duration-fast ease-out',
                  'shadow-warm-sm hover:shadow-warm-md',
                  isSelected
                    ? 'border border-blue-500 ring-1 ring-inset ring-blue-500'
                    : 'border border-cream-300',
                ].join(' ')}
              >
                <div className="relative">
                  {isSelected && (
                    <span className="absolute right-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full bg-blue-500 text-white shadow-warm-sm">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                  )}
                  <div className="grid aspect-[4/3] place-items-center rounded-md bg-cream-200 overflow-hidden">
                    {tpl.image ? (
                      <img src={tpl.image} alt={tpl.name} className="w-full h-full object-cover" />
                    ) : (
                      <Blocks size={32} strokeWidth={1.5} className="text-ink-300" />
                    )}
                  </div>
                </div>

                <p className="mt-3 text-eyebrow uppercase text-ink-500">{tpl.mechanic}</p>
                <h4 className="mt-0.5 text-h4 text-ink-900">{tpl.name}</h4>
                <p className="mt-0.5 text-body-sm text-ink-700">{tpl.caseStudy}</p>

                <Button
                  variant={isSelected ? 'primary' : 'secondary'}
                  fullWidth
                  className="mt-4"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(tpl);
                  }}
                >
                  {isSelected ? 'Selected' : 'Select'}
                </Button>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 grid place-items-center rounded-lg border border-dashed border-cream-400 bg-cream-50 py-16 text-center">
          <Blocks size={28} strokeWidth={1.5} className="text-ink-300" />
          <p className="mt-3 text-body-sm text-ink-500">More mechanics coming soon for this combination.</p>
        </div>
      )}
    </div>
  );
}
