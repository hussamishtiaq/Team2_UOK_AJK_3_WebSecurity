import { Link } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, Command, Loader2 } from 'lucide-react';

export const Loading = ({ label = 'Loading' }) => (
  <p role="status" className="flex min-h-48 items-center justify-center gap-3 text-muted">
    <Loader2 className="size-6 animate-spin text-brand" aria-hidden /> {label}…
  </p>
);

export const ErrorBox = ({ children }) => (
  <p role="alert" className="flex animate-rise items-start gap-3 rounded-[10px] border border-[#ffd9d5] bg-[#fff1f0] px-4 py-3 font-medium text-[#a8352e]">
    <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden /> <span>{children}</span>
  </p>
);

export const BrandMark = () => (
  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-[0_8px_24px_rgb(82_109_242/0.35)]">
    <Command className="size-5" aria-hidden />
  </span>
);

export const BrandName = ({ className = '' }) => (
  <span className={`font-display text-sm font-extrabold tracking-[0.16em] ${className}`}>NORTHSTAR<span className="text-lilac">.</span></span>
);

const initials = (name) => name.split(/[\s_]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

export const Avatar = ({ name, className = 'size-10 rounded-xl text-sm' }) => (
  <span aria-hidden className={`flex shrink-0 items-center justify-center bg-[#e7ecff] font-bold text-[#4a5fc4] ${className}`}>{initials(name)}</span>
);

export const PageHeading = ({ eyebrow, title, text, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-1 text-muted">{text}</p>
    </div>
    {children}
  </div>
);

export const Chip = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-muted"><Icon className="size-4" aria-hidden /> {children}</span>
);

const TONES = { blue: 'bg-[#edf1ff] text-[#4d66d6]', violet: 'bg-[#f3edff] text-[#7f5cc9]', green: 'bg-[#e9f8f1] text-[#23805c]', amber: 'bg-[#fff4e5] text-[#b5761b]' };

export const Stat = ({ icon: Icon, label, value, note, tone = 'blue' }) => (
  <div className="card min-w-0">
    <span className={`flex size-10 items-center justify-center rounded-xl ${TONES[tone]}`}><Icon className="size-5" aria-hidden /></span>
    <p className="mt-4 text-sm text-muted">{label}</p>
    <p className="mt-1 font-display text-xl font-extrabold break-words capitalize">{value}</p>
    <p className="mt-1 text-xs text-[#8f9aac]">{note}</p>
  </div>
);

export const QuickAction = ({ icon: Icon, tone = 'blue', title, text, to, href }) => {
  const body = (
    <>
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${TONES[tone]}`}><Icon className="size-5" aria-hidden /></span>
      <span className="min-w-0 flex-1"><span className="block font-bold">{title}</span><span className="block text-sm text-muted">{text}</span></span>
      <ArrowUpRight className="size-4 text-[#a2adbd] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" aria-hidden />
    </>
  );
  const style = 'group flex items-center gap-3 border-t border-line py-3';
  return href ? <a href={href} className={style}>{body}</a> : <Link to={to} className={style}>{body}</Link>;
};
