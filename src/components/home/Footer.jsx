import { BiUpArrowAlt, BiMessageDots } from 'react-icons/bi';
import { t } from '@/lib/i18n';

export default function Footer({ lang }) {
  return (
    <>
      <footer className="bg-[#071522] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-2 lg:px-8">
          <div>
            <p className="font-display text-xl font-bold text-white">NBE GLOBAL</p>
            <p className="mt-3 max-w-md text-sm leading-6">
              {t('footerDesc', lang)}
            </p>
          </div>
          <div className="md:text-right">
            <a
              href="#home"
              className="inline-flex min-h-12 items-center gap-2 text-white hover:text-amber transition-colors"
            >
              {t('backToTop', lang)} <BiUpArrowAlt size={18} />
            </a>
            <p className="mt-3 text-sm">{t('copyright', lang)}</p>
          </div>
        </div>
      </footer>

      {/* Floating CTA Mobile */}
      <a
        href="#rfq"
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-amber text-2xl text-navy shadow-xl md:hidden transition-transform active:scale-95"
        aria-label={t('floatingCta', lang)}
      >
        <BiMessageDots size={24} />
      </a>
    </>
  );
}