/** Loading attributes: eager and high priority only for the image that is the page's LCP. */
export const imgLoad = (priority: boolean) =>
  priority ? ({ loading: 'eager', fetchPriority: 'high' } as const) : ({ loading: 'lazy' } as const);
