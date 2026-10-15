import React, { useEffect, useRef, useState } from 'react';
import { isFirebaseConfigured } from '../lib/firebase';
import { subscribeToCounters, type SiteCounters } from '../lib/counters';

export const VisitorStats: React.FC = () => {
  const [counters, setCounters] = useState<SiteCounters | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  // Only load Firebase once the footer is near the viewport.
  useEffect(() => {
    const el = ref.current;
    if (!isFirebaseConfigured || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    return subscribeToCounters(setCounters);
  }, [visible]);

  if (!isFirebaseConfigured) return null;

  return (
    <p ref={ref} className="min-h-4 text-xs text-gray-400 dark:text-zinc-500 tabular-nums">
      {counters && (
        <>
          {counters.visits.toLocaleString()} visits &middot; {counters.contacts.toLocaleString()} messages
        </>
      )}
    </p>
  );
};
