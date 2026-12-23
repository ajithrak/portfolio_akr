import React from 'react';
import { SITE, TEAMS } from '../../data/site';

/** Employers and clients, as plain text: no logos. */
export const TeamsStrip: React.FC = () => (
  <section aria-labelledby="teams-title" className="border-t border-line bg-ink">
    <div className="mx-auto grid max-w-[80rem] gap-3 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
      <h2 id="teams-title" className="font-medium text-fg lg:col-span-4 [-webkit-text-stroke:0]!">
        {SITE.experience}. Teams I've built for:
      </h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted lg:col-span-8">
        {TEAMS.map((team) => (
          <li key={team}>{team.charAt(0).toUpperCase() + team.slice(1)}</li>
        ))}
      </ul>
    </div>
  </section>
);
