import React, { useState } from 'react';
import { Loader2, Check, AlertTriangle } from 'lucide-react';
import pocketbaseClient from '@/lib/pocketbaseClient';

const empty = {
  name: '',
  email: '',
  company: '',
  phone: '',
  division: 'Aviation',
  part_reference: '',
  message: '',
};

const fieldClass =
  'w-full border border-input bg-secondary/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary/70';
const labelClass = 'block text-[11px] uppercase tracking-[0.22em] text-muted-foreground';

export default function InquiryForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setError('');
    try {
      await pocketbaseClient.collection('inquiries').create(form);
      setStatus('success');
      setForm(empty);
    } catch (err) {
      setError(err?.message || 'Your inquiry could not be sent. Please try again or email us directly.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center border border-primary/40 bg-secondary/30 px-8 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/60 text-primary">
          <Check className="h-6 w-6" strokeWidth={1.6} />
        </span>
        <h3 className="mt-6 font-display text-3xl">Inquiry received</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          A Drift Wing sourcing specialist will respond with availability, lead times and pricing within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-8 border border-border px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-border bg-secondary/25 p-6 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label className={labelClass} htmlFor="name">Full name</label>
          <input id="name" required value={form.name} onChange={set('name')} className={fieldClass} placeholder="Elena Marchetti" />
        </div>
        <div className="grid gap-2">
          <label className={labelClass} htmlFor="email">Work email</label>
          <input id="email" type="email" required value={form.email} onChange={set('email')} className={fieldClass} placeholder="procurement@fleet.com" />
        </div>
        <div className="grid gap-2">
          <label className={labelClass} htmlFor="company">Company</label>
          <input id="company" value={form.company} onChange={set('company')} className={fieldClass} placeholder="Adriatic Fleet Services" />
        </div>
        <div className="grid gap-2">
          <label className={labelClass} htmlFor="phone">Phone</label>
          <input id="phone" value={form.phone} onChange={set('phone')} className={fieldClass} placeholder="+971 4 000 0000" />
        </div>
        <div className="grid gap-2">
          <label className={labelClass} htmlFor="division">Division</label>
          <select id="division" value={form.division} onChange={set('division')} className={fieldClass}>
            <option value="Aviation">Aviation</option>
            <option value="Marine">Marine</option>
            <option value="Both">Aviation &amp; Marine</option>
          </select>
        </div>
        <div className="grid gap-2">
          <label className={labelClass} htmlFor="part_reference">Part number / reference</label>
          <input id="part_reference" value={form.part_reference} onChange={set('part_reference')} className={fieldClass} placeholder="P/N 3288-104-01" />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <label className={labelClass} htmlFor="message">Requirement details</label>
          <textarea
            id="message"
            required
            rows={5}
            value={form.message}
            onChange={set('message')}
            className={`${fieldClass} resize-none`}
            placeholder="Quantity, condition (NE/OH/SV/AR), certification requirements, vessel or aircraft type, delivery port."
          />
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-5 flex items-start gap-2 border border-destructive/50 bg-destructive/10 px-4 py-3 text-xs text-destructive-foreground">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />
          {error}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed tracking-wide text-muted-foreground">
          Quotes issued with traceability documents on request.
        </p>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-primary px-8 text-xs uppercase tracking-[0.22em] text-primary-foreground transition-transform hover:opacity-95 active:scale-[0.98] disabled:opacity-60"
        >
          {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />}
          {status === 'loading' ? 'Sending' : 'Send inquiry'}
        </button>
      </div>
    </form>
  );
}
