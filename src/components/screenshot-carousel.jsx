'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
const slides = [
  {
    src: '/images/landing/latest-1-discovery.png',
    alt: 'Monadic DNA First Discovery screen showing Morningness explained in plain words',
    label: '01 · FIRST DISCOVERIES',
    title: 'Are you a morning person?',
    description:
      'If you’re wide awake before the alarm goes off, your DNA might be part of the reason.',
  },
  {
    src: '/images/landing/latest-2-senses.png',
    alt: 'My senses chapter showing a research match for grapefruit liking',
    label: '02 · TASTE & SMELL',
    title: 'How do you feel about grapefruit?',
    description:
      'Some people love that first bitter bite. Others reach for the sugar. See what researchers found when they asked people which foods they liked.',
  },
  {
    src: '/images/landing/latest-3-explore.png',
    alt: 'Monadic DNA Explore your traits screen showing Nutrition, Sleep, Mind, Appearance, Fitness, Skin, Mood, and Aging',
    label: '03 · EXPLORE TRAITS',
    title: 'Where would you like to start?',
    description:
      'Look into sleep, see what shapes your sense of taste or find out what researchers have learned about aging.',
  },
  {
    src: '/images/landing/latest-4-story.png',
    alt: 'Monadic DNA Story screen showing illustrated chapters like My mornings, How I move, and In the mirror',
    label: '04 · MY DNA STORY',
    title: 'A book about you',
    description:
      'Open “My mornings” or skip ahead to “In the mirror.” Each chapter brings together a few of your results.',
  },
  {
    src: '/images/landing/latest-5-explained.png',
    alt: 'Monadic DNA Freckling trait screen explaining genotype, effect size, and evidence strength',
    label: '05 · CLEAR EXPLANATIONS',
    title: 'Do freckles run in your family?',
    description:
      'See which variant you carry and how strong the evidence is for a link to freckling.',
  },
  {
    src: '/images/landing/latest-6-share.png',
    alt: 'Monadic DNA Share discovery card screen with privacy toggles for personal details',
    label: '06 · SHARE CARDS',
    title: 'Send a discovery to someone',
    description:
      'Make a card for someone who shares your quirks. You choose which details go on it.',
  },
  {
    src: '/images/landing/latest-7-chat.png',
    alt: 'Monadic DNA Chat screen with explicit AI sharing consent and suggested questions',
    label: '07 · PRIVATE DNA CHAT',
    title: 'What does my result mean?',
    description:
      'Ask private AI to explain a study, then follow up on the part that still puzzles you.',
  },
];

const wrap = (index) => (index + slides.length) % slides.length;

export default function ScreenshotCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [wide, setWide] = useState(false);
  const track = useRef(null);
  const gesture = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');
    const sync = () => {
      setReducedMotion(motion.matches);
      setWide(desktop.matches);
    };
    sync();
    motion.addEventListener('change', sync);
    desktop.addEventListener('change', sync);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(track.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      desktop.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (paused || hovered || !inView || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent((index) => wrap(index + 1));
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, hovered, inView, reducedMotion]);

  function select(index) {
    setPaused(true);
    setCurrent(wrap(index));
  }

  function startSwipe(event) {
    if (!event.isPrimary || event.button !== 0) return;
    gesture.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setPaused(true);
  }

  function drag(event) {
    if (!event.isPrimary || !gesture.current || reducedMotion) return;
    const dx = event.clientX - gesture.current.x;
    if (Math.abs(dx) < 6) return;
    const limit = track.current.clientWidth / (wide ? 3 : 1);
    track.current.dataset.dragging = 'true';
    track.current.style.setProperty('--drag', Math.max(-limit, Math.min(limit, dx)) + 'px');
  }

  function resetSwipe() {
    gesture.current = null;
    delete track.current.dataset.dragging;
    track.current.style.removeProperty('--drag');
  }

  function endSwipe(event) {
    if (!event.isPrimary || !gesture.current) return;
    const dx = event.clientX - gesture.current.x;
    const dy = event.clientY - gesture.current.y;
    resetSwipe();
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) select(current + (dx < 0 ? 1 : -1));
  }

  return (
    <section
      className="screenshots"
      aria-roledescription="carousel"
      aria-label="Monadic DNA app screenshots"
      onPointerEnter={(event) => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible')) setPaused(true);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') select(current - 1);
        if (event.key === 'ArrowRight') select(current + 1);
      }}
    >
      <div
        id="carousel-track"
        ref={track}
        className="grid overflow-hidden select-none cursor-grab active:cursor-grabbing [touch-action:pan-y_pinch-zoom]"
        onPointerDown={startSwipe}
        onPointerMove={drag}
        onPointerUp={endSwipe}
        onPointerCancel={resetSwipe}
      >
        {slides.map((slide, index) => {
          // Keep two slides to the left so adjacent moves can wrap in either direction.
          const position = wrap(index - current + 2) - 2;
          return (
            <div
              key={slide.src}
              className="screenshot-slide flex flex-col items-center text-center gap-gutter-md"
              data-position={position}
              aria-hidden={position < 0 || position >= (wide ? 3 : 1)}
              style={{ '--position': position }}
            >
              <div className="w-full max-w-xs rounded-[20px] overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-bright">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={1080}
                  height={1920}
                  unoptimized
                  draggable={false}
                  className="w-full h-auto block"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs max-w-xs">
                <span className="font-landing-mono text-label-sm text-landing-accent">
                  {slide.label}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">{slide.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {slide.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="carousel-controls flex items-center justify-center">
        {[-1, 1].map((direction) => (
          <button
            key={direction}
            type="button"
            id={direction < 0 ? 'carousel-prev' : 'carousel-next'}
            onClick={() => select(current + direction)}
            aria-label={direction < 0 ? 'Previous screenshot' : 'Next screenshot'}
            className="carousel-arrow grid place-items-center rounded-full border border-light-outline-variant bg-white shadow-sm hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined !text-title-lg" aria-hidden="true">
              {direction < 0 ? 'chevron_left' : 'chevron_right'}
            </span>
          </button>
        ))}
        <div className="flex items-center" role="group" aria-label="Choose screenshot">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={slide.label}
              aria-pressed={current === index}
              onClick={() => select(index)}
              className="grid h-11 w-6 place-items-center"
            >
              <span
                className={
                  current === index
                    ? 'h-2 w-5 rounded-full bg-landing-accent'
                    : 'h-2 w-2 rounded-full bg-light-outline-variant hover:bg-light-outline'
                }
              />
            </button>
          ))}
        </div>
        {!reducedMotion && (
          <button
            type="button"
            className="grid h-11 w-10 place-items-center rounded-full hover:bg-light-surface-container"
            aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
            onClick={() => setPaused(!paused)}
          >
            <span className="material-symbols-outlined !text-title-lg" aria-hidden="true">
              {paused ? 'play_arrow' : 'pause'}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
