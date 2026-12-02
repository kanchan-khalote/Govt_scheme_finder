import { useEffect, useState } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import api from '../services/api.js';
import SchemeCard from '../components/Schemecard.jsx';

const TABS = [
  { key: 'all', label: 'Sab' },
  { key: 'eligible', label: 'Eligible' },
  { key: 'possible', label: 'Possibly eligible' },
  { key: 'need_more_info', label: 'Aur jaankaari chahiye' },
];

export default function Matches() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('all');

  useEffect(() => {
    api
      .get('/schemes/match')
      .then((res) => setData(res.data))
      .catch(() => setError('Schemes load nahi ho payi, thodi der baad try karein'));
  }, []);

  if (error) {
    return (
      <p className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
        <AlertCircle size={16} /> {error}
      </p>
    );
  }

  if (!data) {
    return (
      <div className="flex justify-center py-20 text-brand-700">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const shown = tab === 'all' ? data.results : data.results.filter((r) => r.status === tab);

  return (
    <div>
      <h1 className="text-xl font-semibold text-slate-800">Matching Schemes</h1>
      <p className="mb-5 text-sm text-slate-500">
        {data.total} schemes mein se {data.count} aapki profile se match karti hain.
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              tab === t.key ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-brand-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="rounded-xl bg-white p-5 text-sm text-slate-500 shadow-sm">Is section mein koi scheme nahi hai.</p>
      ) : (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((r) => <SchemeCard key={r.slug} item={r} />)}
        </div>
      )}

      <p className="mt-6 text-center text-xs text-slate-400">{data.disclaimer}</p>
    </div>
  );
}