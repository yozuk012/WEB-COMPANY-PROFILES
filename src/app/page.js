'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/home/Header';
import Hero from '@/components/home/Hero';
import Metrics from '@/components/home/Metrics';
import Products from '@/components/home/Products';
import Quality from '@/components/home/Quality';
import ExportProcess from '@/components/home/ExportProcess';
import Estimator from '@/components/home/Estimator';
import RfqForm from '@/components/home/RfqForm';
import Footer from '@/components/home/Footer';

export default function Home() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header lang={lang} setLang={setLang} />

      <main id="main">
        <Hero lang={lang} />
        <Metrics lang={lang} />
        <Products lang={lang} />
        <Quality lang={lang} />
        <ExportProcess lang={lang} />
        <Estimator lang={lang} />
        <RfqForm lang={lang} />
      </main>

      <Footer lang={lang} />
    </>
  );
}