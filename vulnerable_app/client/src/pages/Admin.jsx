import { useLocation, useOutletContext } from 'react-router-dom';
import { Shield, ShieldCheck, UserRound, Users } from 'lucide-react';
import { useData } from '../useData.js';
import { Avatar, Chip, ErrorBox, Loading, PageHeading, Stat } from '../ui.jsx';

export default function Admin() {
  // The page address query (for example ?role=...) is passed to the API as is.
  // Whether the server trusts it is decided by the server build.
  const { search } = useLocation();
  const { user } = useOutletContext();
  const { data, error, loading } = useData(`/api/admin${search}`);
  if (loading) return <Loading />;
  if (error) return <ErrorBox>{error.status === 403 ? 'Access denied. This page is for administrators only.' : error.message}</ErrorBox>;
  const admins = data.users.filter((u) => u.role === 'admin').length;
  return (
    <>
      <PageHeading eyebrow="Organization control" title="Administration" text="A view of the accounts in your portal.">
        <Chip icon={Shield}>Admin area</Chip>
      </PageHeading>
      <section className="rings relative flex flex-wrap items-center gap-5 overflow-hidden rounded-2xl bg-panel p-6 text-white">
        <span className="relative flex size-14 items-center justify-center rounded-2xl bg-brand"><ShieldCheck className="size-7" aria-hidden /></span>
        <div className="relative min-w-0"><p className="text-xs font-bold tracking-[0.14em] text-[#a8b7d2]">ACCESS MARKER</p><h2 className="mt-1 text-xl font-bold break-all">{data.marker}</h2></div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={Users} label="Accounts" value={data.users.length} note="All portal accounts" tone="blue" />
        <Stat icon={UserRound} label="Employees" value={data.users.length - admins} note="Standard access" tone="green" />
        <Stat icon={ShieldCheck} label="Administrators" value={admins} note="Elevated access" tone="violet" />
        <Stat icon={Shield} label="Your account role" value={user.role} note="From your session" tone="amber" />
      </div>
      <section className="card">
        <p className="eyebrow">Directory</p>
        <h2 className="mt-1 mb-4 text-lg font-bold">Portal accounts</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead><tr className="border-b border-line text-sm text-muted"><th className="py-3 pr-4 font-medium">ID</th><th className="py-3 pr-4 font-medium">Username</th><th className="py-3 font-medium">Role</th></tr></thead>
            <tbody>
              {data.users.map((u) => (
                <tr key={u.id} className="border-b border-line last:border-0 hover:bg-canvas">
                  <td className="py-3 pr-4 text-muted">{u.id}</td>
                  <td className="py-3 pr-4"><span className="flex items-center gap-3 font-bold"><Avatar name={u.username} /> {u.username}</span></td>
                  <td className="py-3"><span className={`rounded-md px-3 py-1 text-sm font-bold capitalize ${u.role === 'admin' ? 'bg-[#f3edff] text-[#7f5cc9]' : 'bg-[#e9f8f1] text-[#23805c]'}`}>{u.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
