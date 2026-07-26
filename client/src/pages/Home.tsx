import { Link } from 'react-router-dom';
import {
  Wrench, Smartphone, BatteryCharging, MonitorSmartphone, Droplet, Zap,
  Truck, ShieldCheck, Clock, Wallet, Headphones, Star, ChevronRight,
  Phone, Mail, MapPin, Calendar, Package, CheckCircle, Sparkles, PlugZap,
  ScanLine, BadgeCheck, Cable, Battery, CircleDollarSign,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { CONTACT } from '../lib/constants';
import { useState } from 'react';

const services = [
  { icon: MonitorSmartphone, title: 'Screen Replacement', desc: 'Cracked or unresponsive displays restored to pristine clarity.' },
  { icon: BatteryCharging, title: 'Battery Replacement', desc: 'Restore all-day battery life with genuine OEM cells.' },
  { icon: Droplet, title: 'Water Damage Recovery', desc: 'Ultrasonic cleaning and component-level revival.' },
  { icon: Zap, title: 'Charging Port Fix', desc: 'Fast, reliable charging port replacements and cleaning.' },
  { icon: Smartphone, title: 'Software & OS', desc: 'Flashing, jailbreak reversal, and bootloop resolution.' },
  { icon: ShieldCheck, title: 'Mobile Screen Unlocks', desc: 'Unlocking assistance for forgotten patterns, PINs, and lock screen issues.' },
];

const steps = [
  { icon: Calendar, title: 'Book Online', desc: 'Pick a time slot and tell us what’s wrong — 60 seconds, done.' },
  { icon: Truck, title: 'Free Pickup', desc: 'Our rider collects your device from your doorstep.' },
  { icon: Wrench, title: 'Expert Repair', desc: 'Certified technicians fix it with genuine parts and a warranty.' },
  { icon: Package, title: 'Delivered Back', desc: 'We return your device — fully repaired, fully tested.' },
];

const whyChoose = [
  { icon: Clock, title: 'Same-Day Service', desc: 'Most repairs completed and returned within 24 hours.' },
  { icon: Wallet, title: 'Transparent Pricing', desc: 'Approve the quote before we start. No hidden fees, ever.' },
  { icon: Headphones, title: 'Real Human Support', desc: 'Talk to a technician, not a bot, whenever you need.' },
];

const stats = [
  { value: '25K+', label: 'Devices Repaired' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '98%', label: 'Same-Day Turnaround' },
];

export function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero /><Services /><AccessoriesAndServicesSection /><HowItWorks /><WhyChooseUs /><Stats /><Contact />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl dark:bg-brand-500/10" />
        <div className="absolute top-40 -left-24 h-96 w-96 rounded-full bg-accent-500/20 blur-3xl dark:bg-accent-500/10" />
      </div>
      <div className="section grid items-center gap-12 lg:grid-cols-2">
        <div>
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-brand-500" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" /></span>
              Free doorstep pickup & delivery
            </span>
          </ScrollReveal>
          <ScrollReveal delay={80}><h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">Mobile repair,<br /><span className="heading-gradient">picked up & delivered.</span></h1></ScrollReveal>
          <ScrollReveal delay={160}><p className="mt-5 max-w-md text-lg text-slate-600 dark:text-slate-300">Book in 60 seconds. Our rider collects your phone, our certified techs fix it with genuine parts, and we return it — often the same day.</p></ScrollReveal>
          <ScrollReveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" className="btn-primary">Book a Repair <ChevronRight className="h-4 w-4" /></Link>
              <Link to="/track" className="btn-ghost">Track My Repair</Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={320}>
            <div className="mt-8 flex items-center gap-5 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-500" /> Trusted repairs</div>
              <div className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-500" /> Same-day service</div>
            </div>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={200} className="relative">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-500/30 to-accent-500/30 blur-2xl" />
            <div className="glass-card relative rounded-[2.5rem] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white"><Smartphone className="h-5 w-5" /></span>
                  <div><p className="text-xs font-medium text-slate-500 dark:text-slate-400">Repair Status</p><p className="font-semibold">REP-2026-000042</p></div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-600 dark:text-teal-400"><span className="h-1.5 w-1.5 rounded-full bg-teal-500" /> Repairing</span>
              </div>
              <div className="mt-6 space-y-3">
                {[{ label: 'Picked Up', done: true, time: '10:24 AM' }, { label: 'Diagnosed', done: true, time: '11:02 AM' }, { label: 'Repairing', done: false, current: true, time: 'Now' }, { label: 'Ready For Delivery', done: false, time: '—' }].map((s) => (
                  <div key={s.label} className="flex items-center gap-3">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full ${s.done ? 'bg-brand-500 text-white' : s.current ? 'bg-brand-500/15 text-brand-500 ring-4 ring-brand-500/15' : 'bg-slate-200 text-slate-400 dark:bg-slate-800'}`}>
                      {s.done ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-3.5 w-3.5" />}
                    </span>
                    <p className={`flex-1 text-sm ${s.done || s.current ? 'font-medium text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>{s.label}</p>
                    <span className="text-xs text-slate-400">{s.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-slate-100 p-3 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                <p className="font-medium text-slate-700 dark:text-slate-200">Technician note</p>
                <p className="mt-1">Replacing display assembly. ETA delivery: 4:30 PM today.</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 animate-float rounded-2xl border border-white/60 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500"><Star className="h-4 w-4 fill-amber-500" /></span>
                <div><p className="text-sm font-bold">4.9 / 5</p><p className="text-[10px] text-slate-500">12,400 reviews</p></div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function SectionHeader({ tag, title, subtitle }: { tag: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <ScrollReveal className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">{tag}</span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-slate-600 dark:text-slate-400">{subtitle}</p>}
    </ScrollReveal>
  );
}

function Services() {
  return (
    <section className="py-20"><div className="section">
      <SectionHeader tag="Services" title={<>Everything we <span className="heading-gradient">fix</span></>} subtitle="From cracked screens to dead logic boards — if it’s in your phone, we can repair it." />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 60}>
            <div className="group glass-card h-full p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 transition group-hover:from-brand-500 group-hover:to-accent-500 group-hover:text-white dark:text-brand-400"><s.icon className="h-6 w-6" /></span>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div></section>
  );
}

function AccessoriesAndServicesSection() {
  const accessories = [
    { title: 'Mobile Cases & Covers', desc: 'Stylish protection for everyday use and premium finishes.', icon: ShieldCheck },
    { title: 'Designer Covers', desc: 'Fashion-first covers with standout textures and finishes.', icon: Sparkles },
    { title: 'Tempered Glass', desc: 'Scratch-resistant glass for a clear, durable display shield.', icon: ScanLine },
    { title: 'Chargers & Cables', desc: 'Fast charging essentials and reliable cable options.', icon: PlugZap },
    { title: 'Power Banks', desc: 'Portable power for travel, work, and long days out.', icon: Battery },
    { title: 'Earphones & Speakers', desc: 'Audio upgrades for calls, music, and entertainment.', icon: Headphones },
  ];

  const services = [
    { title: 'Screen Replacement', desc: 'Crack-free, vibrant display restoration for most models.', icon: MonitorSmartphone },
    { title: 'Battery Replacement', desc: 'Refresh your battery life with dependable replacements.', icon: BatteryCharging },
    { title: 'Charging Port Repair', desc: 'Fix charging issues with precision and care.', icon: Cable },
    { title: 'Camera & Speaker Repair', desc: 'Recover quality and clarity from common hardware issues.', icon: Smartphone },
    { title: 'Water Damage Recovery', desc: 'Professional cleaning and revival for moisture-affected devices.', icon: Droplet },
    { title: 'UV Glass Installation', desc: 'Protective and premium glass solutions with expert fitting.', icon: ShieldCheck },
  ];

  const simServices = [
    { title: 'New SIM Cards', desc: 'New connections with quick activation support.', icon: Smartphone },
    { title: 'SIM Replacement', desc: 'Easy SIM swap support for damaged or lost SIMs.', icon: BadgeCheck },
    { title: 'Mobile Recharge', desc: 'Prepaid recharge, postpaid bills, and data top-ups.', icon: CircleDollarSign },
    { title: 'MNP Assistance', desc: 'Seamless number portability support across major networks.', icon: Phone },
  ];

  const providers = [
    { name: 'Airtel' },
    { name: 'Jio' },
    { name: 'BSNL' },
    { name: 'Vi' },
  ];

  return (
    <section id="accessories" className="bg-slate-50/70 py-20 dark:bg-slate-950/40">
      <div className="section">
        <SectionHeader
          tag="Accessories & Services"
          title={<>Everything for your <span className="heading-gradient">device</span></>}
          subtitle="A curated collection of accessories, repair support, and SIM/recharge services available at Mythri Mobiles."
        />

        <ScrollReveal delay={80} className="mt-10">
          <div className="glass-card overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Store Highlight</p>
                <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">Premium accessories and dependable service support, all in one place.</h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Browse protective covers, chargers, audio gear, and expert repair care without leaving the site. Everything shown here is part of the information experience at Mythri Mobiles.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {providers.map((provider) => (
                    <div key={provider.name} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
                      <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{provider.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-brand-500/20 bg-gradient-to-br from-brand-500/10 via-white to-accent-500/10 p-6 dark:from-brand-500/20 dark:via-slate-900 dark:to-accent-500/20">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/20"><Wrench className="h-6 w-6" /></span>
                  <div>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Mythri Mobiles</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Information-only showcase</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/60 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">100+</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Accessory options</p>
                  </div>
                  <div className="rounded-2xl border border-white/60 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">24/7</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Service support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 space-y-8">
          <div>
            <h3 className="font-display text-xl font-semibold">Mobile Accessories</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {accessories.map((item, index) => (
                <ScrollReveal key={item.title} delay={index * 40}>
                  <div className="group glass-card h-full p-5 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 dark:text-brand-400"><item.icon className="h-5 w-5" /></span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">Info</span>
                    </div>
                    <h4 className="mt-4 font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold">Mobile Services</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {services.map((item, index) => (
                <ScrollReveal key={item.title} delay={index * 40}>
                  <div className="group glass-card h-full p-5 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 dark:text-brand-400"><item.icon className="h-5 w-5" /></span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">Service</span>
                    </div>
                    <h4 className="mt-4 font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold">SIM & Recharge Services</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {simServices.map((item, index) => (
                <ScrollReveal key={item.title} delay={index * 40}>
                  <div className="group glass-card h-full p-5 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 dark:text-brand-400"><item.icon className="h-5 w-5" /></span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">Support</span>
                    </div>
                    <h4 className="mt-4 font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="bg-slate-100/60 py-20 dark:bg-slate-900/40"><div className="section">
      <SectionHeader tag="How It Works" title={<>Four steps. <span className="heading-gradient">Zero hassle.</span></>} subtitle="We’ve reimagined mobile repair around your schedule — not ours." />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 80}>
            <div className="glass-card h-full p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-500/30"><s.icon className="h-6 w-6" /></span>
                <span className="font-display text-3xl font-bold text-slate-200 dark:text-slate-700">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div></section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-20"><div className="section">
      <SectionHeader tag="Why Choose Us" title={<>Repair, <span className="heading-gradient">done right.</span></>} subtitle="We obsess over the details most repair shops skip." />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {whyChoose.map((w, i) => (
          <ScrollReveal key={w.title} delay={i * 60}>
            <div className="glass-card h-full p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400"><w.icon className="h-6 w-6" /></span>
              <h3 className="mt-4 font-display text-base font-semibold">{w.title}</h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{w.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div></section>
  );
}

function Stats() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-600 to-accent-600" />
      <div className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
      <div className="section">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 80} className="text-center text-white">
              <p className="font-display text-4xl font-extrabold sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm font-medium text-white/80">{s.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20"><div className="section">
      <SectionHeader tag="Contact" title={<>Get in <span className="heading-gradient">touch</span></>} subtitle="Questions before you book? We reply within minutes during business hours." />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <ScrollReveal>
          <div className="glass-card h-full p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-brand-500 hover:bg-brand-500/5 dark:border-slate-800"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400"><Phone className="h-5 w-5" /></span><div><p className="text-xs text-slate-500">Call us</p><p className="text-sm font-semibold">{CONTACT.phone}</p></div></a>
              <a href={`https://wa.me/${CONTACT.whatsapp}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-brand-500 hover:bg-brand-500/5 dark:border-slate-800"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><WhatsAppIcon className="h-5 w-5" /></span><div><p className="text-xs text-slate-500">WhatsApp</p><p className="text-sm font-semibold">Chat now</p></div></a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-brand-500 hover:bg-brand-500/5 dark:border-slate-800"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-400"><Mail className="h-5 w-5" /></span><div><p className="text-xs text-slate-500">Email</p><p className="text-sm font-semibold">{CONTACT.email}</p></div></a>
              <a href={CONTACT.mapUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-brand-500 hover:bg-brand-500/5 dark:border-slate-800"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400"><MapPin className="h-5 w-5" /></span><div><p className="text-xs text-slate-500">Workshop</p><p className="text-sm font-semibold">{CONTACT.address}</p></div></a>
            </div>
            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <iframe title="FixIt Mobile location" className="h-56 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`} />
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={100}><ContactForm /></ScrollReveal>
      </div>
    </div></section>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }} className="glass-card h-full p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Name</label><input required className="input" placeholder="Your name" /></div>
        <div><label className="label">Phone</label><input required className="input" placeholder="Phone number" /></div>
      </div>
      <div className="mt-4"><label className="label">Message</label><textarea required rows={5} className="input resize-none" placeholder="How can we help?" /></div>
      <button type="submit" className="btn-primary mt-5 w-full">{sent ? <><CheckCircle className="h-4 w-4" /> Message sent</> : 'Send Message'}</button>
    </form>
  );
}
