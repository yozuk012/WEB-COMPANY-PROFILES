import { BiFile, BiBox, BiClipboard, BiSolidTruck } from 'react-icons/bi';
import { t } from '@/lib/i18n';

const steps = [
  { icon: BiFile, titleKey: 'stepTitle1', descKey: 'step1' },
  { icon: BiBox, titleKey: 'stepTitle2', descKey: 'step2' },
  { icon: BiClipboard, titleKey: 'stepTitle3', descKey: 'step3' },
  { icon: BiSolidTruck, titleKey: 'stepTitle4', descKey: 'step4' },
];

export default function ExportProcess({ lang }) {
  return (
    <section id="export" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="reveal max-w-3xl">
        <p className="font-semibold text-forest">{t('exportKicker', lang)}</p>
        <h2 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-extrabold font-display">
          {t('exportTitle', lang)}
        </h2>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <article key={index} className="bg-white p-7">
              <Icon className="text-3xl text-amber" aria-hidden="true" />
              <h3 className="mt-8 text-xl font-bold font-display">{t(step.titleKey, lang)}</h3>
              <p className="mt-3 text-muted">{t(step.descKey, lang)}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}