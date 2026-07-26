import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { bookRepair, type RepairFormData } from '../services/repairService';
import { useToast } from '../contexts/ToastContext';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { BRANDS, PICKUP_TIMES } from '../lib/constants';
import { Calendar, CheckCircle, User, Smartphone, Loader2, ChevronRight } from 'lucide-react';

export function BookRepair() {
  const { register, handleSubmit, formState: { errors } } = useForm<RepairFormData>();
  const navigate = useNavigate();
  const { notify } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const readFiles = async (files: File[]) => {
    return Promise.all(
      files.map((file) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === 'string') resolve(reader.result);
            else reject(new Error('Could not read file.'));
          };
          reader.onerror = () => reject(new Error('Failed to read file.'));
          reader.readAsDataURL(file);
        })
      )
    );
  };

  const onSubmit = async (data: RepairFormData) => {
    setSubmitting(true);
    try {
      const images = imageFiles.length ? await readFiles(imageFiles) : undefined;
      const res = await bookRepair({ ...data, images });
      notify('success', 'Repair booked successfully!');
      navigate(`/success/${res.repairId}`);
    } catch (err: any) {
      notify('error', err.message || 'Could not submit repair request.');
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Book a Repair</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Tell us about your <span className="heading-gradient">device</span></h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Fill in the details below. We’ll generate a Repair ID you can use to track progress.</p>
        </ScrollReveal>

        <ScrollReveal delay={100} className="mx-auto mt-10 max-w-6xl">
          <div className="grid gap-8 xl:grid-cols-[1.55fr_0.9fr]">
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 sm:p-8">
              <SectionTitle icon={User} title="Contact Information" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" error={errors.fullName?.message} required>
                  <input className="input" placeholder="John Doe" {...register('fullName', { required: 'Full name is required', minLength: { value: 2, message: 'At least 2 characters' } })} />
                </Field>
                <Field label="Phone Number" error={errors.phone?.message} required>
                  <input className="input" placeholder="+1 555 010 2030" {...register('phone', { required: 'Phone number is required', pattern: { value: /^[0-9+\-\s()]{7,16}$/, message: 'Enter a valid phone number' } })} />
                </Field>
                <Field label="Email (Optional)" error={errors.email?.message}>
                  <input className="input" placeholder="you@email.com" type="email" {...register('email', { pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
                </Field>
                <Field label="Complete Address" error={errors.address?.message} required>
                  <input className="input" placeholder="Street, City, ZIP" {...register('address', { required: 'Address is required', minLength: { value: 6, message: 'Enter a complete address' } })} />
                </Field>
              </div>

              <div className="mt-8">
                <SectionTitle icon={Smartphone} title="Device Information" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Brand" error={errors.brand?.message} required>
                    <select className="input" defaultValue="" {...register('brand', { required: 'Select a brand' })}>
                      <option value="" disabled>Select brand</option>
                      {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </Field>
                  <Field label="Model" error={errors.model?.message} required>
                    <input className="input" placeholder="iPhone 14 Pro" {...register('model', { required: 'Model is required', minLength: { value: 2, message: 'At least 2 characters' } })} />
                  </Field>
                  <Field label="IMEI (Optional)" error={errors.imei?.message}>
                    <input className="input" placeholder="15-digit IMEI" {...register('imei', { pattern: { value: /^[0-9]{15}$/, message: 'IMEI must be 15 digits' } })} />
                  </Field>
                  <Field label="Problem Description" error={errors.problem?.message} required className="sm:col-span-2">
                    <textarea rows={3} className="input resize-none" placeholder="Describe the issue..." {...register('problem', { required: 'Describe the problem', minLength: { value: 10, message: 'At least 10 characters' } })} />
                  </Field>
                  <Field label="Upload Images" className="sm:col-span-2">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="input"
                      onChange={(event) => {
                        const files = event.target.files;
                        if (!files) return;
                        const selectedFiles = Array.from(files);
                        setImageFiles(selectedFiles);
                        setImagePreviews((prev) => {
                          prev.forEach(URL.revokeObjectURL);
                          return selectedFiles.map((file) => URL.createObjectURL(file));
                        });
                      }}
                    />
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Optional: upload photos of the damaged screen or device.</p>
                    {imagePreviews.length > 0 && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {imagePreviews.map((src, index) => (
                          <div key={index} className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
                            <img src={src} alt={`Repair preview ${index + 1}`} className="h-28 w-full object-cover" />
                          </div>
                        ))}
                      </div>
                    )}
                  </Field>
                </div>
              </div>

              <div className="mt-8">
                <SectionTitle icon={Calendar} title="Pickup Schedule" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Pickup Date" error={errors.pickupDate?.message} required>
                    <input type="date" min={today} className="input" {...register('pickupDate', { required: 'Pick a pickup date' })} />
                  </Field>
                  <Field label="Pickup Time" error={errors.pickupTime?.message} required>
                    <select className="input" defaultValue="" {...register('pickupTime', { required: 'Pick a pickup time' })}>
                      <option value="" disabled>Select time slot</option>
                      {PICKUP_TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>
              </div>

              <button type="submit" disabled={submitting} className="btn-primary mt-8 w-full">
                {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : <>Confirm Booking <ChevronRight className="h-4 w-4" /></>}
              </button>
            </form>

            <aside className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/70">
              <div className="rounded-3xl bg-brand-500/5 p-6 dark:bg-brand-500/10">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Fast mobile repair</span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-slate-900 dark:text-white">Managed pickup, professional repair, and easy tracking.</h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Upload images, book a pickup slot, and our team will handle everything from collection to delivery.</p>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  'Free doorstep pickup and delivery',
                  'Same-day turnaround for most repairs',
                  '90-day warranty on all work',
                  'Transparent quote before you pay',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"><CheckCircle className="h-4 w-4" /></span>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, title }: { icon: any; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400"><Icon className="h-4 w-4" /></span>
      <h2 className="font-display text-lg font-semibold">{title}</h2>
    </div>
  );
}

function Field({ label, children, error, required, className }: { label: string; children: React.ReactNode; error?: string; required?: boolean; className?: string }) {
  return (
    <div className={className}>
      <label className="label">{label} {required && <span className="text-red-500">*</span>}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
