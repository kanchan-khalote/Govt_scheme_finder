import { CheckCircle2, HelpCircle, ShieldQuestion } from 'lucide-react';

const STYLES = {
  eligible: { label: 'Eligible', cls: 'bg-emerald-50 text-emerald-700', Icon: CheckCircle2 },
  possible: { label: 'Possibly eligible', cls: 'bg-amber-50 text-amber-700', Icon: ShieldQuestion },
  need_more_info: { label: 'Aur jaankaari chahiye', cls: 'bg-sky-50 text-sky-700', Icon: HelpCircle },
};

export default function StatusBadge({ status }) {
  const s = STYLES[status] || STYLES.need_more_info;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${s.cls}`}>
      <s.Icon size={14} /> {s.label}
    </span>
  );
}