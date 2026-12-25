import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDIES, type CaseStudy, type Shot } from '../../data/site';
import { ShotCarousel } from './ShotCarousel';
import { ThemedImage } from './ThemedImage';

const study = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug)!;
const pick = (s: CaseStudy, file: string): Shot =>
  [...(s.hero?.shots ?? []), ...(s.galleries ?? []).flatMap((g) => g.shots)].find((x) => x.src.endsWith(`/${file}.webp`))!;

interface Card {
  study: CaseStudy;
  text: string;
  /** Screens for the carousel. Projects under NDA show their illustration instead. */
  screens?: { frame: 'phone' | 'browser'; url?: string; files: string[] };
}

const CARDS: Card[] = [
  {
    study: study('careme-health'),
    text: 'A React Native app to book a therapist, pay, and talk over video or chat. 4.3★ from 105 reviews on Google Play (checked Dec 2026).',
    screens: { frame: 'phone', files: ['app-home', 'app-therapy', 'app-payment', 'app-chat', 'app-wellbeing'] },
  },
  {
    study: study('tn-food-safety'),
    text: "People in Tamil Nadu report unsafe food, and officials handle it in real time. I built both apps and the department's website.",
    screens: { frame: 'phone', files: ['app-3', 'app-4', 'app-5', 'app-6'] },
  },
  {
    study: study('trawelmart'),
    text: "A Bengaluru tour company's complete site in Next.js, with package search, itineraries and a blog.",
    screens: { frame: 'browser', url: 'trawelmart.com', files: ['web-home', 'web-search', 'web-itinerary', 'web-blog'] },
  },
  {
    study: study('auto-parts-marketplace'),
    text: 'Search, filtering and discovery across a large parts catalog. In development and under NDA, so this is an illustration.',
  },
];

const bank = study('banking-platform');

const CardText: React.FC<{ card: Card }> = ({ card: { study: s, text } }) => (
  <div>
    <h3 data-spec="text" data-outline="" className="text-2xl font-semibold tracking-[-0.03em] text-fg">
      <Link to={`/work/${s.slug}`} className="underline-offset-[5px] hover:underline">
        {s.title}
      </Link>
    </h3>
    <p className="mt-2 max-w-md leading-relaxed text-muted">{text}</p>
    <Link
      to={`/work/${s.slug}`}
      className="mt-1 inline-flex min-h-11 items-center font-semibold text-accent-soft underline-offset-4 hover:underline"
    >
      Read the case study<span className="sr-only">: {s.title}</span>
    </Link>
  </div>
);

export const SelectedWork: React.FC = () => (
  <section id="work" aria-labelledby="work-title" className="border-t border-line bg-ink">
    <div className="wrap py-16 lg:py-24">
      <h2
        id="work-title"
        data-spec="text"
        data-gap=""
        className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-5xl"
      >
        Selected work
      </h2>

      <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-12 lg:gap-x-10 lg:gap-y-14">
        {CARDS.map((card) => (
          // min-w-0: without it the carousel's row would stretch the grid column.
          <li key={card.study.slug} className="min-w-0">
            {card.screens ? (
              <ShotCarousel
                title={card.study.title}
                frame={card.screens.frame}
                url={card.screens.url}
                shots={card.screens.files.map((f) => pick(card.study, f))}
              >
                <CardText card={card} />
              </ShotCarousel>
            ) : (
              <>
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line-strong">
                  <ThemedImage
                    picture={card.study.illustration!}
                    sizes="(min-width: 1024px) 480px, (min-width: 768px) 44vw, 90vw"
                  />
                </div>
                <div className="mt-5">
                  <CardText card={card} />
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-line pt-6 text-muted">
        <span>
          Also:{' '}
          <Link to={`/work/${bank.slug}`} className="inline-flex min-h-11 items-center font-semibold text-accent-soft underline-offset-4 hover:underline">
            {bank.title}
          </Link>
        </span>
        <Link to="/work" className="inline-flex min-h-11 items-center font-semibold text-accent-soft underline-offset-4 hover:underline">
          All case studies
        </Link>
      </p>
    </div>
  </section>
);
