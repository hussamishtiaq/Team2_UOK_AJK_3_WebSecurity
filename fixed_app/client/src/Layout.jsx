import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, LayoutDashboard, LogOut, Menu, Search, Shield, UserRound } from 'lucide-react';
import { api } from './api.js';
import { Avatar, BrandMark, BrandName, ErrorBox } from './ui.jsx';

export default function Layout({ user, build, onLogout }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [error, setError] = useState('');
  // Labels hide on narrow screens, and on wide screens when the sidebar is collapsed.
  const wide = collapsed ? 'hidden' : 'hidden md:block';
  const title = pathname.startsWith('/admin') ? 'Administration' : pathname === `/profile/${user.id}` ? 'My profile' : pathname.startsWith('/profile') ? 'Employee profile' : 'Overview';
  const link = ({ isActive }) =>
    `flex h-11 items-center gap-3 rounded-lg px-3 font-medium transition ${collapsed ? 'justify-center' : 'justify-center md:justify-start'} ${isActive ? 'bg-raise text-white shadow-[inset_3px_0_#7388ff] [&>svg]:text-lilac' : 'text-[#aab6ca] hover:bg-raise hover:text-white'}`;
  const items = [
    ['Overview', '/dashboard', LayoutDashboard],
    ['Search', '/search', Search, true], // server-rendered page, so a normal link
    ['My profile', `/profile/${user.id}`, UserRound],
    ...(user.role === 'admin' ? [['Administration', '/admin', Shield]] : []),
  ];

  async function logout() {
    try {
      await api('/api/auth/logout', {});
      onLogout();
      navigate('/login');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="min-h-screen">
      <aside className={`fixed inset-y-0 left-0 z-10 flex w-16 flex-col overflow-y-auto bg-side px-2 py-6 transition-[width] ${collapsed ? '' : 'md:w-62 md:px-4'}`}>
        <div className={`flex items-center gap-3 pb-8 text-white ${collapsed ? 'justify-center' : 'justify-center md:justify-start md:px-1'}`}>
          {!collapsed && <BrandMark />}
          <BrandName className={wide} />
          <button onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand menu' : 'Collapse menu'} aria-expanded={!collapsed} className={`hidden cursor-pointer rounded-lg p-2 text-[#91a0b8] hover:bg-raise hover:text-white md:block ${collapsed ? '' : 'ml-auto'}`}>
            <Menu className="size-5" />
          </button>
        </div>
        <p className={`${wide} px-3 pb-3 text-xs font-bold tracking-[0.14em] text-[#7585a1]`}>WORKSPACE</p>
        <nav aria-label="Main" className="grid gap-1">
          {items.map(([label, to, Icon, external]) => {
            const body = (<><Icon className="size-5 shrink-0" aria-hidden /><span className={wide}>{label}</span></>);
            return external
              ? <a key={label} href={to} title={label} aria-label={label} className={link({ isActive: false })}>{body}</a>
              : <NavLink key={label} to={to} title={label} aria-label={label} className={link}>{body}</NavLink>;
          })}
        </nav>
        <div className="mt-auto grid gap-4 pt-6">
          <div className={collapsed ? 'hidden' : 'hidden rounded-xl border border-[#263752] bg-[#192842] p-4 md:block'}>
            <p className="font-bold text-[#e5ebf6]">Need something?</p>
            <p className="mt-1 text-sm text-[#94a2b8]">Policies and guides are in the workplace directory.</p>
            <a href="/search" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-lilac">Open directory <ArrowUpRight className="size-4" aria-hidden /></a>
          </div>
          <button onClick={logout} aria-label="Sign out" title="Sign out" className={`flex h-11 cursor-pointer items-center gap-3 rounded-lg px-3 font-medium text-[#aab6ca] hover:bg-rose-500/20 hover:text-white ${collapsed ? 'justify-center' : 'justify-center md:justify-start'}`}>
            <LogOut className="size-5 shrink-0" aria-hidden /><span className={wide}>Sign out</span>
          </button>
          <div className={`flex items-center gap-3 border-t border-[#27354b] pt-4 ${collapsed ? 'justify-center' : 'justify-center md:justify-start'}`}>
            <Avatar name={user.displayName} />
            <p className={`${wide} min-w-0`}><span className="block truncate font-bold text-[#edf1f8]">{user.displayName}</span><span className="block text-sm text-[#8190a8]">{user.role === 'admin' ? 'Administrator' : 'Employee'}</span></p>
          </div>
        </div>
      </aside>

      <div className={`ml-16 flex min-h-screen min-w-0 flex-col transition-[margin] ${collapsed ? '' : 'md:ml-62'}`}>
        <header className="flex min-h-18 flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 sm:px-10">
          <p className="flex items-center gap-3 text-sm text-muted"><span className="hidden sm:inline">Workspace</span><span aria-hidden className="hidden text-[#c9d1dc] sm:inline">/</span><strong className="text-ink">{title}</strong></p>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 text-sm text-muted lg:flex"><CalendarDays className="size-4" aria-hidden /> {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            <Avatar name={user.displayName} className="size-9 rounded-lg text-xs" />
          </div>
        </header>
        <main key={pathname} className="mx-auto w-full max-w-7xl flex-1 animate-rise space-y-6 px-4 py-8 sm:px-10">
          {error && <ErrorBox>{error}</ErrorBox>}
          <Outlet context={{ user, build }} />
        </main>
      </div>
    </div>
  );
}
