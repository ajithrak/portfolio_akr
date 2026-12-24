import React, { useEffect, useRef } from 'react';
import { CASE_STUDIES, type Shot } from '../../data/site';
import { BookCallButton, ButtonLink } from './Button';
import { BrowserFrame, PhoneFrame } from './Frames';
import { Specs } from './Specs';

const MIN = 0;
const MAX = 100;
const START = 34;
/** Phones start with a narrow strip (see .hero in index.css), so the intro stays readable. */
const START_PHONE = 4;

const shotsOf = (slug: string): Shot[] => {
  const study = CASE_STUDIES.find((c) => c.slug === slug)!;
  return [...(study.hero?.shots ?? []), ...(study.galleries ?? []).flatMap((g) => g.shots)];
};
const shot = (slug: string, file: string) => shotsOf(slug).find((s) => s.src.endsWith(`/${file}.webp`))!;

/**
 * The hero's content. Rendered twice: once as the real page, and once inside the
 * design layer, where CSS redraws the very same markup as a wireframe. The second
 * copy is inert and hidden from assistive tech, so it never repeats for anyone.
 */
const HeroContent: React.FC<{ copy?: boolean }> = ({ copy = false }) => {
  const Title = copy ? 'div' : 'h1';
  return (
    <div className="mx-auto flex h-full max-w-[80rem] flex-col px-4 pt-12 sm:px-6 sm:pt-14 lg:px-8">
      <Title
        id={copy ? undefined : 'hero-title'}
        data-spec="text"
        data-gap=""
        data-outline=""
        className="text-[clamp(2.75rem,12.4vw,4.5rem)] font-semibold leading-[0.94] tracking-[-0.052em] text-fg [text-wrap:wrap] md:text-[min(8.7vw,7.15rem)] md:whitespace-nowrap"
      >
        Web and mobile apps, <br className="hidden md:block" />
        designed and built by <br className="hidden md:block" />
        one senior engineer.
      </Title>

      <div className="mt-10 grid flex-1 gap-12 sm:mt-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:order-2 lg:col-span-5 lg:pl-4">
          <p data-spec="text" data-gap="" className="max-w-lg text-pretty text-lg leading-relaxed text-fg sm:text-xl sm:leading-relaxed">
            I'm Ajith. I help AI SaaS, e-commerce and healthcare teams go from Figma to a fast, working product in
            React, Next.js and React Native.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/#contact">Start a project</ButtonLink>
            <BookCallButton />
          </div>
        </div>

        {/* Real, released products. They run off the bottom edge of the hero. */}
        <div className="relative h-[19rem] overflow-hidden sm:h-[24rem] lg:order-1 lg:col-span-7 lg:h-[25rem]">
          <div data-spec="box" className="absolute left-0 top-0 w-[88%]">
            <BrowserFrame
              shot={shot('trawelmart', 'web-home')}
              url="trawelmart.com"
              priority={!copy}
              sizes="(min-width: 1024px) 640px, 88vw"
            />
          </div>
          <div data-spec="box" className="absolute right-[24%] top-[26%] w-[25%] min-w-[104px]">
            <PhoneFrame shot={shot('tn-food-safety', 'app-3')} open sizes="(min-width: 1024px) 175px, 27vw" priority={!copy} />
          </div>
          <div data-spec="box" className="absolute right-0 top-[12%] w-[25%] min-w-[104px]">
            <PhoneFrame shot={shot('careme-health', 'app-home')} open sizes="(min-width: 1024px) 175px, 27vw" priority={!copy} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const hero = useRef<HTMLElement>(null);
  const handle = useRef<HTMLDivElement>(null);

  // The static HTML carries the desktop start; tell assistive tech the phone one.
  useEffect(() => {
    if (!window.matchMedia('(max-width: 47.99rem)').matches) return;
    handle.current?.setAttribute('aria-valuenow', String(START_PHONE));
    handle.current?.setAttribute('aria-valuetext', `${START_PHONE}% design, ${100 - START_PHONE}% shipped`);
  }, []);

  // Written straight to CSS, so dragging never re-renders React.
  const setSeam = (value: number) => {
    const v = Math.round(Math.min(MAX, Math.max(MIN, value)) * 10) / 10;
    hero.current?.removeAttribute('data-intro');
    hero.current?.style.setProperty('--seam', `${v}%`);
    handle.current?.setAttribute('aria-valuenow', String(Math.round(v)));
    handle.current?.setAttribute('aria-valuetext', `${Math.round(v)}% design, ${Math.round(100 - v)}% shipped`);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus({ preventScroll: true });
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId) || !hero.current) return;
    const r = hero.current.getBoundingClientRect();
    setSeam(((e.clientX - r.left) / r.width) * 100);
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const now = Number(handle.current?.getAttribute('aria-valuenow') ?? START);
    const step = e.shiftKey ? 10 : 3;
    const to: Record<string, number> = {
      ArrowLeft: now - step,
      ArrowDown: now - step,
      ArrowRight: now + step,
      ArrowUp: now + step,
      Home: MIN,
      End: MAX,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    setSeam(to[e.key]);
  };

  return (
    <section ref={hero} data-intro="" aria-labelledby="hero-title" className="hero relative isolate overflow-hidden bg-ink">
      <HeroContent />

      <div aria-hidden="true" inert className="hero-design bp pointer-events-none absolute inset-0 bg-ink text-fg">
        <HeroContent copy />
        <Specs />
      </div>

      <div className="hero-seam pointer-events-none absolute inset-0 z-10">
        <span aria-hidden="true" className="absolute inset-y-0 -left-px w-0.5 bg-white light:bg-ink-high" />
        <span aria-hidden="true" className="absolute right-full top-3 mr-3 text-sm font-medium text-[#12111a] max-md:hidden">
          Design
        </span>
        <span aria-hidden="true" className="absolute left-3 top-3 text-sm font-medium text-fg max-md:hidden">
          Shipped
        </span>
        <div
          ref={handle}
          role="slider"
          tabIndex={0}
          aria-label="Compare the design with the shipped page"
          aria-orientation="horizontal"
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={START}
          aria-valuetext={`${START}% design, ${100 - START}% shipped`}
          // Stops the browser from starting its own drag of the screenshot under the handle.
          onMouseDown={(e) => e.preventDefault()}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute bottom-24 left-0 grid h-14 w-14 -translate-x-1/2 cursor-ew-resize touch-pan-y select-none place-items-center rounded-full bg-white text-[#12111a] shadow-[0_2px_14px_rgb(18_17_26/0.45)] focus-visible:rounded-full"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </div>
      </div>
    </section>
  );
};
