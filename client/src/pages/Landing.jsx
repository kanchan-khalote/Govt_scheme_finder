import { Link } from 'react-router-dom';
import {
  Landmark, UserRound, Sparkles, MessageCircle, ShieldCheck,
  CalendarCheck, ExternalLink, ArrowRight, SearchX,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Schemes matched to your profile',
    text: 'Get a list of schemes based on your age, state, income and category. Matching is done with clear rules, not AI guesswork.',
  },
  {
    icon: MessageCircle,
    title: 'Ask in your own language',
    text: 'Ask in Hindi, Hinglish or English. Answers come from official scheme documents.',
  },
  {
    icon: ShieldCheck,
    title: 'Answers with sources',
    text: 'Every answer shows the scheme name, the section it came from and the official link.',
  },
  {
    icon: SearchX,
    title: 'Honest when it does not know',
    text: 'If the documents do not contain the answer, we say so and point you to the official site instead of guessing.',
  },
];

const STEPS = [
  { icon: UserRound, title: 'Fill your profile', text: 'A short form. No Aadhaar or phone number needed.' },
  { icon: Sparkles, title: 'See your schemes', text: 'Eligible, possibly eligible and needs-more-info schemes are shown separately.' },
  { icon: MessageCircle, title: 'Ask questions', text: 'Documents, benefits or how to apply, answered right in the chat.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-linear-to-r from-brand-700 to-accent-700">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-bold text-white">
            <Landmark size={22} /> Scheme Finder
          </div>
          <nav className="flex items-center gap-2">
            <Link to="/login" className="rounded-md px-3 py-1.5 text-sm font-medium text-white/90 hover:bg-white/10">
              Login
            </Link>
            <Link to="/signup" className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-50">
              Sign up
            </Link>
          </nav>
        </div>
      </header>

      <section className="bg-linear-to-br from-brand-700 via-brand-600 to-accent-700 pb-16 pt-12 text-white sm:pt-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            Find the right government scheme for you
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            Fill in your profile, see the schemes you match, and get answers to your questions from official documents.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/signup" className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-brand-700 hover:bg-brand-50">
              Get started <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="inline-flex items-center rounded-lg bg-white/15 px-6 py-3 font-medium hover:bg-white/25">
              Already have an account? Login
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-xl font-semibold text-slate-800 sm:text-2xl">Why Scheme Finder</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-slate-800">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-xl font-semibold text-slate-800 sm:text-2xl">How it works</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white">
                  <Icon size={22} />
                </div>
                <p className="text-xs font-medium text-brand-700">Step {i + 1}</p>
                <h3 className="font-semibold text-slate-800">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="flex items-center gap-2 font-semibold text-amber-900">
            <CalendarCheck size={18} /> Please note
          </h2>
          <p className="mt-2 text-sm text-amber-900/90">
            The information here is a snapshot taken from official government websites, and every scheme shows
            a "last updated" date. Always confirm on the official site before you apply.
          </p>
          <p className="mt-2 flex items-center gap-1 text-sm font-medium text-amber-900">
            <ExternalLink size={14} /> Each scheme comes with its official link.
          </p>
        </div>

        <div className="mt-10 text-center">
          <Link to="/signup" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700">
            Create a free account <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        Scheme Finder is a student project. It is not an official government website.
      </footer>
    </div>
  );
}