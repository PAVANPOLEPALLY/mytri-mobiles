import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Wrench, Mail, Lock, Loader2, ArrowLeft, ShieldCheck, LayoutDashboard } from 'lucide-react';

export function AdminLogin() {
  const { admin, login, signup, loading } = useAuth();
  const navigate = useNavigate();
  const { notify } = useToast();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { if (!loading && admin) navigate('/admin/dashboard'); }, [admin, loading, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = mode === 'login' ? await login(email, password) : await signup(name, email, password);
    setSubmitting(false);
    if (error) notify('error', error);
    else { notify('success', mode === 'login' ? 'Welcome back!' : 'Account created.'); navigate('/admin/dashboard'); }
  };

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950" />
      <div className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 -z-10 h-96 w-96 rounded-full bg-accent-500/20 blur-3xl" />
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> Back to site</Link>
        <div className="glass-card border-white/10 bg-white/5 p-8 text-white backdrop-blur-xl">
          <div className="mb-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-lg shadow-brand-500/30"><Wrench className="h-6 w-6" /></span>
            <h1 className="mt-4 font-display text-2xl font-bold">Admin {mode === 'login' ? 'Sign In' : 'Sign Up'}</h1>
            <p className="mt-1 text-sm text-slate-400">{mode === 'login' ? 'Access the FixIt Mobile admin panel' : 'Create an admin account to get started'}</p>
          </div>
          <form onSubmit={onSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">Name</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10" placeholder="Admin name" />
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pl-10 text-sm text-white placeholder-slate-500 transition focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10" placeholder="admin@fixitmobile.com" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pl-10 text-sm text-white placeholder-slate-500 transition focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10" placeholder="••••••••" />
              </div>
            </div>
            <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700 active:scale-[0.98] disabled:opacity-60">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />} {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-400">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="font-semibold text-brand-400 transition hover:text-brand-300">{mode === 'login' ? 'Sign up' : 'Sign in'}</button>
          </p>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500"><LayoutDashboard className="h-3.5 w-3.5" /> Protected by JWT · bcrypt password hashing</div>
      </div>
    </div>
  );
}
