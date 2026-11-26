/* =====================================================
   BB.Q Chicken East Malaysia – Firebase setup (ES module)
   Used ONLY by the contact form (js/contact.js).

   Loads the official Firebase JS SDK from Google's CDN (gstatic),
   pinned to version 13.4.0 so it never changes unexpectedly.
   To upgrade later: change the version number in BOTH URLs.

   Uses "Firestore Lite": a smaller download (about 45 KB instead
   of 190 KB) that can save documents but has no live updates –
   that is all the contact form needs.
   ===================================================== */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore-lite.js';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export { collection, addDoc, serverTimestamp };
