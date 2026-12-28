import React from 'react';
import { LuCodeXml, LuHeartPulse, LuLandmark, LuPlane, LuShieldCheck, LuSparkles } from 'react-icons/lu';
import { SITE, TEAMS } from '../../data/site';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Healthcare: LuHeartPulse,
  Government: LuShieldCheck,
  Travel: LuPlane,
  Banking: LuLandmark,
  'IT services': LuCodeXml,
  AI: LuSparkles,
};

/** Employers and clients as six equal cards on a full-width tint. No logos. */
export const TeamsStrip: React.FC = () => (
  <section aria-labelledby="teams-title" className="border-t border-line bg-ink">
    <div className="bg-accent/10">
      <div className="wrap py-8 lg:py-10">
        <h2 id="teams-title" className="text-lg text-fg! [-webkit-text-stroke:0]!">
          <span className="font-semibold">{SITE.experience}.</span> Teams I've built for:
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TEAMS.map(({ name, sector, work }) => {
            const Icon = ICONS[sector];
            return (
              <li key={name} className="flex flex-col rounded-lg border border-accent/30 bg-ink p-4">
                <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <p className="mt-3 text-[15px] font-semibold leading-snug text-fg [text-wrap:balance]">{name}</p>
                <p className="mt-2 text-sm leading-snug text-muted">{work}</p>
                <p className="mt-auto pt-3 text-sm font-medium text-accent-soft">{sector}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);
