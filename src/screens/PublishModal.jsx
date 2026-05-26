import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Music2, Box, Send, CheckCircle2 } from 'lucide-react';
import { useDemo, selectEnabledNetworks } from '../context/DemoContext';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';

const NETWORKS = [
  {
    id: 'meta',
    name: 'Meta',
    placements: 'Facebook · Instagram',
    status: 'Connected · act_1234567890',
    connected: true,
  },
  {
    id: 'google',
    name: 'Google Ads',
    placements: 'Search · Display · YouTube',
    status: 'Connected · 234-567-8901',
    connected: true,
  },
  {
    id: 'tiktok',
    name: 'TikTok for Business',
    placements: 'In-feed · Spark Ads',
    status: 'Not connected',
    connected: false,
  },
  {
    id: 'unity',
    name: 'Unity Ads',
    placements: 'Mobile gaming inventory',
    status: 'Not connected',
    connected: false,
  },
];

function NetworkLogo({ id }) {
  const base = 'grid h-10 w-10 shrink-0 place-items-center rounded-md';
  if (id === 'meta')
    return (
      <span className={base} style={{ backgroundColor: '#0866FF' }}>
        <Facebook size={20} strokeWidth={2} className="text-white" />
      </span>
    );
  if (id === 'google')
    return (
      <span className={`${base} bg-white ring-1 ring-inset ring-cream-300`}>
        <span className="font-display text-h4 font-bold" style={{ color: '#1A73E8' }}>
          G
        </span>
      </span>
    );
  if (id === 'tiktok')
    return (
      <span className={base} style={{ backgroundColor: '#010101' }}>
        <Music2 size={20} strokeWidth={2} className="text-white" />
      </span>
    );
  return (
    <span className={base} style={{ backgroundColor: '#1A1A1A' }}>
      <Box size={20} strokeWidth={2} className="text-white" />
    </span>
  );
}

function Toggle({ on, onClick, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus ${
        on ? 'bg-blue-500' : 'bg-cream-400'
      }`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-warm-sm transition-transform duration-fast ease-out ${
          on ? 'translate-x-[18px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export default function PublishModal() {
  const { state, dispatch } = useDemo();
  const navigate = useNavigate();
  const [publishing, setPublishing] = useState(false);

  const open = state.ui.publishModalOpen;
  const count = selectEnabledNetworks(state).length;

  useEffect(() => {
    if (!open) setPublishing(false);
  }, [open]);

  const close = () => {
    if (!publishing) dispatch({ type: 'CLOSE_PUBLISH_MODAL' });
  };

  const publish = () => {
    if (publishing || count === 0) return;
    setPublishing(true);
    setTimeout(() => {
      dispatch({ type: 'PUBLISH' });
      navigate('/analytics');
    }, 500);
  };

  const footer = (
    <>
      <div className="text-caption text-ink-500">
        <p>
          Daily budget: <span className="font-mono text-ink-700">${state.distribution.dailyBudget}</span>
        </p>
        <p>
          Run until:{' '}
          <span className="text-ink-700">{state.distribution.durationDays} days from now</span>
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={close} disabled={publishing}>
          Cancel
        </Button>
        <Button onClick={publish} disabled={count === 0 || publishing}>
          <Send size={16} strokeWidth={2} />
          {publishing
            ? 'Publishing…'
            : `Publish to ${count} network${count === 1 ? '' : 's'}`}
        </Button>
      </div>
    </>
  );

  return (
    <Modal
      open={open}
      onClose={close}
      title="Publish to ad networks"
      subtitle="Choose where to deploy this playable"
      footer={footer}
    >
      <div className="space-y-3">
        {NETWORKS.map((n) => {
          const on = state.distribution.networks[n.id];
          const showCheck = publishing && on;
          return (
            <div
              key={n.id}
              style={showCheck ? { animation: 'rowPulse 450ms cubic-bezier(0.2, 0, 0, 1)' } : undefined}
              className="flex items-center gap-3 rounded-md border border-cream-300 bg-cream-50 p-3.5"
            >
              <NetworkLogo id={n.id} />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-medium leading-tight text-ink-900">{n.name}</p>
                <p className="mt-0.5 text-caption text-ink-500">{n.placements}</p>
                <p className={`text-caption ${n.connected ? 'text-ink-500' : 'text-amber-700'}`}>
                  {n.status}
                </p>
              </div>
              {showCheck ? (
                <CheckCircle2 size={22} className="shrink-0 text-mint-500" />
              ) : (
                <Toggle
                  on={on}
                  label={`Toggle ${n.name}`}
                  onClick={() => dispatch({ type: 'TOGGLE_NETWORK', network: n.id })}
                />
              )}
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
