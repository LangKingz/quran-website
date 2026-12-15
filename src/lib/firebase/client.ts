"use client";

import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

/**
 * Konfigurasi client dibaca dari NEXT_PUBLIC_FIREBASE_* (di-inline saat build).
 * Tidak menggunakan Firebase Storage — file APK didistribusikan via GitHub Releases.
 */
const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function isFirebaseClientConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId);
}

function assertConfigured(): void {
  if (!isFirebaseClientConfigured()) {
    throw new Error(
      "Firebase client belum dikonfigurasi. Isi variabel NEXT_PUBLIC_FIREBASE_* pada file .env.local."
    );
  }
}

export function getFirebaseApp(): FirebaseApp {
  assertConfigured();
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getClientAuth(): Auth {
  return getAuth(getFirebaseApp());
}
