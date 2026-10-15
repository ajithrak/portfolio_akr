import type { FirebaseOptions } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';

const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// True only when every required env var is present, so the app can run locally
// or on preview deploys without Firebase configured, without crashing.
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let dbPromise: Promise<Firestore | null> | null = null;

/**
 * Loads the Firebase SDK on first use, so it stays out of the initial bundle
 * and never competes with the hero for the main thread.
 */
export const getDb = (): Promise<Firestore | null> => {
  if (!isFirebaseConfigured) return Promise.resolve(null);
  dbPromise ??= Promise.all([import('firebase/app'), import('firebase/firestore')]).then(
    ([{ initializeApp, getApps }, { getFirestore }]) =>
      getFirestore(getApps()[0] ?? initializeApp(firebaseConfig))
  );
  return dbPromise;
};
