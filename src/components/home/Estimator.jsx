'use client';

import { useState } from 'react';
import { t } from '@/lib/i18n';

const products = [
  { value: 12.5, labelEn: 'Desiccated coconut', labelId: 'Kelapa parut kering' },
  { value: 15.2, labelEn: 'Virgin coconut oil', labelId: 'Minyak kelapa murni' },
  { value: 18, labelEn: 'Organic spices', labelId: 'Rempah organik' },
];

export default function Estimator({ lang }) {
  const [capacity, setCapacity] = useState(12.5);
  const [volume, setVolume] = useState(18);

  const containers = Math.ceil(Math.max(0, volume) / capacity);

  return (
    <section id="estimator" className="bg-[#e7ece5]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        {/* Intro */}
        <div>
          <p className="font-semibold text-forest">{t('estKicker', lang)}</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold font-display">
            {t('estTitle', lang)}
          </h2>
          <p className="mt-4 leading-7 text-muted">{t('estText', lang)}</p>
        </div>

        {/* Form */}
        <form
          className="grid gap-5 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="font-semibold">
            <span>{t('productLabel', lang)}</span>
            <select
              value={capacity}
              onChange={(e) => setCapacity(+e.target.value)}
              className="mt-2 min-h-12 w-full rounded-lg border border-line bg-white px-3 text-base focus:outline-none focus:ring-2 focus:ring-amber"
            >
              {products.map((p) => (
                <option key={p.value} value={p.value}>
                  {lang === 'en' ? p.labelEn : p.labelId}
                </option>
              ))}
            </select>
          </label>

          <label className="font-semibold">
            <span>{t('volumeLabel', lang)}</span>
            <input
              type="number"
              min="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(+e.target.value)}
              className="mt-2 min-h-12 w-full rounded-lg border border-line px-3 text-base focus:outline-none focus:ring-2 focus:ring-amber"
            />
          </label>

          {/* Result */}
          <div
            className="sm:col-span-2 rounded-xl bg-navy p-5 text-white"
            role="status"
            aria-live="polite"
          >
            <p className="text-sm text-slate-300">{t('estimateLabel', lang)}</p>
            <p className="mt-1 font-display text-3xl font-bold">
              {containers} × 20ft FCL
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}