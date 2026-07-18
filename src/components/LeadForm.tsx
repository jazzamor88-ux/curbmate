'use client';

import { FormEvent, useState } from 'react';

type Field = { name: string; label: string; type?: string; textarea?: boolean };

type LeadFormProps = {
  title: string;
  endpoint: '/api/bookings' | '/api/helpers';
  fields: Field[];
};

export function LeadForm({ title, endpoint, fields }: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    setStatus(response.ok ? 'sent' : 'error');
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form className="card form" onSubmit={onSubmit}>
      <h2>{title}</h2>
      {fields.map((field) => (
        <label key={field.name}>
          <span>{field.label}</span>
          {field.textarea ? <textarea name={field.name} rows={4} /> : <input name={field.name} type={field.type ?? 'text'} required />}
        </label>
      ))}
      <button disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Submit'}</button>
      {status === 'sent' && <p className="success">Thanks — CurbMate Canada will follow up soon.</p>}
      {status === 'error' && <p className="error">Please check the form and try again.</p>}
    </form>
  );
}
