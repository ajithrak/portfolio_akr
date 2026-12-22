import React from 'react';
import { FaGithub, FaInstagram, FaLinkedinIn, FaThreads, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { SITE } from '../../data/site';

const SOCIALS = [
  { label: 'Ajith on LinkedIn', href: SITE.linkedInUrl, Icon: FaLinkedinIn },
  { label: 'Ajith on GitHub', href: SITE.gitHubUrl, Icon: FaGithub },
  { label: 'frontend.layer on YouTube', href: SITE.youTubeUrl, Icon: FaYoutube },
  { label: 'frontend.layer on X', href: SITE.xUrl, Icon: FaXTwitter },
  { label: 'frontend.layer on Instagram', href: SITE.instagramUrl, Icon: FaInstagram },
  { label: 'frontend.layer on Threads', href: SITE.threadsUrl, Icon: FaThreads },
];

/** Icon buttons for every social profile. Used in the footer and the Contact section. */
export const SocialLinks: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ul aria-label="Social profiles" className={`flex flex-wrap gap-2 ${className}`}>
    {SOCIALS.map(({ label, href, Icon }) => (
      <li key={href}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (opens in a new tab)`}
          className="grid h-11 w-11 place-items-center rounded-lg text-muted ring-1 ring-inset ring-line transition-colors hover:text-fg hover:ring-accent/60"
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);
