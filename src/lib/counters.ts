import { getDb, isFirebaseConfigured } from './firebase';

export interface SiteCounters {
  visits: number;
  contacts: number;
}

const COUNTERS_DOC = 'stats/counters';

/** Increments a counter field. Fails silently — analytics must never block the UI. */
const bumpCounter = async (field: keyof SiteCounters) => {
  try {
    const db = await getDb();
    if (!db) return;
    const { doc, increment, setDoc } = await import('firebase/firestore');
    await setDoc(doc(db, COUNTERS_DOC), { [field]: increment(1) }, { merge: true });
  } catch (err) {
    console.error(`Failed to increment ${field}:`, err);
  }
};

const VISIT_SESSION_KEY = 'portfolio_visit_counted';

/** Counts at most once per browser tab session, so refreshes/navigation don't inflate the number. */
export const recordVisit = () => {
  if (!isFirebaseConfigured) return;
  try {
    if (sessionStorage.getItem(VISIT_SESSION_KEY)) return;
    sessionStorage.setItem(VISIT_SESSION_KEY, '1');
  } catch {
    return;
  }
  bumpCounter('visits');
};

export const recordContactSubmission = () => {
  if (!isFirebaseConfigured) return;
  bumpCounter('contacts');
};

/** Subscribes to live counter values. Returns an unsubscribe function. */
export const subscribeToCounters = (callback: (counters: SiteCounters) => void): (() => void) => {
  let unsubscribe: (() => void) | null = null;
  let cancelled = false;

  (async () => {
    const db = await getDb();
    if (!db || cancelled) return;
    const { doc, onSnapshot } = await import('firebase/firestore');
    if (cancelled) return;
    unsubscribe = onSnapshot(
      doc(db, COUNTERS_DOC),
      (snap) => {
        const data = snap.data();
        callback({ visits: data?.visits ?? 0, contacts: data?.contacts ?? 0 });
      },
      (err) => console.error('Failed to read counters:', err)
    );
  })().catch((err) => console.error('Failed to load counters:', err));

  return () => {
    cancelled = true;
    unsubscribe?.();
  };
};
