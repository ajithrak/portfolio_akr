import React, { useRef } from 'react';
import { CASE_STUDIES, type Shot } from '../../data/site';
import { BookCallButton, ButtonLink } from './Button';
import { BrowserFrame, PhoneFrame } from './Frames';
import { Specs } from './Specs';

const MIN = 0;
const MAX = 100;
/** Where it rests, roughly: in the side margin, clear of the headline (see .hero in index.css). */
const START = 5;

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
    <div className="grid h-full wrap content-start items-center gap-x-8 gap-y-10 py-10 lg:grid-cols-2 lg:py-12">
      <div>
        <Title
          id={copy ? undefined : 'hero-title'}
          data-spec="text"
          data-outline=""
          className="text-[clamp(2.125rem,9.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-fg [text-wrap:wrap] md:whitespace-nowrap lg:text-[min(3.9vw,3rem)]"
        >
          Web and mobile apps, <br className="hidden md:block" />
          designed and built by <br className="hidden md:block" />
          one senior engineer.
        </Title>

        <div className="mt-6">
          <p data-spec="text" className="max-w-lg text-pretty text-lg leading-relaxed text-fg">
            I'm Ajith. I help AI SaaS, e-commerce and healthcare teams go from Figma to a fast, working product in
            React, Next.js and React Native.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/#contact">Start a project</ButtonLink>
            <BookCallButton />
          </div>
        </div>
      </div>

      {/* Real, released products: a website and an app. Both run off the panel's edges, so it is filled to the bottom. */}
      <div className="relative aspect-[1/0.645] w-full max-w-xl overflow-hidden rounded-lg border border-accent/30 bg-accent/10">
        <div className="absolute left-[5%] top-[7.75%] w-[122%]">
          <BrowserFrame
            shot={shot('trawelmart', 'web-home')}
            url="trawelmart.com"
            priority={!copy}
            sizes="(min-width: 1024px) 600px, 112vw"
          />
        </div>
        <div data-spec="box" className="absolute right-[5%] top-[21%] w-[27%]">
          <PhoneFrame shot={shot('careme-health', 'app-home')} open sizes="(min-width: 1024px) 130px, 26vw" priority={!copy} />
        </div>
      </div>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const hero = useRef<HTMLElement>(null);
  const handle = useRef<HTMLDivElement>(null);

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
        <span aria-hidden="true" className="absolute inset-y-0 -left-px w-0.5 bg-accent" />
        <span aria-hidden="true" className="absolute right-full top-3 mr-3 text-sm font-medium text-accent max-[1199px]:hidden">
          Design
        </span>
        <span aria-hidden="true" className="absolute left-3 top-3 text-sm font-medium text-fg max-[1199px]:hidden">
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
          className="pointer-events-auto absolute bottom-24 left-0 grid h-11 w-11 -translate-x-1/2 cursor-ew-resize touch-pan-y select-none place-items-center rounded-md bg-accent text-on-accent "
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </div>
      </div>
    </section>
  );
};
