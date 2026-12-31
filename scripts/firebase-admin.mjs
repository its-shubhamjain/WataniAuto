import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

/**
 * Connects to the local emulator by default. A real project needs `--live <project-id>`, so that
 * nobody changes live data by accident. Live access uses the Google account signed in on the
 * computer, never a key file in this repository.
 */
const liveFlag = process.argv.indexOf('--live');
const isLive = liveFlag !== -1;
const projectId = isLive ? process.argv[liveFlag + 1] : 'demo-watani';
if (!projectId) throw new Error('Add the project id after --live');
if (!isLive) process.env.FIRESTORE_EMULATOR_HOST ??= '127.0.0.1:8080';

initializeApp({ projectId });
export const db = getFirestore();
export const target = isLive ? `LIVE project ${projectId}` : 'local emulator';
export const args = process.argv.slice(2, isLive ? liveFlag : undefined);
