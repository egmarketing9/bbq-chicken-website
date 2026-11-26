/* =====================================================
   BB.Q Chicken East Malaysia – Firebase web config

   These values are PUBLIC BY DESIGN. Every website that uses
   Firebase sends them to the visitor's browser. They only say
   WHICH Firebase project to talk to – they are not passwords.

   Security comes from firestore.rules (in the project root):
   the website may only ADD new contact messages. Nobody can
   read, change or delete them from the website.

   Never put secrets or Firebase Admin SDK keys in public/.
   ===================================================== */

export const firebaseConfig = {
  apiKey: 'AIzaSyC8G-K6jyM3ahEhM31gqK3Yc1i1tNtUzpw',
  authDomain: 'bbq-chicken-website.firebaseapp.com',
  projectId: 'bbq-chicken-website',
  storageBucket: 'bbq-chicken-website.firebasestorage.app',
  messagingSenderId: '133469574831',
  appId: '1:133469574831:web:1ca1fe4de2a0151a4de65a',
};
