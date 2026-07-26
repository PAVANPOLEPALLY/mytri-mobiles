import { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getRepairById, updateRepairStatus, updateRepairDetails, deleteRepair, type Repair } from '../../services/adminService';
import { STATUS_META } from '../../lib/constants';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Timeline } from '../../components/ui/Timeline';
import { Skeleton } from '../../components/ui/Skeleton';
import { useToast } from '../../contexts/ToastContext';
import { cn, formatDate, formatDateTime, formatCurrency } from '../../lib/utils';
import { ArrowLeft, Loader2, Trash2, Save, X, User, Phone, Mail, MapPin, Smartphone, Hash, FileText, Calendar, Wrench, IndianRupee, Clock, CheckCircle, Package, PackageSearch, Truck, XCircle, Bell } from 'lucide-react';

const STATUS_ACTIONS = [
  { status: 'Accepted', icon: CheckCircle },
  { status: 'Pickup Scheduled', icon: Calendar },
  { status: 'Picked Up', icon: Package },
  { status: 'Repairing', icon: Wrench },
  { status: 'Waiting For Parts', icon: PackageSearch },
  { status: 'Ready For Delivery', icon: Truck },
  { status: 'Delivered', icon: CheckCircle },
  { status: 'Cancelled', icon: XCircle },
];

