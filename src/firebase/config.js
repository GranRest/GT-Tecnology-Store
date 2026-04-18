import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDG3gzT0EY8GaroPP9bXIY-P1H-hgRU6gc",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "gttecnology-store.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "gttecnology-store",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "gttecnology-store.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "155114222080",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:155114222080:web:a9d67de85cd47bc0039ee5",
  measurementId:
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-87P31D5JPJ",
};

const requiredConfigKeys = [
  "apiKey",
  "authDomain",
  "projectId",
  "storageBucket",
  "messagingSenderId",
  "appId",
];

export const hasFirebaseConfig = requiredConfigKeys.every(
  (key) => Boolean(firebaseConfig[key]),
);

const app = hasFirebaseConfig
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

export const db = app ? getFirestore(app) : null;
