'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';

type Option = { value: string; label: string };
type Field = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'date' | 'number' | 'select' | 'checkboxes' | 'radioCards' | 'checkbox' | 'textarea';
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
  const [servicePlan, setServicePlan] = useState('');
  const [numberOfBins, setNumberOfBins] = useState(1);
  const isBooking = endpoint === '/api/bookings';
  const estimatedPrice = servicePlan === 'monthly' ? 45 : numberOfBins * 4.99;

  useEffect(() => {
    if (!isBooking) return;
    const choosePlan = (event: Event) => {
      const plan = (event as CustomEvent<'per_bin' | 'monthly'>).detail;
      setServicePlan(plan);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>(`[name="servicePlan"][value="${plan}"]`)?.focus());
    };
    window.addEventListener('curbmate:choose-plan', choosePlan);
    return () => window.removeEventListener('curbmate:choose-plan', choosePlan);
  }, [isBooking]);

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
        setServicePlan('');
        setNumberOfBins(1);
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
    <form className="card form" id={isBooking ? 'booking-form' : 'helper-form'} onSubmit={onSubmit} ref={formRef} noValidate>
      <h2>{title}</h2>
      {fields.map((field) => {
        const error = fieldErrors[field.name];
        const describedBy = error ? `${field.name}-error` : undefined;
        return (
          <div className="field" key={field.name}>
            {!['checkbox', 'checkboxes', 'radioCards'].includes(field.type ?? '') && <label htmlFor={field.name}>{field.label}</label>}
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
            {field.type === 'radioCards' && (
              <fieldset aria-describedby={[`${field.name}-description`, error ? `${field.name}-error` : ''].filter(Boolean).join(' ')} aria-invalid={Boolean(error)}>
                <legend>{field.label}</legend>
                <p className="field-help" id={`${field.name}-description`}>Choose one pricing option. / Choisissez une option tarifaire.</p>
                <div className="plan-choice-grid">
                  {field.options?.map((option) => (
                    <label className={`plan-choice ${servicePlan === option.value ? 'selected' : ''}`} key={option.value}>
                      <input name={field.name} type="radio" value={option.value} required={field.required} checked={servicePlan === option.value} onChange={() => setServicePlan(option.value)} />
                      <span>{option.label}</span><small>{servicePlan === option.value ? 'Selected / Sélectionné' : 'Select / Sélectionner'}</small>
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
              <input id={field.name} name={field.name} type={field.type ?? 'text'} required={field.required} min={field.type === 'date' ? dateMin : field.min} max={field.max} placeholder={field.placeholder} autoComplete={field.autocomplete} aria-invalid={Boolean(error)} aria-describedby={field.name === 'numberOfBins' && isBooking ? `estimated-total ${describedBy ?? ''}`.trim() : describedBy} defaultValue={field.name === 'numberOfBins' ? 1 : undefined} onChange={field.name === 'numberOfBins' ? (event) => setNumberOfBins(Number(event.currentTarget.value) || 1) : undefined} />
            )}
            {field.name === 'numberOfBins' && isBooking && servicePlan && (
              <div className="estimate" id="estimated-total" aria-live="polite">
                <strong>Estimated total / Total estimé</strong>
                <span>CAD ${estimatedPrice.toFixed(2)}{servicePlan === 'monthly' ? ' per month / par mois' : ''}</span>
                {servicePlan === 'monthly' && <small>Monthly service includes one curbside visit per week, regardless of the number of bins.</small>}
              </div>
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