export function AdminRepairDetails() {
  const { repairId } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const [repair, setRepair] = useState<Repair | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [form, setForm] = useState({ technicianNotes: '', estimatedCost: '', finalCost: '', deliveryDate: '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getRepairById(repairId!);
      setRepair(res.repair);
      setForm({
        technicianNotes: res.repair.technicianNotes || '',
        estimatedCost: res.repair.estimatedCost?.toString() || '',
        finalCost: res.repair.finalCost?.toString() || '',
        deliveryDate: res.repair.deliveryDate ? res.repair.deliveryDate.split('T')[0] : '',
      });
    } catch (e: any) {
      notify('error', e.message);
      navigate('/admin/repairs');
    } finally {
      setLoading(false);
    }
  }, [repairId, notify, navigate]);

  useEffect(() => { load(); }, [load]);

  const handleStatus = async (status: string) => {
    if (!repair) return;
    setUpdating(true);
    try {
      await updateRepairStatus(repair.repairId, status);
      notify('success', `Status updated to "${status}"`);
      load();
    } catch (e: any) {
      notify('error', e.message);
    } finally {
      setUpdating(false);
    }
  };

  const saveEdit = async () => {
    if (!repair) return;
    setUpdating(true);
    try {
      await updateRepairDetails(repair.repairId, {
        technicianNotes: form.technicianNotes || undefined,
        estimatedCost: form.estimatedCost ? parseFloat(form.estimatedCost) : null,
        finalCost: form.finalCost ? parseFloat(form.finalCost) : null,
        deliveryDate: form.deliveryDate || null,
      });
      notify('success', 'Repair details updated');
      setEditing(false);
      load();
    } catch (e: any) {
      notify('error', e.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!repair) return;
    setUpdating(true);
    try {
      await deleteRepair(repair.repairId);
      notify('info', `Repair ${repair.repairId} deleted`);
      navigate('/admin/repairs');
    } catch (e: any) {
      notify('error', e.message);
      setUpdating(false);
    }
  };

  if (loading) return <div className="space-y-4"><Skeleton className="h-8 w-48" /><div className="glass-card p-6"><Skeleton className="mb-4 h-6 w-1/3" /><Skeleton className="h-40 w-full" /></div></div>;
  if (!repair) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link to="/admin/repairs" className="inline-flex items-center gap-1 text-sm text-slate-500 transition hover:text-brand-600 dark:hover:text-brand-400"><ArrowLeft className="h-4 w-4" /> Back to repairs</Link>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">{repair.repairId}</h1>
          <div className="mt-1"><StatusBadge status={repair.status} /></div>
        </div>
        <div className="flex gap-2">
          {!editing ? (
            <button onClick={() => setEditing(true)} className="btn-ghost !py-2 text-xs"><Wrench className="h-4 w-4" /> Edit Details</button>
          ) : (
            <>
              <button onClick={saveEdit} disabled={updating} className="btn-primary !py-2 text-xs">{updating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save</button>
              <button onClick={() => setEditing(false)} className="btn-ghost !py-2 text-xs"><X className="h-4 w-4" /> Cancel</button>
            </>
          )}
          <button onClick={() => setConfirmDelete(true)} className="inline-flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400"><Trash2 className="h-4 w-4" /> Delete</button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="glass-card p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Customer Information</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoRow icon={User} label="Full Name" value={repair.customer.name} />
              <InfoRow icon={Phone} label="Phone" value={repair.customer.phone} />
              <InfoRow icon={Mail} label="Email" value={repair.customer.email || '—'} />
              <InfoRow icon={MapPin} label="Address" value={repair.customer.address} />
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Device Information</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoRow icon={Smartphone} label="Brand / Model" value={`${repair.device.brand} ${repair.device.model}`} />
              <InfoRow icon={Hash} label="IMEI" value={repair.device.imei || '—'} />
              <InfoRow icon={Calendar} label="Pickup Date" value={`${formatDate(repair.pickupDate)} · ${repair.pickupTime}`} />
              <InfoRow icon={Clock} label="Created" value={formatDateTime(repair.createdAt)} />
              <InfoRow icon={FileText} label="Problem" value={repair.problem} className="sm:col-span-2" />
            </div>
            {repair.images && repair.images.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">Uploaded Photos</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {repair.images.map((src: string, index: number) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setPreviewImage(src)}
                      className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <img src={src} alt={`Repair upload ${index + 1}`} className="h-44 w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="glass-card p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Repair Details</h2>
            {editing ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2"><label className="label">Technician Notes</label><textarea rows={3} className="input resize-none" value={form.technicianNotes} onChange={(e) => setForm({ ...form, technicianNotes: e.target.value })} placeholder="Internal notes about the repair..." /></div>
                <div><label className="label">Estimated Cost (₹)</label><input type="number" step="0.01" className="input" value={form.estimatedCost} onChange={(e) => setForm({ ...form, estimatedCost: e.target.value })} /></div>
                <div><label className="label">Final Cost (₹)</label><input type="number" step="0.01" className="input" value={form.finalCost} onChange={(e) => setForm({ ...form, finalCost: e.target.value })} /></div>
                <div><label className="label">Delivery Date</label><input type="date" className="input" value={form.deliveryDate} onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })} /></div>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <InfoRow icon={Wrench} label="Technician Notes" value={repair.technicianNotes || '—'} />
                <InfoRow icon={IndianRupee} label="Estimated Cost" value={formatCurrency(repair.estimatedCost)} />
                <InfoRow icon={IndianRupee} label="Final Cost" value={formatCurrency(repair.finalCost)} />
                <InfoRow icon={Calendar} label="Delivery Date" value={repair.deliveryDate ? formatDate(repair.deliveryDate) : '—'} />
              </div>
            )}
          </div>

          <div className="glass-card p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Repair History</h2>
            <Timeline repair={repair} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Update Status</h2>
            <div className="space-y-2">
              {STATUS_ACTIONS.map((a) => {
                const active = repair.status === a.status;
                const meta = STATUS_META[a.status];
                return (
                  <button key={a.status} onClick={() => handleStatus(a.status)} disabled={updating || active} className={cn('flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition', active ? cn('border-transparent', meta.bg, meta.text) : 'border-slate-200 text-slate-700 hover:border-brand-500 hover:bg-brand-500/5 dark:border-slate-800 dark:text-slate-300', updating && 'opacity-60')}>
                    <a.icon className="h-4 w-4" /> {a.status}
                    {active && <CheckCircle className="ml-auto h-4 w-4" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="mb-3 flex items-center gap-2"><Bell className="h-4 w-4 text-brand-500" /><h2 className="font-display text-lg font-semibold">Quick Actions</h2></div>
            <a href={`tel:${repair.customer.phone}`} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:border-brand-500 hover:bg-brand-500/5 dark:border-slate-800 dark:text-slate-300"><Phone className="h-4 w-4 text-brand-500" /> Call customer</a>
          </div>
        </div>
      </div>

      {previewImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
          <div className="relative max-h-full w-full max-w-4xl overflow-hidden rounded-[2rem] bg-slate-950 shadow-2xl">
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/70 text-white transition hover:bg-slate-800"
            ><X className="h-5 w-5" /></button>
            <img src={previewImage} alt="Repair preview" className="h-[80vh] w-full object-contain bg-slate-950" />
          </div>
        </div>
      )}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setConfirmDelete(false)}>
          <div className="glass-card max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500"><Trash2 className="h-6 w-6" /></div>
            <h3 className="mt-4 text-center font-display text-lg font-semibold">Delete this repair?</h3>
            <p className="mt-1 text-center text-sm text-slate-500">This will permanently remove {repair.repairId} and its history. This cannot be undone.</p>
            <div className="mt-5 flex gap-2">
              <button onClick={() => setConfirmDelete(false)} className="btn-ghost flex-1 !py-2 text-xs">Cancel</button>
              <button onClick={handleDelete} disabled={updating} className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-60">{updating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoRow({ icon: Icon, label, value, className }: { icon: any; label: string; value: string; className?: string }) {
  return (
    <div className={cn('flex items-start gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800', className)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
      <div className="min-w-0"><p className="text-xs text-slate-500">{label}</p><p className="break-words font-medium text-slate-800 dark:text-slate-200">{value}</p></div>
    </div>
  );
}
