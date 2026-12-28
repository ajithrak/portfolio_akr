import React, { useState } from 'react';
import { ExternalButton } from './Button';
import { buttonClass } from './buttonClass';
import { SITE, VIDEOS, type Video } from '../../data/site';

/**
 * A "facade" player: a thumbnail button that loads nothing from YouTube until it's clicked,
 * then swaps in the privacy-enhanced (youtube-nocookie) player with autoplay.
 */
const LiteYouTube: React.FC<{ video: Video; playing: boolean; onPlay: () => void }> = ({ video, playing, onPlay }) => {
  return (
    <div className="relative aspect-video overflow-hidden border-b border-line-strong bg-ink-high">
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
          onClick={onPlay}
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
            <span className="grid h-14 w-14 place-items-center rounded-md bg-accent text-on-accent transition-colors group-hover:bg-on-accent group-hover:text-accent">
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

const VideoCard: React.FC<{ video: Video }> = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <li className="flex flex-col overflow-hidden rounded-lg border border-line-strong">
      <LiteYouTube video={video} playing={playing} onPlay={() => setPlaying(true)} />
      <h3 className="p-5 text-2xl font-semibold leading-snug tracking-[-0.03em] text-fg sm:p-6">{video.title}</h3>
      <div className="mt-auto grid gap-3 px-5 pb-5 min-[420px]:grid-cols-2 sm:px-6 sm:pb-6">
        <button type="button" onClick={() => setPlaying(true)} className={buttonClass('primary', 'md', 'justify-center px-3!')}>
          Play video<span className="sr-only">: {video.title}</span>
        </button>
        <ExternalButton href={`https://www.youtube.com/watch?v=${video.id}`} variant="secondary" className="justify-center px-3!">
          Watch on YouTube<span className="sr-only">: {video.title}</span>
        </ExternalButton>
      </div>
    </li>
  );
};

export const VideosSection: React.FC = () => (
  <section id="videos" aria-labelledby="videos-title" className="border-t border-line bg-ink">
    <div className="wrap py-6 lg:py-10">
      <h2
        id="videos-title"
        data-spec="text"
        data-gap=""
        className="text-4xl font-semibold leading-none tracking-[-0.045em] text-fg sm:text-5xl"
      >
        Watch how I work
      </h2>
      <ul className="mt-8 grid gap-x-8 gap-y-8 md:grid-cols-2">
        {VIDEOS.map((video) => (
          <VideoCard key={video.id} video={video} />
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
