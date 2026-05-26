import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, Blocks, BarChart3, Megaphone, Users } from 'lucide-react';

const NAV = [
  { key: 'templates', label: 'Templates', icon: LayoutGrid, to: '/templates' },
  { key: 'builder', label: 'Builder', icon: Blocks, to: '/builder' },
  { key: 'analytics', label: 'Analytics', icon: BarChart3, to: '/analytics' },
  { key: 'campaigns', label: 'Campaigns', icon: Megaphone, to: null },
  { key: 'audiences', label: 'Audiences', icon: Users, to: null },
];

// /brand is a setup step within the template flow, so it highlights Templates.
function activeKeyFor(pathname) {
  if (pathname.startsWith('/templates') || pathname.startsWith('/brand')) return 'templates';
  if (pathname.startsWith('/builder')) return 'builder';
  if (pathname.startsWith('/analytics')) return 'analytics';
  return null;
}



export default function Sidebar() {
  const { pathname } = useLocation();
  const activeKey = activeKeyFor(pathname);

  return (
    <aside className="flex h-screen flex-col border-r border-cream-300 bg-cream-200">
      <div className="flex h-14 items-center gap-2 px-5">
        <img src="/assets/playad-logo.png" alt="PlayAd Studios Logo" className="h-7 w-7 object-contain" />
        <span className="font-display text-h4 tracking-tight text-ink-900">PlayAd Studios</span>
      </div>

      <nav className="flex flex-col gap-1 px-3 pt-4">
        <p className="px-3 pb-2 text-eyebrow uppercase text-ink-500">Workspace</p>
        {NAV.map(({ key, label, icon: Icon, to }) => {
          const isActive = key === activeKey;
          const className =
            'relative flex h-8 items-center gap-2 rounded-md px-3 text-label transition-colors duration-fast ease-out ' +
            (isActive
              ? 'bg-blue-50 text-blue-600'
              : 'text-ink-700 hover:bg-cream-300');
          const inner = (
            <>
              {isActive && (
                <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-blue-500" />
              )}
              <Icon size={18} strokeWidth={1.75} />
              <span>{label}</span>
            </>
          );
          return to ? (
            <Link key={key} to={to} className={className} aria-current={isActive ? 'page' : undefined}>
              {inner}
            </Link>
          ) : (
            <button key={key} type="button" className={className + ' cursor-default opacity-60'}>
              {inner}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-5 py-4 text-caption text-ink-400">v1.0 demo</div>
    </aside>
  );
}
