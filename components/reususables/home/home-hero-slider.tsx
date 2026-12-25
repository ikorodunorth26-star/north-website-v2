"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MoveLeft, MoveRight } from "lucide-react";

import type { FigmaAsset } from "@/lib/content/figma-assets";
import { homeContent } from "@/lib/content/home";
import { cn } from "@/lib/utils";

import HomeEditorialSlide from "./home-editorial-slide";
import HomeHero from "./home-hero";

const AUTO_SLIDE_MS = 10000;

type HomeHeroSliderProps = {
	hero?: {
		headline: string;
		description: string;
		cta: string;
		ctaHref: string;
		image: FigmaAsset;
		imageClassName: string;
	};
	editorialSlides?: Array<{
		headline: string;
		description: string;
		cta: string;
		href: string;
		image: FigmaAsset;
		imageClassName: string;
	}>;
};

const HomeHeroSlider = ({ hero = homeContent.hero, editorialSlides = [...homeContent.editorialSlides] }: HomeHeroSliderProps) => {
	const slideCount = editorialSlides.length + 1;
	const [index, setIndex] = useState(0);
	const rootRef = useRef<HTMLDivElement>(null);
	const pausedRef = useRef(false);

	const showSlide = useCallback(
		(next: number) => {
			setIndex(((next % slideCount) + slideCount) % slideCount);
		},
		[slideCount],
	);

	useEffect(() => {
		const root = rootRef.current;
		if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		let timer: ReturnType<typeof setInterval> | undefined;
		let visible = true;

		const stop = () => {
			if (!timer) return;
			clearInterval(timer);
			timer = undefined;
		};

		const start = () => {
			if (timer) return;
			timer = setInterval(() => {
				if (!visible || pausedRef.current) return;
				setIndex((current) => (current + 1) % slideCount);
			}, AUTO_SLIDE_MS);
		};

		const observer = new IntersectionObserver(
			([entry]) => {
				visible = entry.isIntersecting;
				if (visible) start();
				else stop();
			},
			{ threshold: 0.35 },
		);

		const pause = () => {
			pausedRef.current = true;
		};
		const resume = () => {
			pausedRef.current = false;
		};

		observer.observe(root);
		root.addEventListener("mouseenter", pause);
		root.addEventListener("mouseleave", resume);
		root.addEventListener("focusin", pause);
		root.addEventListener("focusout", resume);
		start();

		return () => {
			stop();
			observer.disconnect();
			root.removeEventListener("mouseenter", pause);
			root.removeEventListener("mouseleave", resume);
			root.removeEventListener("focusin", pause);
			root.removeEventListener("focusout", resume);
		};
	}, [slideCount]);

	return (
		<div ref={rootRef} className="relative overflow-hidden" aria-roledescription="carousel" aria-label="Homepage highlights">
			<div
				className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
				style={{ width: `${slideCount * 100}%`, transform: `translate3d(-${(index * 100) / slideCount}%, 0, 0)` }}>
				<div className="relative shrink-0 [&_section>div.relative.z-10>div.flex.items-end.justify-between]:invisible" style={{ width: `${100 / slideCount}%` }} aria-hidden={index !== 0} inert={index !== 0}>
					<HomeHero hero={hero} />
				</div>

				{editorialSlides.map((slide, editorialIndex) => {
					const slideIndex = editorialIndex + 1;

					return (
						<div key={slide.headline} className="shrink-0" style={{ width: `${100 / slideCount}%` }} aria-hidden={index !== slideIndex} inert={index !== slideIndex}>
							<HomeEditorialSlide
								{...slide}
								activeIndex={slideIndex}
								typing={index === slideIndex}
								onSelect={showSlide}
								onPrev={() => showSlide(slideIndex - 1)}
								onNext={() => showSlide(slideIndex + 1)}
							/>
						</div>
					);
				})}
			</div>

			{index === 0 ? (
				<div className="pointer-events-none absolute inset-x-0 bottom-8 z-30 lg:bottom-10">
					<div className="mx-auto flex w-full max-w-council items-end justify-between px-5 md:px-10 min-[1408px]:px-0">
						<div className="pointer-events-auto flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
							{Array.from({ length: slideCount }, (_, itemIndex) => (
								<button
									key={itemIndex}
									type="button"
									role="tab"
									aria-selected={itemIndex === 0}
									aria-label={`Slide ${itemIndex + 1}`}
									className={cn("h-1 rounded-full", itemIndex === 0 ? "w-9 bg-council-lime" : "w-4 bg-white/25")}
									onClick={() => showSlide(itemIndex)}
								/>
							))}
						</div>
						<div className="pointer-events-auto flex items-center gap-3 lg:gap-4">
							<button
								type="button"
								className="inline-flex size-12 items-center justify-center rounded-full border border-white/25 bg-[#14382e]/75 text-white lg:size-[52px] lg:border-transparent lg:bg-council-green/80"
								aria-label="Previous slide"
								onClick={() => showSlide(index - 1)}>
								<MoveLeft className="size-[18px] lg:size-5" aria-hidden="true" />
							</button>
							<button
								type="button"
								className="inline-flex size-12 items-center justify-center rounded-full bg-[#1e5646] text-white lg:size-[52px] lg:bg-council-lime lg:text-council-green"
								aria-label="Next slide"
								onClick={() => showSlide(index + 1)}>
								<MoveRight className="size-[18px] lg:size-5" aria-hidden="true" />
							</button>
						</div>
					</div>
				</div>
			) : null}
		</div>
	);
};

export default HomeHeroSlider;
