import React from 'react';
import type { ThemedPicture } from '../../data/site';

/**
 * A picture with a dark and a light version. CSS shows the one for <html data-theme>, which is
 * set before first paint, so the wrong one never flashes and the header toggle just works.
 *
 * Both are loading="lazy" on purpose: browsers never fetch a lazy image that is display:none, but
 * they do fetch an eager one. When the picture is at the top of a page, scripts/prerender.mjs adds
 * a high-priority preload for the active version, so it still starts loading straight away.
 * <picture> with prefers-color-scheme can't do this: it ignores the visitor's own theme choice.
 */
export const ThemedImage: React.FC<{
  picture: ThemedPicture;
  sizes: string;
  /** Matches the preload's priority, for a picture at the top of the page. */
  priority?: boolean;
  className?: string;
}> = ({ picture, sizes, priority = false, className = '' }) => {
  const { dark, light, smallWidth, width, height, alt } = picture;
  const version = (file: ThemedPicture['dark'], show: string) => (
    <img
      src={file.src}
      srcSet={`${file.small} ${smallWidth}w, ${file.src} ${width}w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`${show} h-auto w-full ${className}`}
    />
  );
  return (
    <>
      {version(dark, 'block light:hidden')}
      {version(light, 'hidden light:block')}
    </>
  );
};
