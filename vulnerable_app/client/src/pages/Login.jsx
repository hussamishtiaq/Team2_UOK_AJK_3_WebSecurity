import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import { api } from '../api.js';
import { BrandMark, BrandName, ErrorBox } from '../ui.jsx';

const HIGHLIGHTS = [['01', 'One workspace'], ['A–Z', 'Workplace directory'], ['02', 'Access levels']];

export default function Login({ quick, build, onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(event) {
    event.preventDefault();
    if (!form.username) return setError('Enter your username.');
    setBusy(true);
    setError('');
    try {
      const { user } = await api(quick ? '/api/auth/quick-login' : '/api/auth/login', form);
      onLogin(user);
      navigate('/dashboard');
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1.08fr_0.92fr]">
      <section className="rings relative hidden flex-col overflow-hidden bg-night px-[7%] py-10 text-white lg:flex">
        <div className="relative flex items-center gap-3"><BrandMark /><BrandName /></div>
        <div className="relative my-auto max-w-xl animate-rise py-12">
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#a8b6cf]"><span aria-hidden className="size-2 rounded-full bg-mint ring-4 ring-mint/15" /> PEOPLE OPERATIONS PLATFORM</p>
          <h2 className="mt-6 text-4xl leading-[1.12] font-extrabold tracking-[-0.04em]">Great work<br />starts with<br /><span className="text-lilac">great people.</span></h2>
          <p className="mt-6 max-w-md leading-relaxed text-[#9eabc0]">A single workspace for your profile, company policies and everyday services.</p>
          <dl className="mt-12 flex gap-12">
            {HIGHLIGHTS.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-1"><dt className="text-sm text-[#8593aa]">{label}</dt><dd className="font-display text-2xl font-bold">{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <div className="flex min-h-screen flex-col px-6 py-8 sm:px-[8%]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-bold tracking-[0.14em] text-muted">EMPLOYEE PORTAL</p>
        </div>
        <main className="m-auto w-full max-w-sm animate-rise py-10">
          <div className="mb-8 flex items-center gap-3 lg:hidden"><BrandMark /><BrandName /></div>
          <p className="eyebrow">{quick ? 'Quick login' : 'Welcome back'}</p>
          <h1 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight">Sign in to your<br />workspace.</h1>
          <p className="mt-3 mb-8 text-muted">{quick ? 'A separate login path used for the authentication test.' : 'Enter your account details to continue.'}</p>
          <form onSubmit={submit} noValidate className="space-y-5">
            {error && <ErrorBox>{error}</ErrorBox>}
            <label className="block text-sm font-bold">Username
              <span className="field mt-2 font-normal">
                <UserRound className="size-5" aria-hidden />
                <input name="username" value={form.username} onChange={change} placeholder="Your username" autoComplete="username" maxLength={200} autoFocus />
              </span>
            </label>
            <label className="block text-sm font-bold">Password
              <span className="field mt-2 font-normal">
                <LockKeyhole className="size-5" aria-hidden />
                <input name="password" type={show ? 'text' : 'password'} value={form.password} onChange={change} placeholder="Your password" autoComplete="current-password" maxLength={200} />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="cursor-pointer rounded p-1 hover:text-brand">
                  {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </span>
            </label>
            <button className="btn h-12 w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in to portal'} <ArrowUpRight className="size-5" aria-hidden /></button>
          </form>
          <p className="mt-6 flex items-center justify-between rounded-xl border border-line p-4 text-sm">
            <span className="text-muted">{quick ? 'Prefer the usual way?' : 'Testing the second path?'}</span>
            <Link className="inline-flex items-center gap-1 font-bold text-brand hover:underline" to={quick ? '/login' : '/quick-login'}>{quick ? 'Normal sign in' : 'Quick login'} <ArrowUpRight className="size-4" aria-hidden /></Link>
          </p>
        </main>
      </div>
    </div>
  );
}
