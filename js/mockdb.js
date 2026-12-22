// Database finto per provare il gioco su un solo computer: ogni scheda del browser è un "telefono".
// Si attiva aggiungendo ?prova all'indirizzo. I dati restano nel browser e le schede si parlano tra loro.
const KEY = "va-mockdb", ch = new BroadcastChannel("va-mockdb");
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
const save = t => localStorage.setItem(KEY, JSON.stringify(t));
const parts = p => p.split("/").filter(Boolean);
const getAt = (t, p) => parts(p).reduce((o, k) => (o == null ? undefined : o[k]), t);
function setAt(t, p, v) {
  const ks = parts(p); let o = t;
  for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null || typeof o[ks[i]] !== "object") o[ks[i]] = {}; o = o[ks[i]]; }
  const last = ks[ks.length - 1];
  if (v === null || v === undefined) delete o[last]; else o[last] = JSON.parse(JSON.stringify(v));
}
export async function connect() {
  let uid = sessionStorage.getItem("va-uid");
  if (!uid) { uid = "u" + Math.random().toString(36).slice(2, 9); sessionStorage.setItem("va-uid", uid); }
  const watchers = [], added = [];
  const fire = () => {
    const t = load();
    watchers.forEach(w => { const v = getAt(t, w.p) ?? null, s = JSON.stringify(v); if (s !== w.last) { w.last = s; w.cb(v); } });
    added.forEach(a => { const o = getAt(t, a.p) || {}; Object.keys(o).sort().forEach(k => { if (!a.seen.has(k)) { a.seen.add(k); a.cb(k, o[k]); } }); });
  };
  ch.onmessage = () => setTimeout(fire, 0);
  const commit = fn => { const t = load(); fn(t); save(t); ch.postMessage(1); setTimeout(fire, 0); };
  return {
    uid,
    now: () => Date.now(),
    get: async p => getAt(load(), p) ?? null,
    set: async (p, v) => commit(t => setAt(t, p, v)),
    update: async (p, v) => commit(t => { for (const [k, x] of Object.entries(v)) setAt(t, p + "/" + k, x); }),
    remove: async p => commit(t => setAt(t, p, null)),
    push: async (p, v) => commit(t => setAt(t, p + "/" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), v)),
    watch: (p, cb) => { const w = { p, cb, last: undefined }; watchers.push(w); setTimeout(fire, 0); },
    onAdded: (p, cb) => { added.push({ p, cb, seen: new Set() }); setTimeout(fire, 0); },
    online: cb => cb(true)
  };
}
