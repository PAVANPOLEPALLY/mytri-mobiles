import { useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { submitContact } from '../services/contactService';
import { useToast } from '../contexts/ToastContext';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { Mail, Phone, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { CONTACT } from '../lib/constants';

type ContactForm = { name: string; phone: string; email?: string; message: string };

export function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>();
  const { notify } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit: SubmitHandler<ContactForm> = async (values) => {
    try {
      await submitContact(values);
      notify('success', 'Message sent successfully!');
      setSubmitted(true);
      reset();
    } catch (err: any) {
      notify('error', err.message || 'Could not send your message.');
    }
  };

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Contact</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Need a quote or help with an order?</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Our team is ready to assist with repairs, product questions, warranty claims, and pickup scheduling.</p>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <ScrollReveal>
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label">Full name</label>
                  <input className="input" placeholder="Your name" {...register('name', { required: 'Name is required' })} />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="label">Phone number</label>
                  <input className="input" placeholder="+1 555 010 2030" {...register('phone', { required: 'Phone is required' })} />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Email address</label>
                  <input className="input" type="email" placeholder="you@example.com" {...register('email')} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Message</label>
                  <textarea rows={5} className="input resize-none" placeholder="Tell us how we can help" {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Enter at least 10 characters' } })} />
                  {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                </div>
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-primary mt-6 w-full">
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </button>
              {submitted && <p className="mt-4 text-sm text-green-600 dark:text-green-400">Thank you! Your request has been received.</p>}
            </form>
          </ScrollReveal>

          <ScrollReveal delay={100} className="space-y-5">
            {[
              { icon: Phone, label: 'Call us', value: CONTACT.phone, action: `tel:${CONTACT.phone}` },
              { icon: WhatsAppIcon, label: 'WhatsApp', value: `Chat on WhatsApp`, action: `https://wa.me/${CONTACT.whatsapp}` },
              { icon: Mail, label: 'Email', value: CONTACT.email, action: `mailto:${CONTACT.email}` },
              { icon: MapPin, label: 'Visit us', value: CONTACT.address, action: CONTACT.mapUrl },
            ].map((item) => (
              <a key={item.label} href={item.action} target="_blank" rel="noreferrer" className="glass-card flex items-center gap-4 p-6 transition hover:-translate-y-1">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600"><item.icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{item.value}</p>
                </div>
              </a>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
