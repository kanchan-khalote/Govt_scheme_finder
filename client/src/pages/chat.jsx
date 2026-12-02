import { useEffect, useRef, useState } from 'react';
import {
  Send, Loader2, Bot, User, ExternalLink, CalendarCheck, AlertCircle, SearchX,
} from 'lucide-react';
import api from '../services/api.js';

const SUGGESTIONS = [
  'Ladli Behna yojana ke liye kaun se documents chahiye?',
  'Free ilaj 5 lakh tak kaun si scheme deti hai?',
  'Construction worker ke liye health scheme',
];

function Sources({ sources }) {
  if (!sources?.length) return null;
  return (
    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
      <p className="text-xs font-medium text-slate-500">Sources</p>
      {sources.map((s) => (
        <div key={s.id} className="rounded-lg bg-slate-50 p-2.5 text-xs text-slate-600">
          <p className="font-medium text-slate-700">
            [{s.id}] {s.schemeName} - {s.sectionTitle}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <CalendarCheck size={12} /> Last updated: {s.lastChecked}
            </span>
            {s.sourceUrl && (
              <a
                href={s.sourceUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-brand-700 hover:underline"
              >
                <ExternalLink size={12} /> Official site
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function BotMessage({ m }) {
  if (m.error) {
    return (
      <p className="flex items-center gap-2 text-sm text-red-700">
        <AlertCircle size={16} className="shrink-0" /> {m.text}
      </p>
    );
  }

  return (
    <>
      {!m.found && (
        <p className="mb-1 flex items-center gap-1 text-xs font-medium text-amber-700">
          <SearchX size={14} /> Information not found
        </p>
      )}
      <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">{m.text}</p>

      {!m.found && m.officialLink && (
        <a
          href={m.officialLink} target="_blank" rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
        >
          <ExternalLink size={14} />check on official sites
        </a>
      )}

      <Sources sources={m.sources} />

      {m.disclaimer && <p className="mt-3 text-xs text-slate-400">{m.disclaimer}</p>}
    </>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text) => {
    const question = text.trim();
    if (!question || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await api.post('/chat', { question });
      setMessages((prev) => [...prev, { role: 'bot', ...data, text: data.answer }]);
    } catch (err) {
      const msg = err.response?.data?.message || 'Jawab nahi mil paya, thodi der baad try karein';
      setMessages((prev) => [...prev, { role: 'bot', error: true, text: msg }]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-9rem)] max-w-3xl flex-col rounded-2xl bg-white shadow">
      <div className="border-b border-slate-100 px-5 py-3">
        <h1 className="font-semibold text-slate-800">Scheme Chat</h1>
        <p className="text-xs text-slate-500">
          Ask questions in Hindi, English and Hinglish.
        </p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        {messages.length === 0 && (
          <div className="py-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <Bot size={24} />
            </div>
            <p className="mb-4 text-sm text-slate-500">Kuch is tarah puchein:</p>
            <div className="flex flex-col items-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s} onClick={() => send(s)}
                  className="rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm text-brand-700 transition hover:bg-brand-100"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="flex items-start justify-end gap-2">
              <p className="max-w-[80%] rounded-2xl rounded-tr-sm bg-brand-600 px-4 py-2.5 text-sm text-white">
                {m.text}
              </p>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                <User size={16} />
              </div>
            </div>
          ) : (
            <div key={i} className="flex items-start gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Bot size={16} />
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3">
                <BotMessage m={m} />
              </div>
            </div>
          )
        )}

        {loading && (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 size={16} className="animate-spin text-brand-600" /> Loading...
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={onSubmit} className="flex gap-2 border-t border-slate-100 p-3">
        <input
          type="text" value={input} onChange={(e) => setInput(e.target.value)}
          placeholder="Apna sawal likhein..." maxLength={500} autoComplete="off"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
        />
        <button
          type="submit" disabled={loading || !input.trim()}
          className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:opacity-50"
        >
          <Send size={16} /> send
        </button>
      </form>
    </div>
  );
}
