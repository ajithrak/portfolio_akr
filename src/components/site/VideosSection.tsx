import React, { useState } from 'react';
import { SITE, VIDEOS, type Video } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';

/**
 * A "facade" player: a thumbnail button that loads nothing from YouTube until it's clicked,
 * then swaps in the privacy-enhanced (youtube-nocookie) player with autoplay.
 */
const LiteYouTube: React.FC<{ video: Video }> = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink-high ring-1 ring-inset ring-line">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full"
        >
          <img
            src={`/images/videos/${video.id}.webp`}
            alt=""
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-opacity group-hover:opacity-90"
          />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-on-accent shadow-lg transition-transform group-hover:scale-105 motion-reduce:transition-none">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
          <span className="sr-only">Play video: {video.title}</span>
        </button>
      )}
    </div>
  );
};

export const VideosSection: React.FC = () => (
  <section id="videos" aria-labelledby="videos-title" className="border-t border-line">
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <SectionLabel>Videos</SectionLabel>
          <h2 id="videos-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
            Watch how I work
          </h2>
        </div>
        <a
          href={SITE.youTubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm font-medium text-accent-soft hover:text-fg"
        >
          More on YouTube <span aria-hidden="true" className="ml-1">→</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Reveal>
      <ul className="mt-8 grid gap-8 md:grid-cols-2">
        {VIDEOS.map((video, i) => (
          <Reveal as="li" key={video.id} delay={i * 0.05}>
            <LiteYouTube video={video} />
            <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-fg">{video.title}</h3>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);
