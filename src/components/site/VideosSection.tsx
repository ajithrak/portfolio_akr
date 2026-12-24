import React, { useState } from 'react';
import { SITE, VIDEOS, type Video } from '../../data/site';

/**
 * A "facade" player: a thumbnail button that loads nothing from YouTube until it's clicked,
 * then swaps in the privacy-enhanced (youtube-nocookie) player with autoplay.
 */
const LiteYouTube: React.FC<{ video: Video }> = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink-high ring-1 ring-line">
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
            <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-on-accent transition-colors group-hover:bg-fg group-hover:text-ink">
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
  <section id="videos" aria-labelledby="videos-title" className="border-t border-line bg-ink">
    <div className="mx-auto max-w-[80rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h2
        id="videos-title"
        data-spec="text"
        data-gap=""
        className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-6xl"
      >
        Watch how I work
      </h2>
      <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-16">
        {VIDEOS.map((video) => (
          <li key={video.id}>
            <LiteYouTube video={video} />
            <h3 className="mt-4 max-w-lg text-2xl font-semibold leading-snug tracking-[-0.03em] text-fg">{video.title}</h3>
          </li>
        ))}
      </ul>
      <a
        href={SITE.youTubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex min-h-11 items-center font-semibold text-accent-soft underline-offset-4 hover:underline"
      >
        More on YouTube<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  </section>
);
