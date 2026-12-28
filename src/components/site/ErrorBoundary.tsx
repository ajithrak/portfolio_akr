import React from 'react';

interface ErrorBoundaryProps {
  resetKey: string;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

const isChunkLoadError = (error: unknown): boolean => {
  if (!(error instanceof Error)) return false;
  return (
    error.name === 'ChunkLoadError' ||
    /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
      error.message,
    )
  );
};

/**
 * Catches runtime and lazy-chunk errors inside the router so a stale deploy
 * or demo error shows a recovery screen instead of a blank page.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, isChunkError: false };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, isChunkError: isChunkLoadError(error) };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, isChunkError: false });
    }
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    console.error('Route error boundary caught:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <section aria-labelledby="err-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Error</p>
        <h1 id="err-title" className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
          {this.state.isChunkError ? 'This page needs a quick reload' : 'Something went wrong'}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          {this.state.isChunkError
            ? 'A newer version of the site was published since you opened this tab. Reload to fetch the latest page.'
            : 'An unexpected error prevented this page from rendering. You can reload or head back home.'}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex h-12 items-center justify-center rounded-md border border-accent bg-accent px-6 text-[15px] font-semibold text-on-accent transition-colors duration-200 hover:bg-ink hover:text-accent"
          >
            Reload page
          </button>
          <a
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-md border border-accent bg-accent/10 px-6 text-[15px] font-semibold text-accent-soft transition-colors duration-200 hover:bg-accent hover:text-on-accent"
          >
            Go to the homepage
          </a>
        </div>
      </section>
    );
  }
}
