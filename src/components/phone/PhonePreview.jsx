import { useEffect, useState } from 'react';
import { useDemo } from '../../context/DemoContext';

// Maps the selected template to its Stitch HTML. Only the Mason brick stand-in
// exists today; the others fall back to it so the iframe never 404s mid-demo.
const STITCH = {
  'stack-bricks': 'mason-bricks.html',
  'stack-bakery': 'mason-bricks.html',
  'stack-burger': 'mason-bricks.html',
};

function buildSrc(state) {
  const params = new URLSearchParams({
    primary: (state.brand.primaryColor || '').replace('#', ''),
    secondary: (state.brand.secondaryColor || '').replace('#', ''),
    logo: state.brand.logoUrl || '',
    name: state.brand.name || '',
    cta: state.creative.ctaText || '',
  });
  const file = STITCH[state.template] ?? 'mason-bricks.html';
  return `/stitch/${file}?${params.toString()}`;
}

export default function PhonePreview() {
  const { state } = useDemo();
  const target = buildSrc(state);

  // Debounce the iframe src update so dragging a colour picker doesn't thrash it.
  const [src, setSrc] = useState(target);
  useEffect(() => {
    const t = setTimeout(() => setSrc(target), 150);
    return () => clearTimeout(t);
  }, [target]);

  // Track load so we can dip opacity during a swap and fall back if it stalls.
  const [status, setStatus] = useState('loading'); // 'loading' | 'loaded' | 'failed'
  useEffect(() => {
    setStatus('loading');
    const t = setTimeout(() => setStatus((s) => (s === 'loaded' ? s : 'failed')), 2000);
    return () => clearTimeout(t);
  }, [src]);

  return (
    <div className="relative h-full w-full bg-white">
      <iframe
        key={src}
        src={src}
        title="Playable ad preview"
        onLoad={() => setStatus('loaded')}
        className={`h-full w-full border-0 transition-opacity duration-base ease-out ${
          status === 'loaded' ? 'opacity-100' : 'opacity-60'
        }`}
      />

      {/* Branded fallback — never a white box if the iframe stalls (demo rule #7) */}
      {status === 'failed' && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-white"
          style={{ backgroundColor: state.brand.secondaryColor }}
        >
          {state.brand.logoUrl && (
            <img
              src={state.brand.logoUrl}
              alt=""
              className="mb-1 max-h-8 rounded bg-white px-2 py-1"
            />
          )}
          <p className="text-body font-semibold">{state.brand.name}</p>
          <p className="text-body-sm opacity-80">Playable preview</p>
        </div>
      )}
    </div>
  );
}
