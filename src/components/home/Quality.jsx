import { t } from '@/lib/i18n';

const certifications = ['ISO 9001', 'HACCP', 'Halal', 'Phytosanitary'];

const steps = [
  { num: 1, titleKey: 'qc1t', descKey: 'qc1d' },
  { num: 2, titleKey: 'qc2t', descKey: 'qc2d' },
  { num: 3, titleKey: 'qc3t', descKey: 'qc3d' },
];

export default function Quality({ lang }) {
  return (
    <section id="quality" className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        {/* Left: Intro */}
        <div className="reveal">
          <p className="font-semibold text-[#f0b354]">{t('qualityKicker', lang)}</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-tight font-display">
            {t('qualityTitle', lang)}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            {t('qualityText', lang)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="rounded-full border border-white/20 px-4 py-3 text-sm font-medium"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Timeline */}
        <ol className="space-y-0">
          {steps.map((step, index) => (
            <li
              key={step.num}
              className={`grid grid-cols-[48px_1fr] gap-4 py-6 ${
                index < steps.length - 1 ? 'border-b border-white/15' : ''
              }`}
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-amber font-bold text-navy font-display">
                {step.num}
              </span>
              <div>
                <h3 className="text-xl font-bold font-display">{t(step.titleKey, lang)}</h3>
                <p className="mt-2 text-slate-300">{t(step.descKey, lang)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}