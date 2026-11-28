import { useOutletContext, useParams } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useData } from '../useData.js';
import { Avatar, ErrorBox, Loading, PageHeading } from '../ui.jsx';

const Detail = ({ label, value }) => (<div className="min-w-0"><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 font-bold break-all">{value}</dd></div>);

export default function Profile() {
  const { id } = useParams();
  const { user } = useOutletContext();
  const { data, error, loading } = useData(`/api/profiles/${encodeURIComponent(id)}`);
  if (loading) return <Loading />;
  if (error) return <ErrorBox>{error.status === 403 ? 'Access denied. You can only view your own profile.' : error.message}</ErrorBox>;
  const { profile } = data;
  return (
    <>
      <PageHeading eyebrow="Employee profile" title={profile.displayName} text="Name and contact details." />
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <section className="card overflow-hidden p-0 sm:p-0">
          <div className="rings relative h-32 overflow-hidden bg-linear-to-r from-panel via-[#344d7c] to-[#6379c9]" />
          <div className="relative -mt-10 flex flex-wrap items-end gap-4 px-6">
            <Avatar name={profile.displayName} className="size-24 rounded-3xl border-4 border-white text-2xl" />
            <div className="pb-1"><h2 className="text-xl font-extrabold">{profile.displayName}</h2><p className="text-sm text-muted">Profile ID {profile.id}</p></div>
          </div>
          <div className="p-6">
            <p className="eyebrow">Personal information</p>
            <dl className="mt-5 grid gap-6 sm:grid-cols-2">
              <Detail label="Full name" value={profile.displayName} />
              <Detail label="Email address" value={profile.email} />
              <Detail label="Profile ID" value={profile.id} />
              <Detail label="Data type" value="Synthetic lab record" />
            </dl>
          </div>
        </section>
        <section className="card self-start">
          <p className="eyebrow">Your session</p>
          <h2 className="mt-1 text-lg font-bold">Viewing as</h2>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#eaf8f1] px-3 py-2 text-sm font-semibold text-[#23805c]"><span aria-hidden className="size-1.5 rounded-full bg-mint" /> Active</p>
          <dl className="mt-5 space-y-5 border-t border-line pt-5">
            <Detail label="Signed in as" value={user.username} />
            <Detail label="Access level" value={user.role === 'admin' ? 'Administrator' : 'Employee'} />
            <Detail label="Workspace" value="Northstar HQ" />
          </dl>
          <p className="mt-5 flex gap-3 rounded-lg bg-[#f4f6fd] p-3 text-sm text-[#5566ad]"><Shield className="size-5 shrink-0" aria-hidden /> Profile information comes from the employee directory.</p>
        </section>
      </div>
    </>
  );
}
