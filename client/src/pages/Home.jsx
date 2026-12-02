import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserRound, Sparkles, MessageCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../context/Authcontext.jsx';
import api from '../services/api.js';
import SchemeCard from '../components/Schemecard.jsx';

const PROFILE_FIELDS = ['age', 'gender', 'state', 'annualIncome', 'category', 'occupation'];
const filled = (v) => v !== undefined && v !== null && v !== '';

function Stat({ label, value, cls }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <p className={`text-2xl font-bold ${cls}`}>{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({});
  const [matches, setMatches] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/users/me'), api.get('/schemes/match')])
      .then(([me, match]) => {
        setProfile(me.data.profile || {});
        setMatches(match.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const done = PROFILE_FIELDS.filter((f) => filled(profile[f])).length;
  const percent = Math.round((done / PROFILE_FIELDS.length) * 100);
  const results = matches?.results || [];
  const count = (s) => results.filter((r) => r.status === s).length;

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-brand-700">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-linear-to-r from-brand-700 to-accent-700 p-6 text-white shadow sm:p-8">
        <h1 className="text-2xl font-bold">Namaste, {user.name}! 👋</h1>
        <p className="mt-1 text-sm text-white/85">
       Ask questions according to your profile or, Direct.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/matches" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50">
            <Sparkles size={16} /> matching schemes
          </Link>
          <Link to="/chat" className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-medium hover:bg-white/25">
            <MessageCircle size={16} /> Ask questions
          </Link>
        </div>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Profile {percent}% complete</h2>
          {percent < 100 && (
            <Link to="/profile" className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline">
              <UserRound size={16} />complete
            </Link>
          )}
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${percent}%` }} />
        </div>
        {percent < 100 && (
          <p className="mt-2 text-xs text-slate-500">
            Jitni poori profile, utna sahi result. Hum Aadhaar ya phone number nahi mangte.
          </p>
        )}
      </section>

      {matches && (
        <>
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Total schemes" value={matches.total} cls="text-slate-800" />
            <Stat label="Eligible" value={count('eligible')} cls="text-emerald-600" />
            <Stat label="Possibly eligible" value={count('possible')} cls="text-amber-600" />
            <Stat label="Aur jaankaari chahiye" value={count('need_more_info')} cls="text-sky-600" />
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">Top schemes for you</h2>
              <Link to="/matches" className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline">
                See all results <ArrowRight size={16} />
              </Link>
            </div>
            {results.length === 0 ? (
              <p className="rounded-xl bg-white p-5 text-sm text-slate-500 shadow-sm">
                No mactching schemes, check your profile.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-3">
                {results.slice(0, 3).map((r) => <SchemeCard key={r.slug} item={r} />)}
              </div>
            )}
          </section>

          <p className="text-center text-xs text-slate-400">{matches.disclaimer}</p>
        </>
      )}
    </div>
  );
}