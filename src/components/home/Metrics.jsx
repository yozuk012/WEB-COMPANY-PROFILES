import { t } from '@/lib/i18n';

export default function Metrics({ lang }) {
  const metrics = [
    { value: '450+ MT', labelKey: 'metric1', hasBorderRight: true, hasBorderBottom: false },
    { value: '18', labelKey: 'metric2', hasBorderRight: false, hasBorderBottom: false },
    { value: '100%', labelKey: 'metric3', hasBorderRight: true, hasBorderBottom: true },
    { value: '14 days', labelKey: 'metric4', hasBorderRight: false, hasBorderBottom: true },
  ];

  return (
    <section className="bg-white border-b border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {metrics.map((metric, index) => (
          <div 
            key={index}
            className={`p-5 md:p-8 ${metric.hasBorderRight ? 'md:border-r' : ''} ${metric.hasBorderBottom ? 'border-b' : 'md:border-b-0'} border-line`}
          >
            <strong className="font-display text-3xl md:text-4xl font-extrabold text-forest">
              {metric.value}
            </strong>
            <p className="mt-2 text-sm text-muted">
              {t(metric.labelKey, lang)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}