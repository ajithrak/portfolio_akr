import React from 'react';
import { TEAMS } from '../../data/site';

/** Employers and clients, as plain text: no logos. */
export const TeamsStrip: React.FC = () => (
  <section aria-labelledby="teams-title" className="border-t border-line">
    <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:px-6 lg:flex-row lg:items-baseline lg:gap-8 lg:px-8">
      <h2 id="teams-title" className="shrink-0 text-sm font-medium text-fg">
        Teams I've built for
      </h2>
      <ul className="flex flex-wrap gap-y-1.5 text-sm text-muted">
        {TEAMS.map((team, i) => (
          <li key={team}>
            {team}
            {i < TEAMS.length - 1 && (
              <span aria-hidden="true" className="mx-2.5 text-subtle">
                ·
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
