'use client';

import { FormEvent, useMemo, useRef, useState } from 'react';

type Option = { value: string; label: string };
type Field = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'date' | 'number' | 'select' | 'checkboxes' | 'checkbox' | 'textarea';
  required?: boolean;
  min?: number;
  max?: number;
  placeholder?: string;
  autocomplete?: string;
  options?: Option[];
  text?: string;
};

type ApiResponse = { success: boolean; message: string; fieldErrors?: Record<string, string> };

type LeadFormProps = {
  title: string;
  endpoint: '/api/bookings' | '/api/helpers';
  fields: Field[];
  submitLabel: string;
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function LeadForm({ title, endpoint, fields, submitLabel }: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const dateMin = useMemo(() => today(), []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    setStatus('sending');
    setMessage('');
    setFieldErrors({});

    const formData = new FormData(form);
    const payload = Object.fromEntries(
      fields.map((field) => {
        if (field.type === 'checkboxes') return [field.name, formData.getAll(field.name).map(String)];
        if (field.type === 'checkbox') return [field.name, formData.has(field.name)];
        return [field.name, String(formData.get(field.name) ?? '').trim()];
      }),
    );

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as ApiResponse;

      if (response.ok && data.success) {
        setStatus('sent');
        setMessage(data.message);
        form.reset();
        return;
      }

      setStatus('error');
      setMessage(data.message || 'Please review the highlighted fields.');
      setFieldErrors(data.fieldErrors ?? {});
      const firstError = Object.keys(data.fieldErrors ?? {})[0];
      if (firstError) form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
    } catch {
      setStatus('error');
      setMessage('We could not submit the form. Please try again.');
    }
  }

  return (
    <form className="card form" onSubmit={onSubmit} ref={formRef} noValidate>
      <h2>{title}</h2>
      {fields.map((field) => {
        const error = fieldErrors[field.name];
        const describedBy = error ? `${field.name}-error` : undefined;
        return (
          <div className="field" key={field.name}>
            {field.type !== 'checkbox' && <label htmlFor={field.name}>{field.label}</label>}
            {field.type === 'textarea' && (
              <textarea id={field.name} name={field.name} rows={4} placeholder={field.placeholder} aria-invalid={Boolean(error)} aria-describedby={describedBy} />
            )}
            {field.type === 'select' && (
              <select id={field.name} name={field.name} required={field.required} autoComplete={field.autocomplete} aria-invalid={Boolean(error)} aria-describedby={describedBy} defaultValue="">
                <option value="" disabled>Select an option / Choisir une option</option>
                {field.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            )}
            {field.type === 'checkboxes' && (
              <fieldset aria-describedby={describedBy} aria-invalid={Boolean(error)}>
                <legend>{field.label}</legend>
                <div className="choice-grid">
                  {field.options?.map((option) => (
                    <label className="choice" key={option.value}>
                      <input name={field.name} type="checkbox" value={option.value} />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {field.type === 'checkbox' && (
              <label className="choice single-choice">
                <input id={field.name} name={field.name} type="checkbox" required={field.required} aria-invalid={Boolean(error)} aria-describedby={describedBy} />
                <span>{field.text}</span>
              </label>
            )}
            {(!field.type || ['text', 'email', 'tel', 'date', 'number'].includes(field.type)) && (
              <input id={field.name} name={field.name} type={field.type ?? 'text'} required={field.required} min={field.type === 'date' ? dateMin : field.min} max={field.max} placeholder={field.placeholder} autoComplete={field.autocomplete} aria-invalid={Boolean(error)} aria-describedby={describedBy} />
            )}
            {error && <p className="field-error" id={`${field.name}-error`}>{error}</p>}
          </div>
        );
      })}
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Submitting…' : submitLabel}</button>
      <p className={status === 'sent' ? 'success' : 'error'} role="status" aria-live="polite">{message}</p>
    </form>
  );
}
