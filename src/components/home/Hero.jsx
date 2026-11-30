'use client';

import { useState, useEffect, useRef } from 'react';
import { BiRightArrowAlt, BiDownload } from 'react-icons/bi';
import { t } from '@/lib/i18n';

const slides = [
	{
		id: 1,
		bg: 'linear-gradient(90deg,rgba(6,19,30,.96) 0%,rgba(6,19,30,.72) 50%,rgba(6,19,30,.2)),radial-gradient(circle at 75% 38%,#497659 0 9%,transparent 10%),linear-gradient(135deg,#102f28,#4c6b51 52%,#c89547)',
	},
	{
		id: 2,
		bg: 'linear-gradient(90deg,rgba(6,19,30,.96),rgba(6,19,30,.7) 52%,rgba(6,19,30,.2)),repeating-linear-gradient(90deg,transparent 0 60px,rgba(255,255,255,.07) 61px 63px),linear-gradient(145deg,#142d3e,#385564 55%,#81949a)',
	},
	{
		id: 3,
		bg: 'linear-gradient(90deg,rgba(6,19,30,.97),rgba(6,19,30,.72) 52%,rgba(6,19,30,.18)),radial-gradient(ellipse at 75% 45%,#daaf62 0 8%,transparent 9%),linear-gradient(145deg,#183822,#617642 58%,#b8843f)',
	},
];

export default function Hero({ lang }) {
	const [current, setCurrent] = useState(0);
	const timerRef = useRef(null);

	const show = (index) => {
		setCurrent(index);
	};

	useEffect(() => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!prefersReducedMotion) {
			timerRef.current = setInterval(() => {
				setCurrent((prev) => (prev + 1) % slides.length);
			}, 5500);
		}
		return () => clearInterval(timerRef.current);
	}, []);

	const handleDotClick = (index) => {
		clearInterval(timerRef.current);
		show(index);
		// Restart autoplay
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!prefersReducedMotion) {
			timerRef.current = setInterval(() => {
				setCurrent((prev) => (prev + 1) % slides.length);
			}, 5500);
		}
	};

	return (
		<section id="home" className="hero relative flex items-end overflow-hidden bg-navy text-white min-h-[100vh] min-h-[100dvh]">
			{/* Background Slides */}
			<div className="absolute inset-0" aria-hidden="true">
				{slides.map((slide, index) => (
					<div
						key={slide.id}
						className={`slide ${current === index ? 'active' : ''}`}
						style={{ background: slide.bg }}
					/>
				))}
				<div className="grain absolute inset-0 opacity-30" />
			</div>

			{/* Content */}
			<div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-12 pt-32 lg:grid-cols-[1.2fr_.8fr] lg:px-8 lg:pb-20">
				<div className="max-w-3xl">
					<p className="mb-6 flex items-center gap-3 text-sm font-semibold text-[#f4bd69]">
						<span className="h-px w-10 bg-amber" />
						<span>{t('heroEyebrow', lang)}</span>
					</p>
					<h1 className="text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold leading-[1.04] tracking-[-.045em] font-display">
						{t('heroTitle', lang)}
					</h1>
					<p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
						{t('heroText', lang)}
					</p>
					<div className="mt-8 flex flex-col gap-3 sm:flex-row">
						<a
							href="#rfq"
							className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-amber px-6 font-bold text-navy active:scale-[.98] transition-transform"
						>
							<span>{t('heroPrimary', lang)}</span>
							<BiRightArrowAlt size={20} />
						</a>
						<a
							href="#products"
							className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border border-white/25 px-6 font-semibold hover:bg-white/10 transition-colors"
						>
							<BiDownload size={20} />
							<span>{t('heroSecondary', lang)}</span>
						</a>
					</div>
				</div>

				{/* Aside Info */}
				<aside className="self-end border-l-2 border-amber bg-[#0b1b2b]/75 p-6 backdrop-blur-sm rounded-r-lg">
					<p className="text-sm text-slate-300">{t('portLabel', lang)}</p>
					<p className="mt-2 font-display text-2xl font-bold">Tanjung Perak, Surabaya</p>
					<div className="mt-6 grid grid-cols-2 gap-6">
						<div>
							<strong className="font-display text-2xl text-[#f4bd69]">FOB / CIF</strong>
							<p className="mt-1 text-sm text-slate-300">{t('terms', lang)}</p>
						</div>
						<div>
							<strong className="font-display text-2xl text-[#f4bd69]">14–21</strong>
							<p className="mt-1 text-sm text-slate-300">{t('lead', lang)}</p>
						</div>
					</div>
				</aside>
			</div>

			{/* Slide Dots */}
			<div className="absolute bottom-4 right-5 z-10 flex gap-2" aria-label="Hero slides">
				{slides.map((_, index) => (
					<button
						key={index}
						onClick={() => handleDotClick(index)}
						className={`slide-dot h-12 w-12 rounded-full border border-white/30 font-semibold transition-colors ${
							current === index ? 'bg-white/15 text-white' : 'bg-transparent text-white/50 hover:bg-white/10'
						}`}
						aria-label={`Slide ${index + 1}`}
						aria-current={current === index ? 'true' : 'false'}
					>
						{String(index + 1).padStart(2, '0')}
					</button>
				))}
			</div>
		</section>
	);
}