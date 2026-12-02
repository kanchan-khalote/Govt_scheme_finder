import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, ExternalLink, CalendarCheck, Loader2, AlertCircle, Info,
  FileText, Gift, ListChecks, FileCheck, MousePointerClick,
} from 'lucide-react';
import api from '../services/api.js';

const ICONS = {
  Overview: FileText,
  Benefits: Gift,
  Eligibility: ListChecks,
  'Documents Required': FileCheck,
  'How to Apply': MousePointerClick,
};

const ruleChips = (e = {}) => {
  const chips = [];
  if (e.minAge != null || e.maxAge != null) chips.push(`Age: ${e.minAge ?? '-'} se ${e.maxAge ?? '-'} saal`);
  if (e.maxIncome != null) chips.push(`Family income: Rs ${e.maxIncome.toLocaleString('en-IN')} tak`);
  if (Array.isArray(e.states)) chips.push(`State: ${e.states.join(', ')}`);
  if (e.gender && e.gender !== 'ALL') chips.push(`Gender: ${e.gender}`);
  if (Array.isArray(e.categories)) chips.push(`Category: ${e.categories.join(', ')}`);
  if (Array.isArray(e.occupations)) chips.push(`Occupation: ${e.occupations.join(', ')}`);
  return chips;
};

export default function SchemeDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setData(null);
    api
      .get(`/schemes/${slug}`)
      .then((res) => setData(res.data))
      .catch((err) =>
        setError(err.response?.status === 404 ? 'Ye scheme nahi mili' : 'Scheme load nahi ho payi')
      );
  }, [slug]);

  if (error) {
    return (
      <div>
        <Link to="/matches" className="mb-4 inline-flex items-center gap-1 text-sm text-brand-700 hover:underline">
          <ArrowLeft size={16} /> Wapas
        </Link>
        <p className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={16} /> {error}
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex justify-center py-20 text-brand-700">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const { scheme, disclaimer } = data;
  const chips = ruleChips(scheme.eligibility);

  return (
  <div className="mx-auto max-w-4xl space-y-5">
      <Link to="/matches" className="inline-flex items-center gap-1 text-sm text-brand-700 hover:underline">
        <ArrowLeft size={16} /> Matching schemes
      </Link>

      <div className="rounded-2xl bg-linear-to-r from-brand-700 to-accent-700 p-6 text-white shadow">
        {scheme.category && (
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-white/80">{scheme.category}</p>
        )}
        <h1 className="text-xl font-bold sm:text-2xl">{scheme.name}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <a
            href={scheme.sourceUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-medium text-brand-700 hover:bg-brand-50"
          >
            <ExternalLink size={16} /> Official site
          </a>
          <span className="inline-flex items-center gap-1 text-white/85">
            <CalendarCheck size={16} /> Last updated: {scheme.lastChecked}
          </span>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="mb-3 font-semibold text-slate-800">Eligibility ke rules (short mein)</h2>
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <span key={c} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">{c}</span>
            ))}
          </div>
          {scheme.eligibility?.needsOfficialCheck && scheme.eligibility?.conditionNote && (
            <p className="mt-3 flex gap-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800">
              <Info size={14} className="mt-0.5 shrink-0" /> {scheme.eligibility.conditionNote}
            </p>
          )}
        </div>
      )}

      {scheme.sections.map((s) => {
        const Icon = ICONS[s.title] || FileText;
        return (
          <section key={s.title} className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="mb-2 flex items-center gap-2 font-semibold text-slate-800">
              <Icon size={18} className="text-brand-600" /> {s.title}
            </h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">{s.text}</p>
          </section>
        );
      })}

      <p className="text-center text-xs text-slate-400">{disclaimer}</p>
    </div>
  );
}