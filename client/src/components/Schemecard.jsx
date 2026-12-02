import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import StatusBadge from './Statusbadge.jsx';

export default function SchemeCard({ item }) {
  const missing = (item.unknown || []).map((u) => u.replace('Add your ', ''));

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="font-semibold text-slate-800">{item.name}</h3>
        <StatusBadge status={item.status} />
      </div>

      {item.category && (
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-brand-700">{item.category}</p>
      )}

      {item.note && (
        <p className="mb-3 flex gap-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800">
          <Info size={14} className="mt-0.5 shrink-0" /> {item.note}
        </p>
      )}

      {missing.length > 0 && (
        <p className="mb-3 text-xs text-slate-500">
          Sahi result ke liye profile mein bharein:{' '}
          <Link to="/profile" className="font-medium text-brand-700 hover:underline">{missing.join(', ')}</Link>
        </p>
      )}

      <Link
        to={`/schemes/${item.slug}`}
        className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-brand-700 hover:underline"
      >
        Details dekhein <ArrowRight size={16} />
      </Link>
    </div>
  );
}