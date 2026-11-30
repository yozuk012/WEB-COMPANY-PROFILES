'use client';

import { useState } from 'react';
import { BiRightArrowAlt, BiLeaf, BiDroplet, BiSpa } from 'react-icons/bi';
import { t } from '@/lib/i18n';

const products = [
  {
    id: 'coconut',
    tabKey: 'tabCoconut',
    nameKey: 'coconutName',
    icon: BiLeaf,
    bg: 'linear-gradient(135deg,#d9e3d1,#8baa72)',
    specs: [
      { label: 'HS Code', value: '0801.11.00' },
      { label: 'Grade', value: 'Fine & Medium' },
      { label: 'Fat content', value: '65% ± 3%' },
      { label: 'Moisture', value: 'Max 3.0%' },
      { label: 'Packaging', value: '25 / 50 kg multi-wall kraft bag' },
      { label: 'MOQ', value: '1 × 20ft FCL · 12.5 MT' },
    ],
  },
  {
    id: 'vco',
    tabKey: 'tabVco',
    nameKey: 'vcoName',
    icon: BiDroplet,
    bg: 'linear-gradient(135deg,#edf0d8,#c9b874)',
    specs: [
      { label: 'HS Code', value: '1513.11.00' },
      { label: 'Process', value: 'Cold-pressed, centrifuge, unrefined' },
      { label: 'FFA', value: 'Max 0.1%' },
      { label: 'Lauric acid', value: '48%–53%' },
      { label: 'Packaging', value: '190 kg drum / 920 kg IBC / OEM' },
      { label: 'MOQ', value: '1 × 20ft FCL · 15.2 MT' },
    ],
  },
  {
    id: 'spices',
    tabKey: 'tabSpices',
    nameKey: 'spiceName',
    icon: BiSpa,
    bg: 'linear-gradient(135deg,#ded4bd,#9a7656)',
    textKey: 'spiceText',
    extra: [
      { label: 'Service', value: 'OEM / Private Label' },
      { label: 'Documentation', value: 'COA & Phytosanitary' },
    ],
  },
];

export default function Products({ lang }) {
  const [activeTab, setActiveTab] = useState('coconut');
  const activeProduct = products.find((p) => p.id === activeTab);
  const ActiveIcon = activeProduct.icon;

  return (
    <section id="products" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      {/* Header */}
      <div className="reveal grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="font-semibold text-forest">{t('productsKicker', lang)}</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-tight tracking-tight font-display">
            {t('productsTitle', lang)}
          </h2>
        </div>
        <p className="max-w-2xl self-end text-lg leading-8 text-muted">
          {t('productsText', lang)}
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label="Product categories">
        {products.map((product) => (
          <button
            key={product.id}
            role="tab"
            aria-selected={activeTab === product.id}
            onClick={() => setActiveTab(product.id)}
            className={`min-h-12 shrink-0 rounded-lg border px-5 font-semibold transition-all ${
              activeTab === product.id
                ? 'border-forest bg-forest text-white'
                : 'border-line bg-white text-text hover:border-forest/50'
            }`}
          >
            {t(product.tabKey, lang)}
          </button>
        ))}
      </div>

      {/* Product Panel */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <article className="grid gap-0 lg:grid-cols-[.8fr_1.2fr]">
          {/* Visual Side */}
          <div
            className="min-h-72 flex flex-col justify-end p-8"
            style={{ background: activeProduct.bg }}
          >
            <ActiveIcon className="text-6xl text-forest" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-bold font-display text-forest">
              {t(activeProduct.nameKey, lang)}
            </h3>
          </div>

          {/* Specs Side */}
          <div className="p-6 lg:p-8">
            {activeProduct.specs ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left">
                  <tbody className="divide-y divide-line">
                    {activeProduct.specs.map((spec, i) => (
                      <tr key={i}>
                        <th className="py-4 font-semibold text-text">{spec.label}</th>
                        <td className="py-4 text-muted">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <>
                <p className="text-lg leading-8 text-muted">{t(activeProduct.textKey, lang)}</p>
                {activeProduct.extra && (
                  <dl className="mt-6 grid grid-cols-2 gap-4">
                    {activeProduct.extra.map((item, i) => (
                      <div key={i}>
                        <dt className="text-sm text-muted">{item.label}</dt>
                        <dd className="font-semibold text-text">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </>
            )}

            <a
              href="#rfq"
              className="mt-6 inline-flex min-h-12 items-center gap-2 font-bold text-forest hover:text-forest/80 transition-colors"
            >
              <span>{t('specCta', lang)}</span>
              <BiRightArrowAlt size={18} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}