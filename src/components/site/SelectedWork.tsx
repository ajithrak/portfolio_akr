import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDIES, type CaseStudy, type Shot } from '../../data/site';
import { BrowserFrame, PhoneFrame } from './Frames';

const study = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug)!;
const pick = (s: CaseStudy, file: string): Shot =>
  [...(s.hero?.shots ?? []), ...(s.galleries ?? []).flatMap((g) => g.shots)].find((x) => x.src.endsWith(`/${file}.webp`))!;

const careme = study('careme-health');
const tnfs = study('tn-food-safety');
const trawel = study('trawelmart');
/** Under NDA: words only, no screens. */
const PRIVATE = [study('banking-platform'), study('auto-parts-marketplace')];

const PHONE = '(min-width: 1024px) 230px, 45vw';

/** A full-width panel tinted with the product's colour. */
const Band: React.FC<{ study: CaseStudy; children: React.ReactNode }> = ({ study: s, children }) => (
  <article
    aria-labelledby={`work-${s.slug}`}
    className="band overflow-hidden"
    style={{ '--band': s.band } as React.CSSProperties}
  >
    <div className="mx-auto flex h-full max-w-[80rem] flex-col px-4 pt-12 sm:px-6 lg:px-8 lg:pt-14">{children}</div>
  </article>
);

const Heading: React.FC<{ study: CaseStudy }> = ({ study: s }) => (
  <h3
    id={`work-${s.slug}`}
    data-spec="text"
    data-gap=""
    data-outline=""
    className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl xl:text-[5.5rem]"
  >
    {s.title}
  </h3>
);

const CaseLink: React.FC<{ study: CaseStudy }> = ({ study: s }) => (
  <Link
    to={`/work/${s.slug}`}
    className="inline-flex h-12 items-center rounded-lg border border-line-strong px-5 font-semibold transition-colors hover:border-fg"
  >
    Read the case study<span className="sr-only">: {s.title}</span>
  </Link>
);

const CareMe: React.FC = () => (
  <Band study={careme}>
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-7">
        <Heading study={careme} />
        <p className="mt-6 text-lg font-medium">
          4.3★ from 105 reviews and 5K+ downloads on Google Play <span className="font-normal text-muted">(checked Dec 2026)</span>
        </p>
      </div>
      <div className="lg:col-span-5">
        <p className="max-w-lg text-lg leading-relaxed text-muted">
          People book a therapist, pay, and talk over video or chat. I built the React Native app from scratch and took
          it through App Store and Google Play review.
        </p>
        <div className="mt-6">
          <CaseLink study={careme} />
        </div>
      </div>
    </div>
    {/* One booking, in order. Phones scroll sideways on small screens. */}
    <ul
      tabIndex={0}
      aria-label="CareMe Health screens, scrollable"
      className="-mx-4 mt-10 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-5 lg:gap-6 lg:overflow-hidden lg:px-0"
    >
      {['app-home', 'app-therapy', 'app-payment', 'app-chat', 'app-wellbeing'].map((file) => (
        <li key={file} className="w-[46%] max-w-[230px] shrink-0 snap-start lg:mt-auto lg:w-auto lg:max-w-none">
          <div data-spec="box">
            <PhoneFrame shot={pick(careme, file)} cropped open sizes={PHONE} />
          </div>
        </li>
      ))}
    </ul>
  </Band>
);

const FoodSafety: React.FC = () => (
  <Band study={tnfs}>
    <div className="grid h-full gap-10 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <Heading study={tnfs} />
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
          Someone in Tamil Nadu reports unsafe food with a photo and a location. The complaint reaches a government
          official's queue in real time. I built both apps and the department's website from scratch.
        </p>
        <div className="mt-6">
          <CaseLink study={tnfs} />
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7 lg:mt-auto lg:gap-6">
        {[
          { file: 'app-3', note: 'The public files a complaint' },
          { file: 'app-5', note: 'with photo and voice evidence' },
          { file: 'app-6', note: 'and officials work the queue' },
        ].map(({ file, note }, i) => (
          <li key={file} className={i === 2 ? 'hidden sm:block' : ''}>
            <p className="mb-3 text-balance font-medium leading-snug text-fg lg:min-h-11">{note}</p>
            <div data-spec="box">
              <PhoneFrame shot={pick(tnfs, file)} cropped open sizes={PHONE} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Band>
);

const Trawelmart: React.FC = () => (
  <Band study={trawel}>
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div className="lg:col-span-6">
        <Heading study={trawel} />
      </div>
      <div className="lg:col-span-6">
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          A Bengaluru tour company's complete site in Next.js: package search with filters, day-by-day itineraries,
          galleries, blog, offers and careers.
        </p>
        <div className="mt-6">
          <CaseLink study={trawel} />
        </div>
      </div>
    </div>
    <div className="relative mt-10 lg:mt-12 lg:min-h-0 lg:flex-1">
      <div data-spec="box" className="w-[92%] lg:w-[88%]">
        <BrowserFrame shot={pick(trawel, 'web-home')} url="trawelmart.com" sizes="(min-width: 1024px) 1080px, 92vw" />
      </div>
      <div data-spec="box" className="absolute right-0 top-[16%] w-[26%] max-w-[250px]">
        <PhoneFrame shot={pick(trawel, 'mobile-home')} cropped open sizes={PHONE} />
      </div>
    </div>
  </Band>
);

export const SelectedWork: React.FC = () => (
  <section id="work" aria-labelledby="work-title">
    <h2 id="work-title" className="sr-only">
      Selected work
    </h2>
    <CareMe />
    <FoodSafety />
    <Trawelmart />

    <div className="relative bg-ink">
      <div className="mx-auto max-w-[80rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ul className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {PRIVATE.map((s) => (
            <li key={s.slug}>
              <h3 data-spec="text" data-outline="" className="text-3xl font-semibold tracking-[-0.035em] text-fg sm:text-4xl">
                <Link to={`/work/${s.slug}`} className="underline-offset-[6px] hover:underline">
                  {s.title}
                </Link>
              </h3>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{s.summary}</p>
              {s.status && (
                <p className="mt-3 max-w-xl text-muted">Still in development and under NDA, so no screens or results yet.</p>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-12">
          <Link to="/work" className="inline-flex min-h-11 items-center font-semibold text-accent-soft underline-offset-4 hover:underline">
            All case studies
          </Link>
        </p>
      </div>
    </div>
  </section>
);
