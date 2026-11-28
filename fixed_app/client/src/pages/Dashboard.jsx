import { Link } from 'react-router-dom';
import { ArrowUpRight, BadgeCheck, BookOpen, CheckCircle2, Hash, KeyRound, Search, Shield, UserRound } from 'lucide-react';
import { useData } from '../useData.js';
import { Chip, ErrorBox, Loading, PageHeading, QuickAction, Stat } from '../ui.jsx';

const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

// Decorative orbit with facts about the current session.
function Orbit({ user }) {
  const card = 'absolute flex animate-float items-center gap-2 rounded-xl border border-white/10 bg-[#253858] px-3 py-2 text-xs whitespace-nowrap shadow-lg';
  return (
    <div aria-hidden className="relative hidden h-60 w-80 shrink-0 items-center justify-center xl:flex">
      <div className="absolute size-56 rounded-full border border-[#7187bd]/25" />
      <div className="absolute size-40 animate-orbit rounded-full border border-dashed border-[#7187bd]/40" />
      <div className="flex size-20 items-center justify-center rounded-3xl bg-brand shadow-[0_0_64px_rgb(101_126_242/0.45)]"><UserRound className="size-9" /></div>
      <div className={`${card} top-2 left-2`}><span className="size-1.5 rounded-full bg-mint" /> Session active</div>
      <div className={`${card} top-24 -right-2 [animation-delay:-2s]`}><BadgeCheck className="size-4 text-mint" /> {user.role === 'admin' ? 'Administrator' : 'Employee'}</div>
      <div className={`${card} bottom-2 left-6 [animation-delay:-4s]`}><Hash className="size-4 text-lilac" /> Profile {user.id}</div>
    </div>
  );
}

export default function Dashboard() {
  const { data, error, loading } = useData('/api/dashboard');
  const directory = useData('/api/resources');
  if (loading) return <Loading />;
  if (error) return <ErrorBox>{error.message}</ErrorBox>;
  const { user, marker } = data;
  const records = directory.data?.records ?? [];

  return (
    <>
      <PageHeading eyebrow="Your workspace" title={`${greeting()}, ${user.displayName.split(' ')[0]}.`} text="Here is what you can do in your portal today.">
        <Chip icon={CheckCircle2}>Logged in</Chip>
      </PageHeading>

      <section className="rings relative flex items-center justify-between gap-6 overflow-hidden rounded-2xl bg-panel p-6 text-white sm:p-10">
        <div className="relative">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#b3c0da]"><span aria-hidden className="size-1.5 rounded-full bg-mint" /> YOUR PORTAL, ONE PLACE</p>
          <h2 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">Welcome, {user.displayName}.<br /><span className="text-lilac">Make today count.</span></h2>
          <p className="mt-3 max-w-md text-[#a7b4cb]">Check your profile, find a company policy, or look up a workplace service.</p>
          <a href="/search" className="mt-5 inline-flex items-center gap-2 font-bold text-[#c3ceff] hover:text-white">Explore the directory <ArrowUpRight className="size-4" aria-hidden /></a>
        </div>
        <Orbit user={user} />
      </section>

      <div>
        <p className="eyebrow">At a glance</p>
        <h2 className="mt-1 mb-4 text-lg font-bold">Your account overview</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat icon={UserRound} label="Username" value={<span className="normal-case">{user.username}</span>} note="Signed-in identity" tone="blue" />
          <Stat icon={Shield} label="Your access" value={user.role === 'admin' ? 'Administrator' : 'Employee'} note="Current account permissions" tone="amber" />
          <Stat icon={BookOpen} label="Directory records" value={records.length || '—'} note="Policies, services and guides" tone="violet" />
          <Stat icon={KeyRound} label="Session marker" value={<span className="font-mono text-sm normal-case">{marker}</span>} note="Confirms you are signed in" tone="green" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <section className="card">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div><p className="eyebrow">Workplace directory</p><h2 className="mt-1 text-lg font-bold">Start here</h2></div>
            <a href="/search" className="inline-flex items-center gap-1 text-sm font-bold text-brand">View all <ArrowUpRight className="size-4" aria-hidden /></a>
          </div>
          {directory.error && <ErrorBox>{directory.error.message}</ErrorBox>}
          <ul>
            {records.slice(0, 5).map(([title, category, summary]) => (
              <li key={title}>
                <a href={`/search?q=${encodeURIComponent(title)}`} className="group flex items-center gap-3 border-t border-line py-3">
                  <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e7ecff] font-bold text-[#4a5fc4]">{title[0]}</span>
                  <span className="min-w-0 flex-1"><span className="block font-bold">{title}</span><span className="block truncate text-sm text-muted">{summary}</span></span>
                  <span className="hidden text-xs font-bold text-[#23805c] sm:block">{category}</span>
                  <ArrowUpRight className="size-4 text-[#a2adbd] group-hover:text-brand" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <p className="eyebrow">Quick actions</p>
          <h2 className="mt-1 text-lg font-bold">Make it happen.</h2>
          <p className="mb-4 text-sm text-muted">Jump into the tools you use most.</p>
          <QuickAction icon={UserRound} tone="violet" title="My profile" text="Review your information" to={`/profile/${user.id}`} />
          <QuickAction icon={Search} tone="amber" title="Search the directory" text="Find a policy or service" href="/search" />
          {user.role === 'admin' && <QuickAction icon={Shield} title="Administration" text="Review portal accounts" to="/admin" />}
        </section>
      </div>
    </>
  );
}
