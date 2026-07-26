import { Link } from 'react-router-dom';
import { Wrench, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { CONTACT } from '../../lib/constants';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="section py-14">
        <div className="grid gap-10 lg:grid-cols-[1.8fr_1fr_1fr_1.4fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/20"><Wrench className="h-5 w-5" /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Mytri</p>
                <p className="text-xl font-bold text-white">Mobiles</p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Doorstep mobile repair pickup & delivery. We collect your device, fix it fast, and return it with a 90-day warranty.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-700 bg-slate-950 text-slate-400 transition hover:border-brand-500 hover:text-brand-500">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Quick Links</h4>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li><Link to="/products" className="transition hover:text-white">Shop Products</Link></li>
              <li><Link to="/book" className="transition hover:text-white">Book a Repair</Link></li>
              <li><Link to="/track" className="transition hover:text-white">Track Repair</Link></li>
              <li><Link to="/contact" className="transition hover:text-white">Contact</Link></li>
              <li><Link to="/admin" className="transition hover:text-white">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Contact</h4>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand-500" /> {CONTACT.phone}</li>
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand-500" /> {CONTACT.email}</li>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand-500" /> {CONTACT.address}</li>
              <li>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/90 px-3 py-2 text-sm text-brand-300 transition hover:bg-slate-800 hover:text-white">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Need help now?</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Book a pickup in minutes.</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Schedule repair pickup, upload photos, and get a status update instantly.</p>
            <Link to="/book" className="btn-primary mt-6 inline-flex w-full justify-center">Book Repair</Link>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mytri Mobiles. All rights reserved.</p>
          <p>Built for fast, dependable mobile repair.</p>
        </div>
      </div>
    </footer>
  );
}
