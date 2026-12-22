// Collegamento a Firebase (autenticazione anonima + Realtime Database).
// Tutto il resto dell'app usa solo queste funzioni, così si può provare anche con un database finto.
import { firebaseConfig } from "../firebase-config.js";

const V = "10.12.2";
export async function connect() {
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const D = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-database.js`);
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app);
  const uid = await new Promise((res, rej) => {
    A.onAuthStateChanged(auth, u => { if (u) res(u.uid); });
    A.signInAnonymously(auth).catch(rej);
  });
  const db = D.getDatabase(app);
  const r = p => D.ref(db, p);
  let offset = 0;
  D.onValue(r(".info/serverTimeOffset"), s => { offset = s.val() || 0; });
  return {
    uid,
    now: () => Date.now() + offset,
    get: async p => (await D.get(r(p))).val(),
    set: (p, v) => D.set(r(p), v),
    update: (p, v) => D.update(r(p), v),
    remove: p => D.remove(r(p)),
    push: (p, v) => D.push(r(p), v),
    watch: (p, cb) => D.onValue(r(p), s => cb(s.val())),
    onAdded: (p, cb) => D.onChildAdded(r(p), s => cb(s.key, s.val())),
    online: cb => D.onValue(r(".info/connected"), s => cb(!!s.val()))
  };
}
