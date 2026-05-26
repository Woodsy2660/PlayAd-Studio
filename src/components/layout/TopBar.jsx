import { useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const CRUMBS = {
  '/templates': ['Templates'],
  '/brand': ['Templates', 'Brand kit'],
  '/builder': ['Builder'],
  '/analytics': ['Analytics'],
};

export default function TopBar() {
  const { pathname } = useLocation();
  const crumbs = CRUMBS[pathname] ?? ['Templates'];

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-cream-300 bg-cream-100 px-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-ink-500">
        {crumbs.map((crumb, i) => (
          <span key={crumb} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={14} strokeWidth={1.75} className="text-ink-400" />}
            <span className={i === crumbs.length - 1 ? 'font-medium text-ink-900' : ''}>{crumb}</span>
          </span>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-pill bg-cream-50 px-3 py-1">
          <span className="h-2 w-2 rounded-full bg-mint-500" />
          <span className="text-body-sm text-ink-500">All changes saved</span>
        </div>
        <div className="grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-label font-medium text-blue-600">
          SM
        </div>
      </div>
    </header>
  );
}
