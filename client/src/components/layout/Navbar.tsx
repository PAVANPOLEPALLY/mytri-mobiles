import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Wrench } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../../lib/utils';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/book', label: 'Book Repair' },
  { to: '/track', label: 'Track Repair' },
  { to: '/orders', label: 'My Orders' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 border-b border-slate-200/40 bg-white/85 backdrop-blur-xl transition duration-300 dark:border-slate-800 dark:bg-slate-950/85', scrolled ? 'shadow-sm' : 'shadow-none')}>
      <nav className="section flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/25"><Wrench className="h-5 w-5" /></span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Mytri</p>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">Mobiles</span>
          </div>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => cn('rounded-full px-3 py-2 text-sm font-medium transition', isActive ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white')}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label="Toggle theme" className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-300 bg-white/75 text-slate-600 transition hover:bg-white dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <Link to="/book" className="hidden btn-primary !px-4 !py-2 text-xs sm:inline-flex">Book Repair</Link>
          <Link to="/admin" className="hidden btn-secondary !px-4 !py-2 text-xs sm:inline-flex">Admin</Link>
          <button onClick={() => setOpen((v) => !v)} className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-300 bg-white/75 text-slate-600 md:hidden dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass border-t border-slate-200/60 md:hidden dark:border-slate-800">
          <div className="section flex flex-col gap-2 py-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => cn('rounded-2xl px-4 py-3 text-sm font-medium transition', isActive ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800')}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/book" className="btn-primary mt-2 w-full text-center">Book Repair</Link>
            <Link to="/admin" className="btn-secondary mt-2 w-full text-center">Admin Panel</Link>
          </div>
        </div>
      )}
    </header>
  );
}
