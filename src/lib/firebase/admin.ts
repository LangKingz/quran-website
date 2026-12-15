import "server-only";

import { cert, getApp, getApps, initializeApp, applicationDefault, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

export class FirebaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FirebaseConfigError";
  }
}

const ADMIN_APP_NAME = "quran-digital-admin";

function normalizePrivateKey(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  return raw
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\\n/g, "\n");
}

export function isFirebaseAdminConfigured(): boolean {
  return Boolean(
    (process.env.FIREBASE_PROJECT_ID?.trim() &&
      process.env.FIREBASE_CLIENT_EMAIL?.trim() &&
      process.env.FIREBASE_PRIVATE_KEY?.trim()) ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim()
  );
}

function createAdminApp(): App {
  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY);

  if (projectId && clientEmail && privateKey) {
    return initializeApp(
      { credential: cert({ projectId, clientEmail, privateKey }), projectId },
      ADMIN_APP_NAME
    );
  }

  if (process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim()) {
    return initializeApp({ credential: applicationDefault(), projectId }, ADMIN_APP_NAME);
  }

  throw new FirebaseConfigError(
    "Firebase Admin belum dikonfigurasi. Isi FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, dan FIREBASE_PRIVATE_KEY."
  );
}

export function getAdminApp(): App {
  return getApps().some((app) => app.name === ADMIN_APP_NAME)
    ? getApp(ADMIN_APP_NAME)
    : createAdminApp();
}

let firestoreInstance: Firestore | null = null;

export function adminDb(): Firestore {
  if (!firestoreInstance) {
    firestoreInstance = getFirestore(getAdminApp());
    try {
      firestoreInstance.settings({ ignoreUndefinedProperties: true });
    } catch {
      // Abaikan jika settings() sudah pernah dipanggil pada instance yang di-reuse di serverless runtime.
    }
  }
  return firestoreInstance;
}

export function adminAuth(): Auth {
  return getAuth(getAdminApp());
}
