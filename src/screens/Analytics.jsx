import { useEffect, useState } from 'react';
import { ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';
import { useDemo, selectEnabledNetworks, selectMinutesLive } from '../context/DemoContext';
import { useCountUp } from '../hooks/useCountUp';
import Toast from '../components/ui/Toast';

const METRICS = {
  impressions: 12847,
  completionRate: 78.4,
  ctr: 12.4,
  costPerClick: 0.42,
  funnel: [
    { label: 'Saw', value: 12847 },
    { label: 'Played', value: 10076 },
    { label: 'Clicked', value: 1593 },
    { label: 'Quote requested', value: 287 },
  ],
};

const NET = {
  meta: { label: 'Meta', impressions: 8201, color: '#2F6BFF' },
  google: { label: 'Google', impressions: 4646, color: '#1FB8C7' },
  tiktok: { label: 'TikTok', impressions: 0, color: '#F4B740' },
  unity: { label: 'Unity', impressions: 0, color: '#34C28A' },
};

const ENGAGEMENT = [
  8, 12, 10, 16, 20, 18, 24, 30, 28, 36, 42, 40, 48, 54, 60, 57, 64, 70, 74, 72, 78, 82, 80, 86,
];

const nf = new Intl.NumberFormat('en-US');

function Sparkline() {
  return (
    <svg width="60" height="20" viewBox="0 0 60 20" fill="none" aria-hidden="true">
      <polyline
        points="0,16 10,14 20,15 30,9 40,11 50,5 60,2"
        stroke="#2F6BFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function KpiCard({ label, value, format, delay, note, tone = 'neutral', Icon }) {
  const v = useCountUp(value, { delay });
  return (
    <div className="relative overflow-hidden rounded-lg border border-cream-300 bg-cream-50 p-6 shadow-warm-sm">
      <p className="text-eyebrow uppercase text-ink-500">{label}</p>
      <p className="mt-2 font-mono text-[30px] font-medium leading-none tracking-tight tabular-nums text-ink-900">
        {format(v)}
      </p>
      <p
        className={`mt-2 flex items-center gap-1 text-caption ${
          tone === 'positive' ? 'text-mint-600' : 'text-ink-500'
        }`}
      >
        {Icon && <Icon size={13} strokeWidth={2} />}
        {note}
      </p>
      <div className="absolute bottom-5 right-5">
        <Sparkline />
      </div>
    </div>
  );
}

function EngagementChart() {
  const W = 640;
  const H = 200;
  const P = 8;
  const n = ENGAGEMENT.length;
  const x = (i) => P + (i / (n - 1)) * (W - 2 * P);
  const y = (val) => H - P - (val / 100) * (H - 2 * P);
  const line = ENGAGEMENT.map((val, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)} ${y(val).toFixed(1)}`).join(' ');
  const area = `${line} L${x(n - 1).toFixed(1)} ${H - P} L${x(0).toFixed(1)} ${H - P} Z`;
  const gridYs = [25, 50, 75, 100];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="h-[220px] w-full"
      role="img"
      aria-label="Engagement over the last 24 hours, rising from 8% to 86%"
    >
      <defs>
        <linearGradient id="engFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2F6BFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#2F6BFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {gridYs.map((g) => (
        <line key={g} x1={P} x2={W - P} y1={y(g)} y2={y(g)} stroke="#EBE4D2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      <path d={area} fill="url(#engFill)" style={{ animation: 'fadeIn 800ms ease-out' }} />
      <path
        d={line}
        fill="none"
        stroke="#2F6BFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength="1"
        style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: 'draw 800ms cubic-bezier(0.2,0,0,1) forwards' }}
      />
    </svg>
  );
}

function GrowBar({ label, value, max, color, delay }) {
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(r);
  }, []);
  const pct = Math.round((value / max) * 100);
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-body-sm text-ink-700">{label}</span>
        <span className="font-mono text-caption tabular-nums text-ink-500">{nf.format(value)}</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-pill bg-cream-200">
        <div
          className="h-full rounded-pill transition-[width] duration-slow ease-out"
          style={{ width: grown ? `${pct}%` : 0, transitionDuration: '1100ms', transitionDelay: `${delay}ms`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function Analytics() {
  const { state, dispatch } = useDemo();

  // Re-render every 30s so "minutes live" stays current (no timer in state — STATE.md).
  const [, forceTick] = useState(0);
  useEffect(() => {
    const i = setInterval(() => forceTick((t) => t + 1), 30000);
    return () => clearInterval(i);
  }, []);

  const enabled = selectEnabledNetworks(state);
  const minutesLive = selectMinutesLive(state);
  const liveLabel = state.distribution.publishedAt
    ? minutesLive < 1
      ? 'Live · just now'
      : `Live · ${minutesLive} min`
    : 'Live';

  const bars = Object.keys(NET)
    .filter((k) => state.distribution.networks[k] && NET[k].impressions > 0)
    .map((k) => ({ key: k, ...NET[k] }));
  const barMax = Math.max(1, ...bars.map((b) => b.impressions));
  const funnelMax = METRICS.funnel[0].value;

  return (
    <div className="relative mx-auto max-w-[1180px] px-8 py-12">
      <Toast
        open={state.ui.toastVisible}
        onClose={() => dispatch({ type: 'DISMISS_TOAST' })}
        message={`${state.brand.name} brick stack is live across ${enabled.length} network${
          enabled.length === 1 ? '' : 's'
        }`}
      />

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-h2 tracking-tight text-ink-900">Campaign performance</h1>
          <p className="mt-2 flex items-center gap-2 text-body text-ink-500">
            {state.brand.name} · Brick Stack
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-mint-50 px-2 py-0.5 text-caption font-medium text-mint-700">
              <span className="h-1.5 w-1.5 rounded-full bg-mint-500" />
              {liveLabel}
            </span>
          </p>
        </div>
        <button
          type="button"
          className="flex h-9 items-center gap-1.5 rounded-md border border-cream-400 bg-cream-50 px-3 text-body-sm text-ink-700 hover:bg-cream-200 focus-visible:outline-none focus-visible:shadow-focus"
        >
          Last 24 hours
          <ChevronDown size={16} strokeWidth={1.75} />
        </button>
      </header>

      {/* KPI strip */}
      <div className="mt-8 grid grid-cols-2 gap-2 lg:grid-cols-4">
        <KpiCard
          label="Impressions"
          value={METRICS.impressions}
          format={(n) => nf.format(Math.round(n))}
          delay={0}
          note="+3.2% vs yesterday"
          tone="positive"
          Icon={TrendingUp}
        />
        <KpiCard
          label="Completion"
          value={METRICS.completionRate}
          format={(n) => `${n.toFixed(1)}%`}
          delay={120}
          note="vs 15% for video"
        />
        <KpiCard
          label="CTR"
          value={METRICS.ctr}
          format={(n) => `${n.toFixed(1)}%`}
          delay={240}
          note="vs 0.1% for banner"
        />
        <KpiCard
          label="Cost / click"
          value={METRICS.costPerClick}
          format={(n) => `$${n.toFixed(2)}`}
          delay={360}
          note="18% under benchmark"
          tone="positive"
          Icon={TrendingDown}
        />
      </div>

      {/* Engagement chart */}
      <div className="mt-6 rounded-lg border border-cream-300 bg-cream-50 p-6 shadow-warm-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-h4 text-ink-900">Engagement over time</h2>
          <span className="text-caption text-ink-500">Last 24 hours</span>
        </div>
        <EngagementChart />
      </div>

      {/* Two-up: distribution + funnel */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-cream-300 bg-cream-50 p-6 shadow-warm-sm">
          <h2 className="mb-4 text-h4 text-ink-900">Distribution by network</h2>
          {bars.length > 0 ? (
            <div className="space-y-4">
              {bars.map((b, i) => (
                <GrowBar key={b.key} label={b.label} value={b.impressions} max={barMax} color={b.color} delay={i * 120} />
              ))}
            </div>
          ) : (
            <p className="text-body-sm text-ink-400">No networks selected.</p>
          )}
        </div>

        <div className="rounded-lg border border-cream-300 bg-cream-50 p-6 shadow-warm-sm">
          <h2 className="mb-4 text-h4 text-ink-900">Conversion funnel</h2>
          <div className="space-y-4">
            {METRICS.funnel.map((f, i) => (
              <GrowBar key={f.label} label={f.label} value={f.value} max={funnelMax} color="#2F6BFF" delay={i * 120} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
