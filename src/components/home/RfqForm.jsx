'use client';

import { useState } from 'react';
import { BiRightArrowAlt } from 'react-icons/bi';
import { t } from '@/lib/i18n';

const initialForm = {
  name: '',
  company: '',
  email: '',
  destination: '',
  product: 'Desiccated Coconut',
  quantity: 18,
  terms: 'FOB',
  sample: false,
  coa: false,
  oem: false,
};

const productOptions = [
  'Desiccated Coconut',
  'Virgin Coconut Oil',
  'Black Pepper',
  'Cloves',
];

const incoterms = [
  { value: 'FOB', label: 'FOB Tanjung Perak' },
  { value: 'CIF', label: 'CIF destination' },
  { value: 'EXW', label: 'EXW factory' },
];

export default function RfqForm({ lang }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'loading' | 'success' | null
  const [summary, setSummary] = useState('');

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    ['name', 'company', 'email', 'destination'].forEach((field) => {
      if (!form[field].trim()) {
        newErrors[field] = t('required', lang);
      }
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t('invalidEmail', lang);
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // Focus first invalid field
      const firstErrorField = Object.keys(newErrors)[0];
      document.querySelector(`[name="${firstErrorField}"]`)?.focus();
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setSummary([
        `${t('name', lang)}: ${form.name}`,
        `${t('company', lang)}: ${form.company}`,
        `${t('email', lang)}: ${form.email}`,
        `${t('destination', lang)}: ${form.destination}`,
        `${t('interest', lang)}: ${form.product}`,
        `${t('quantity', lang)}: ${form.quantity} MT`,
        `${t('incoterm', lang)}: ${form.terms}`,
        `${t('extras', lang)}: ${[
          form.sample && t('sample', lang),
          form.coa && t('coa', lang),
          form.oem && 'OEM / Private Label',
        ].filter(Boolean).join(', ') || '-'}`,
      ].join('\n'));
      setStatus('success');
    }, 700);
  };

  const copySummary = async () => {
    await navigator.clipboard.writeText(summary);
  };

  const downloadSummary = () => {
    const url = URL.createObjectURL(new Blob([summary], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nbe-global-rfq-summary.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="rfq" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        {/* Intro */}
        <div>
          <p className="font-semibold text-forest">{t('rfqKicker', lang)}</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-tight font-display">
            {t('rfqTitle', lang)}
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">{t('rfqText', lang)}</p>
          <div className="mt-8 border-l-2 border-amber pl-5">
            <p className="font-semibold">PT Nusantara Bumi Ekspor</p>
            <p className="mt-2 text-muted">East Java, Indonesia · Port: Tanjung Perak</p>
            <p className="mt-2 text-sm text-muted">
              Portfolio case study. Company identity and operational data are illustrative.
            </p>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-5 rounded-2xl border border-line bg-white p-6 shadow-sm sm:grid-cols-2 lg:p-8"
        >
          {/* Name */}
          <Field
            name="name"
            label={t('name', lang)}
            required
            value={form.name}
            onChange={handleChange}
            error={errors.name}
            autoComplete="name"
          />

          {/* Company */}
          <Field
            name="company"
            label={t('company', lang)}
            required
            value={form.company}
            onChange={handleChange}
            error={errors.company}
            autoComplete="organization"
          />

          {/* Email */}
          <Field
            name="email"
            type="email"
            label={t('email', lang)}
            required
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
          />

          {/* Destination */}
          <Field
            name="destination"
            label={t('destination', lang)}
            required
            value={form.destination}
            onChange={handleChange}
            error={errors.destination}
            placeholder="Rotterdam, Netherlands"
          />

          {/* Product Interest */}
          <label className="font-semibold">
            <span>{t('interest', lang)}</span>
            <select
              name="product"
              value={form.product}
              onChange={handleChange}
              className="mt-2 min-h-12 w-full rounded-lg border border-line bg-white px-3 text-base focus:outline-none focus:ring-2 focus:ring-amber"
            >
              {productOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </label>

          {/* Quantity */}
          <label className="font-semibold">
            <span>{t('quantity', lang)}</span>
            <input
              type="number"
              name="quantity"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              className="mt-2 min-h-12 w-full rounded-lg border border-line px-3 text-base focus:outline-none focus:ring-2 focus:ring-amber"
            />
          </label>

          {/* Incoterm */}
          <fieldset className="sm:col-span-2">
            <legend className="font-semibold">{t('incoterm', lang)}</legend>
            <div className="mt-3 flex flex-wrap gap-4">
              {incoterms.map((term) => (
                <label key={term.value} className="flex min-h-12 items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="terms"
                    value={term.value}
                    checked={form.terms === term.value}
                    onChange={handleChange}
                    className="accent-forest"
                  />
                  {term.label}
                </label>
              ))}
            </div>
          </fieldset>

          {/* Checkboxes */}
          <div className="sm:col-span-2 flex flex-wrap gap-4">
            <label className="flex min-h-12 items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="sample"
                checked={form.sample}
                onChange={handleChange}
                className="accent-forest"
              />
              <span>{t('sample', lang)}</span>
            </label>
            <label className="flex min-h-12 items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="coa"
                checked={form.coa}
                onChange={handleChange}
                className="accent-forest"
              />
              <span>{t('coa', lang)}</span>
            </label>
            <label className="flex min-h-12 items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="oem"
                checked={form.oem}
                onChange={handleChange}
                className="accent-forest"
              />
              OEM / Private Label
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="sm:col-span-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-forest px-6 font-bold text-white transition disabled:opacity-60 active:scale-[.98]"
          >
            {status === 'loading' ? (
              <>
                <span className="loader" />
                <span>{t('submitting', lang)}</span>
              </>
            ) : (
              <>
                <span>{t('submit', lang)}</span>
                <BiRightArrowAlt size={20} />
              </>
            )}
          </button>

          {/* Status */}
          {status === 'success' && (
            <div
              className="sm:col-span-2 rounded-lg border border-green-300 bg-green-50 p-4 text-green-900"
              role="status"
              aria-live="polite"
            >
              <p>{t('success', lang)}</p>
              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg bg-white/70 p-4 font-body text-sm text-text">
                {summary}
              </pre>
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" onClick={copySummary} className="min-h-11 rounded-lg border border-forest px-4 font-semibold text-forest">
                  {t('copySummary', lang)}
                </button>
                <button type="button" onClick={downloadSummary} className="min-h-11 rounded-lg bg-forest px-4 font-semibold text-white">
                  {t('downloadSummary', lang)}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

/* Reusable Field Component */
function Field({ name, label, type = 'text', required, value, onChange, error, autoComplete, placeholder }) {
  return (
    <label className="font-semibold">
      <span>
        {label} {required && '*'}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`mt-2 min-h-12 w-full rounded-lg border px-3 text-base focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-400 focus:ring-red-300'
            : 'border-line focus:ring-amber'
        }`}
      />
      {error && (
        <small className="mt-1 block text-red-700">{error}</small>
      )}
    </label>
  );
}