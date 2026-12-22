// Interfaccia di Villa Ardenghi, versione con un telefono a testa.
import {ARMI,LU,MO,AB,CH,PUZ,RACC,THL,CATL,TH4,ENIGMA_SEC,FUMOL,esc,R6,SLOT,portrait,mapSVG,HERO} from "./data.js";
import {blank,handle,normalize,answerer,abilityAvailable} from "./engine.js";

const E = i => "e" + i;
const $ = id => document.getElementById(id);
const app = $("app");
let DB = null, me = null, code = null, isHost = false;
let pub = null, priv = null, tab = "gioco", seenFlash = null, showSheet = false, lobbyPick = null, lobbyName = "", busy = false;
let host = null; // stato completo, solo sul telefono host
const PROVA = new URLSearchParams(location.search).has("prova");

// ---------------- avvio ----------------
export async function start(connect) {
  app.innerHTML = `<p class="mu" style="padding-top:30vh;text-align:center">Collegamento…</p>`;
  try { DB = await connect(); } catch (e) { app.innerHTML = `<div class="card"><h2>Impossibile collegarsi</h2><p>Controlla la connessione e il file firebase-config.js.</p><p class="sm mu">${esc(e.message || e)}</p></div>`; return; }
  me = DB.uid;
  const q = new URLSearchParams(location.search).get("r");
  const saved = safeGet("va-room");
  if (q) return enter(q.toUpperCase());
  if (saved) return enter(saved);
  home();
}
function safeGet(k) { if (PROVA) k += "-prova"; try { return localStorage.getItem(k); } catch (e) { return null; } }
function safeSet(k, v) { if (PROVA) k += "-prova"; try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }

function home(msg) {
  pub = null; priv = null; code = null;
  app.innerHTML = `${HERO}<h1>Villa Ardenghi, 1936</h1>
  <p>Il commendatore Ettore Ardenghi è morto durante la sua cena di compleanno. Uno degli ospiti è l'assassino, e siede al vostro tavolo.</p>
  <p class="mu sm">4–10 giocatori adulti · 90–100 minuti · un telefono a testa</p>
  ${PROVA ? `<div class="prova"><p style="margin:0"><b>Modalità prova attiva.</b> Crea una stanza: dentro potrai aggiungere giocatori di prova e cambiare giocatore con un tocco dalla barra dorata in alto.</p></div>` : `<p class="sm mu">Vuoi provare il gioco da solo con un telefono? <a href="?prova" style="color:var(--ac)">Apri la modalità prova</a></p>`}
  ${msg ? `<div class="card sm" style="border-color:var(--no)"><p style="margin:0">${esc(msg)}</p></div>` : ""}
  <button class="b" data-a="create">Crea una stanza</button>
  <div class="card"><label class="f" for="codeIn" style="margin-top:0">Hai un codice stanza?</label>
  <div style="display:flex;gap:8px"><input type="text" id="codeIn" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="ABCD" style="flex:1;text-transform:uppercase;letter-spacing:.2em"><button class="pill" data-a="join">Entra</button></div></div>`;
}

async function createRoom() {
  const L = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  for (let t = 0; t < 20; t++) {
    const c = Array.from({ length: 4 }, () => L[Math.floor(Math.random() * L.length)]).join("");
    const ex = await DB.get(`rooms/${c}/meta`);
    if (ex) continue;
    await DB.set(`rooms/${c}/meta`, { host: me, created: DB.now() });
    await DB.set(`rooms/${c}/pub`, { phase: "lobby", lobby: [], nar: null });
    return enter(c);
  }
  home("Non riesco a creare la stanza, riprova.");
}

async function enter(c) {
  const meta = await DB.get(`rooms/${c}/meta`);
  if (!meta) { safeSet("va-room", null); return home(`La stanza ${c} non esiste.`); }
  code = c; isHost = meta.host === me; safeSet("va-room", c);
  { const u = new URL(location.href); u.searchParams.set("r", c); history.replaceState(null, "", u); }
  if (isHost || PROVA) await startHost(meta.host);
  DB.watch(`rooms/${c}/pub`, v => { pub = v ? normalize({ pub: v }).pub : null; render(); });
  DB.watch(`rooms/${c}/priv/${me}`, v => { priv = v; render(); });
  setInterval(tick, 1000);
}

// ---------------- host: elabora le azioni ----------------
async function startHost(hostUid) {
  host = blank();
  host.host = hostUid || me;
  host.pub = (await DB.get(`rooms/${code}/pub`)) || host.pub;
  host.sec = (await DB.get(`rooms/${code}/sec`)) || {};
  normalize(host);
  const queue = [];
  let running = false;
  const run = async () => {
    if (running) return; running = true;
    while (queue.length) {
      const [key, a] = queue.shift();
      if (!a || a.uid == null) { await DB.remove(`rooms/${code}/act/${key}`); continue; }
      host.dirty = new Set();
      handle(host, a);
      const clean = o => JSON.parse(JSON.stringify(o));
      const ups = { pub: clean(host.pub), sec: clean(host.sec) };
      for (const u of host.dirty) ups[`priv/${u}`] = clean(host.priv[u] || {});
      await DB.update(`rooms/${code}`, flattenPriv(ups));
      host.priv = {};
      await DB.remove(`rooms/${code}/act/${key}`);
    }
    running = false;
  };
  DB.onAdded(`rooms/${code}/act`, (key, a) => { queue.push([key, a]); run(); });
  try { if (navigator.wakeLock) document.addEventListener("click", () => navigator.wakeLock.request("screen").catch(() => {}), { once: true }); } catch (e) {}
}
// le patch private si fondono campo per campo, così non si cancellano i dati già scritti
function flattenPriv(ups) {
  const out = {};
  for (const [k, v] of Object.entries(ups)) {
    if (k.startsWith("priv/")) { for (const [f, x] of Object.entries(v)) out[`${k}/${f}`] = x; }
    else out[k] = v;
  }
  return out;
}

function send(t, extra, asUid) {
  if (!code) return;
  DB.push(`rooms/${code}/act`, Object.assign({ uid: asUid || me, t, at: DB.now() }, extra || {}));
}

// ---------------- dati derivati ----------------
const myIdx = () => (pub && pub.players ? pub.players.findIndex(p => p.uid === me) : -1);
const P = i => pub.players[i];
const pn = i => esc(P(i).name);
const pf = i => `${esc(P(i).name)} <span class="mu">· ${esc(CH[P(i).c].m)}</span>`;
const roundOf = i => Math.floor(Math.min(i, 11) / 4) + 1;

// ---------------- render ----------------
function render() {
  if (!code) return;
  const keep = document.activeElement && document.activeElement.id ? document.activeElement.id : null;
  const vals = {}; document.querySelectorAll("input[id],select[id]").forEach(el => vals[el.id] = el.value);
  if (!pub) { app.innerHTML = `<p class="mu" style="padding-top:30vh;text-align:center">Caricamento della stanza ${esc(code)}…</p>`; return; }
  if (pub.phase === "lobby") app.innerHTML = provaBar() + lobby();
  else if (myIdx() < 0 && !PROVA) app.innerHTML = top() + `<div class="card"><h2>Partita in corso</h2><p>Questa stanza ha già iniziato senza di te.</p><button class="b" data-a="exit">Esci</button></div>`;
  else app.innerHTML = provaBar() + top() + body() + nav();
  for (const [id, v] of Object.entries(vals)) { const el = $(id); if (el && v !== "" && (el.tagName === "INPUT" || [...el.options].some(o => o.value === v))) el.value = v; }
  if (keep && $(keep)) $(keep).focus();
  showFlash();
  tick();
}

function top() {
  const i = pub.pi || 0, st = pub.phase === "end" ? "Partita finita" : pub.phase === "final" || pub.phase === "mission" ? "Accusa finale" : `Round ${roundOf(i)} · Enigma ${Math.min(i + 1, 12)} di 12`;
  return `<div class="top"><div><strong>Villa Ardenghi</strong> <span class="tag">${esc(code)}</span><br>${st} · <span id="clock"></span></div><button data-a="menu">Esci</button></div>`;
}
function nav() {
  const t = [["gioco", "Gioco"], ["scheda", "Scheda"], ["registro", "Registro"], ["mappa", "Mappa"], ["ospiti", "Ospiti"], ["abilita", "Abilità"]];
  return `<nav class="tabs">${t.map(([k, l]) => `<button data-a="tab" data-i="${k}" aria-pressed="${tab === k}">${l}</button>`).join("")}</nav>`;
}
function body() {
  if (tab === "scheda") return sheet();
  if (tab === "registro") return registro();
  if (tab === "mappa") return `<h2>La villa</h2><p class="sm mu">Ogni medaglione indica l'arma che si trova di solito in quella stanza: può essere stata usata altrove.${pub.no < 8 ? " Cucina e camera da letto entrano in gioco solo con 7 o più giocatori." : ""}</p>` + mapSVG(pub.no);
  if (tab === "ospiti") return `<h2>Gli ospiti</h2>` + pub.players.map((p, i) => cardHTML(i)).join("");
  if (tab === "abilita") return abilities();
  return game();
}

// ---------- modalità prova: un solo telefono, tutti i giocatori ----------
function whoActs() {
  if (!pub || !pub.players) return null;
  const ph = pub.phase;
  if (ph === "puzzle" && pub.ans) return pub.ans.who;
  if (ph === "mission") return pub.killer;
  if (ph === "story" || ph === "shown" || ph === "final") return pub.nar;
  return null;
}
function provaBar() {
  if (!PROVA) return "";
  const list = pub.phase === "lobby" ? (pub.lobby || []) : (pub.players || []);
  const w = whoActs(), wu = w != null ? pub.players[w].uid : null;
  const btns = list.map(p => `<button class="pb" data-a="as" data-i="${esc(p.uid)}" aria-pressed="${p.uid === me}">${esc(p.name)}${p.uid === wu ? " ●" : ""}</button>`).join("");
  return `<div class="prova"><p style="margin:0 0 6px"><b>Modalità prova</b> · giochi come <b>${esc((list.find(p => p.uid === me) || { name: "nessuno" }).name)}</b>${wu && wu !== me ? ` · tocca a <button class="pb" data-a="as" data-i="${esc(wu)}">${esc(pub.players[w].name)} ●</button>` : ""}</p><div class="pbs">${btns}</div></div>`;
}

// ---------- lobby ----------
function lobby() {
  const L = pub.lobby || [], mine = L.find(p => p.uid === me), taken = new Map(L.map(p => [p.c, p]));
  if (lobbyPick == null && mine) lobbyPick = mine.c;
  const url = `${location.origin}${location.pathname}?r=${code}${new URLSearchParams(location.search).has("prova") ? "&prova" : ""}`;
  let qr = "";
  try { if (window.qrcode) { const q = window.qrcode(0, "M"); q.addData(url); q.make(); qr = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } } catch (e) {}
  const list = L.map((p, i) => `<div class="card" style="padding:10px 12px;display:flex;align-items:center;gap:8px">
    <span class="num">${i + 1}</span><span style="flex:1;min-width:0"><b>${esc(p.name)}</b><br><span class="sm mu">${esc(CH[p.c].m)}${pub.nar === p.uid ? " · narratore" : ""}${p.uid === me ? " · tu" : ""}</span></span>
    ${(isHost || PROVA) ? `<button class="mini" data-a="mv" data-i="${i}" data-d="-1" aria-label="Su" ${i === 0 ? "disabled" : ""}>↑</button><button class="mini" data-a="mv" data-i="${i}" data-d="1" aria-label="Giù" ${i === L.length - 1 ? "disabled" : ""}>↓</button><button class="pill" style="min-height:44px" data-a="nar" data-i="${esc(p.uid)}" aria-pressed="${pub.nar === p.uid}">Narr.</button>` : ""}</div>`).join("");
  return `<div class="top"><div><strong>Villa Ardenghi</strong><br>Stanza in preparazione</div><button data-a="menu">Esci</button></div>
  <div class="card" style="text-align:center"><p class="mu sm" style="margin:0">Codice stanza</p><p style="font-family:Limelight,Georgia,serif;font-size:48px;letter-spacing:.15em;margin:4px 0;color:var(--ac)">${esc(code)}</p>
  ${qr ? `<div style="width:170px;margin:8px auto;background:#fff;padding:6px;border-radius:8px">${qr}</div>` : ""}<p class="sm mu" style="margin:0;word-break:break-all">${esc(url)}</p></div>
  <h2>${mine ? "Il tuo personaggio" : "Scegli il tuo personaggio"}</h2>
  <label class="f" for="nameIn">Il tuo nome</label><input type="text" id="nameIn" maxlength="20" autocomplete="off" placeholder="Come ti chiami?" value="${esc(mine ? mine.name : lobbyName)}">
  <div class="pick">${CH.map((c, i) => { const t = taken.get(i), dis = t && t.uid !== me; return `<button data-a="pickc" data-i="${i}" aria-pressed="${lobbyPick === i}" ${dis ? "disabled" : ""}><span class="por">${portrait(i)}</span><b>${esc(c.m)}</b><span class="sm mu">${dis ? esc(t.name) : AB[c.ab].n}</span></button>`; }).join("")}</div>
  ${lobbyPick != null ? `<div class="card sm"><p style="margin:0"><b>${esc(CH[lobbyPick].n)}</b>, ${CH[lobbyPick].a} anni. ${esc(CH[lobbyPick].r)}</p><p style="margin:6px 0 0"><b>Abilità · ${AB[CH[lobbyPick].ab].n}:</b> ${AB[CH[lobbyPick].ab].d}</p></div>` : ""}
  <button class="b" data-a="joinc" ${lobbyPick == null ? "disabled" : ""}>${mine ? "Aggiorna" : "Entra nella villa"}</button>
  <h2>Al tavolo (${L.length})</h2><p class="sm mu">${(isHost || PROVA) ? "L'ordine è quello dei turni: sistemalo con le frecce, poi scegli il narratore." : "Chi ha creato la stanza sistema l'ordine e sceglie il narratore."}</p>
  ${list || `<p class="mu">Ancora nessuno.</p>`}
  ${PROVA ? `<button class="b g" data-a="fake" ${L.length >= 10 ? "disabled" : ""}>Aggiungi un giocatore di prova</button>` : ""}
  ${(isHost || PROVA) ? `<button class="b" data-a="start" ${L.length >= 4 && L.length <= 10 ? "" : "disabled"}>Inizia la partita</button>${L.length < 4 ? `<p class="sm mu" style="text-align:center">Servono almeno 4 giocatori.</p>` : ""}
  <p class="sm mu">Tieni questo telefono acceso e con l'app aperta per tutta la partita: è lui a custodire la soluzione.</p>` : ""}`;
}

// ---------- schede ----------
function cardHTML(i) {
  const p = P(i), c = CH[p.c], ab = AB[c.ab];
  const chip = (l, v) => `<div class="chip"><div class="mu" style="font-size:12px">${l}</div><div style="font-weight:700">${v}</div></div>`;
  const exl = { arma: "un'arma", orario: "un orario", luogo: "un luogo", movente: "un movente", chi: "una persona" };
  return `<div class="card pcard"><div class="phead"><div class="pframe">${portrait(p.c)}</div>
  <div style="min-width:0"><p class="mu sm" style="margin:0">${esc(c.m)} · ${c.a} anni${i === pub.nar ? " · narratore" : ""}</p><h3 style="margin:2px 0 4px;font-size:24px">${esc(c.n)}</h3><p class="sm" style="margin:0">Giocatore: <b>${esc(p.name)}</b></p>
  <p style="margin:8px 0 0;font-style:italic;color:#d8cfbd;font-size:15px">«${esc(c.q)}»</p></div></div>
  <div style="padding:12px 14px 14px"><div class="chips">${chip("Mano", c.mano === "sinistra" ? "Sinistra" : "Destra")}${chip("Scarpe", c.sc)}${chip("Fumo", { sigaro: "Sigaro", sigarette: "Sigarette", no: "Non fuma" }[c.fumo])}</div>
  <p class="sm" style="margin:10px 0 2px"><b>Competenza:</b> esclude ${exl[c.ex[0]]} e ${exl[c.ex[1]]}</p>
  <p class="sm" style="margin:0 0 6px"><b>Abilità · ${ab.n}${pub.used && pub.used[i] ? " (usata)" : ""}:</b> ${ab.d}</p>
  <p class="sm mu" style="margin:0">${esc(c.r)}</p><p class="sm" style="margin:8px 0 0;color:#c9a35a">Moventi possibili: ${c.mot.map(m => MO[m].l).join(" · ")}</p></div></div>`;
}
function sheet() {
  const i = myIdx();
  if (!priv) return `<p class="mu">Caricamento della tua scheda…</p>`;
  const head = cardHTML(i);
  if (!showSheet) return head + `<div class="card" style="text-align:center"><p>Le tue informazioni segrete sono nascoste.</p><button class="b" data-a="sheetShow">Mostra (copri lo schermo)</button></div>`;
  const comp = priv.comp || { pre: "", facts: [] };
  const compHTML = `<p class="sm mu" style="margin:0 0 6px">${esc(comp.pre)}</p><ul style="margin:0;padding-left:20px">${(comp.facts || []).map(f => `<li>${esc(f)}</li>`).join("")}</ul>`;
  const nar = i === pub.nar ? `<div class="card sm"><p style="margin:0"><b>Sei anche il narratore.</b> Leggi ad alta voce i capitoli e le frasi di raccordo, tieni d'occhio il timer, lancia gli enigmi, attiva le Revisioni quando il tavolo lo decide e alla fine inserisci l'accusa.</p></div>` : "";
  let out = head;
  if (priv.role === "k") {
    const s = priv.sol || {}, c = CH[P(i).c];
    out += `<h2>Sei l'assassino</h2><p>Sei stat${c.f ? "a" : "o"} tu. Nessuno deve scoprirlo.</p>${nar}
    <div class="card"><h3>Come è andata</h3><p style="margin:0">Arma: <b>${esc(s.arma)}</b> <span class="mu sm">(presa ${esc(s.presa)})</span><br>Orario: <b>${esc(s.orario)}</b><br>Luogo: <b>${esc(s.luogo)}</b><br>Movente: <b>${esc(s.movente)}</b></p></div>
    <div class="card"><h3>La tua Competenza vera</h3>${compHTML}<p class="sm" style="margin:8px 0 0">Al tavolo puoi dichiarare esclusioni diverse. Mentire con criterio: escludi opzioni che nessuno può smentire, e non esagerare. Attento al medico: la sua Diagnosi mostra a tutti la tua Competenza vera.</p></div>
    <div class="card"><h3>La tua ultima carta</h3><p style="margin:0">Alcuni ospiti conoscono per certo un dettaglio del delitto. Non sai quanti sono né chi sono. Se il foglio d'accusa sarà tutto giusto, dovrai indicare chi possiede un indizio certo e su quale voce: se li azzecchi tutti, vinci lo stesso.</p></div>
    <div class="card sm"><h3>Come mentire sugli indizi</h3><p style="margin:0">Quando rispondi a un enigma puoi sbagliare apposta e mostrare il ✓, oppure rispondere giusto e scegliere un ✗.</p></div>`;
  } else {
    out += `<h2>Sei un investigatore</h2>${nar}<div class="card"><h3>Competenza</h3>${compHTML}</div>
    ${priv.cert ? `<div class="card" style="border-color:var(--ac)"><h3>Indizio certo</h3><p style="margin:0 0 6px">${esc(priv.cert)}</p><p class="sm mu" style="margin:0">Lo sai e basta, senza poterlo spiegare. Proteggilo: se l'assassino capisce che lo sai, e su cosa, può vincere anche se viene scoperto.</p></div>` : `<div class="card sm"><h3>Indizio certo</h3><p style="margin:0">Non hai indizi certi. Puoi sempre fingere di averne uno, per confondere l'assassino.</p></div>`}`;
  }
  return out + `<div class="card sm"><p style="margin:0">Gettone Obiezione: <b>${pub.obj[i] ? "disponibile" : "usato"}</b> · Abilità: <b>${pub.used[i] ? "usata" : "disponibile"}</b></p></div><button class="b g" data-a="sheetHide">Nascondi</button>`;
}

// ---------- gioco ----------
function game() {
  const i = myIdx(), isNar = i === pub.nar, ph = pub.phase;
  if (ph === "story") {
    const ch = pub.story[pub.ch];
    if (!isNar) return `<p class="mu sm" style="margin:0">Legge il narratore: <b>${pn(pub.nar)}</b></p><h2>${esc(ch.t)}</h2><div class="card"><p style="margin:0">Ascoltate il narratore. Dopo la lettura il capitolo resta nel Registro.</p></div>`;
    const para = t => `<p class="story">${esc(t)}</p>`;
    return `<p class="mu sm" style="margin:0">Leggi ad alta voce</p><h2>${esc(ch.t)}</h2>${ch.p.map(para).join("")}${(ch.v || []).map(para).join("")}${(ch.e || []).map(para).join("")}
    <button class="b" data-a="storyNext">${pub.ch === 0 ? "Continua: la cena" : "Inizia il round " + roundOf(pub.pi)}</button>`;
  }
  if (ph === "puzzle") {
    const c = pub.cur, z = PUZ[c], a = pub.ans || {}, who = a.who, mine = who === i;
    let act = "";
    if (mine && a.stage === "answer") act = `<div class="card" style="border-color:var(--ac)"><label class="f" for="ans" style="margin-top:0">Tocca a te rispondere${a.sub === "b" ? " (Doppia mira)" : ""}</label><input type="text" id="ans" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(z.h)}"><p class="sm mu">L'app non ti dirà se è giusta.</p><button class="b" data-a="answer">Conferma</button></div>`;
    else if (mine && a.stage === "pick" && priv && priv.opts) act = `<div class="card" style="border-color:var(--ac)"><h3>Tre indizi, solo per te</h3><p class="sm mu">Scegli quello da mostrare a tutti.</p>${priv.opts.map((o, j) => `<button class="optb" data-a="pick" data-i="${j}"><span style="flex:1">${esc(o.t)}</span><span style="flex:none;font-size:15px;color:${o.m ? "var(--ok)" : "var(--no)"}">${o.m ? "✓" : "✗"}</span></button>`).join("")}</div>`;
    else act = `<div class="card"><p style="margin:0">${a.stage === "pick" ? `${pf(who)} sta scegliendo l'indizio…` : `Ragionate tutti insieme. Risponde <b>${pf(who)}</b>.`}</p></div>`;
    return `${pub.replay ? `<div class="card sm"><p style="margin:0"><b>Rammendo:</b> l'enigma ${c + 1} si rigioca.</p></div>` : `<div class="card sm" style="border-color:var(--ac)"><p style="margin:0"><span class="mu">${isNar ? "Leggi" : "Il narratore legge"}:</span> «${esc(RACC[c])}»</p></div>`}
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><p class="mu sm" style="margin:0">Enigma ${z.lv} · in palio un indizio ${CATL[pub.sched[c]]}</p><p id="tmr" class="sm" style="margin:0;font-weight:700"></p></div>
    <h2 style="margin-top:6px">${esc(z.t)}</h2><p style="font-size:20px;line-height:1.5">${esc(z.q)}</p>
    ${pub.hint[E(c)] ? `<div class="card sm" style="border-color:#4a6a42"><p style="margin:0"><b>Germoglio:</b> ${esc(z.hint)}</p></div>` : ""}
    ${pub.dm[E(c)] != null && !pub.replay ? `<div class="card sm"><p style="margin:0"><b>Doppia mira:</b> risponderà anche ${pn(pub.dm[E(c)])}.</p></div>` : ""}${act}`;
  }
  if (ph === "shown") {
    const c = pub.cur, r = pub.res[E(c)] || {}, subs = [["a", r.a], ["b", r.b]].filter(([k, x]) => x);
    const objBtns = pub.obj[i] ? subs.filter(([k, x]) => !x.obj && x.p !== i).map(([k, x]) => `<button class="b red" data-a="obj" data-i="${k}">Obiezione${subs.length > 1 ? " a " + pn(x.p) : "!"}</button>`).join("") : "";
    return `<p class="mu sm" style="margin:0">Enigma ${c + 1} · ${esc(PUZ[c].t)}${pub.replay ? " · rigiocato" : ""}</p><h2>${subs.length > 1 ? "Due indizi" : "L'indizio di " + pn(r.a.p)}</h2>
    ${subs.map(([k, x]) => `${subs.length > 1 ? `<p class="sm mu" style="margin:14px 0 0">Da ${pn(x.p)}:</p>` : ""}<p class="quote">${esc(x.t)}</p>${x.obj ? `<div class="card sm"><p style="margin:0">Obiezione di <b>${pn(x.obj.by)}</b>: l'indizio è <b style="color:${x.obj.ok ? "var(--no)" : "var(--ok)"}">${x.obj.ok ? "FALSO" : "VERO"}</b>.</p></div>` : ""}`).join("")}
    ${objBtns}${isNar ? `<button class="b ${objBtns ? "g" : ""}" data-a="next">${pub.replay ? "Torna alla partita" : c === 11 ? "Concludi l'indagine" : (c + 1) % 4 === 0 ? "Continua la storia" : "Prossimo enigma"}</button>` : `<p class="sm mu">Il narratore passerà al prossimo enigma.</p>`}`;
  }
  if (ph === "final") {
    if (!isNar) return `<h2>Il foglio d'accusa</h2><div class="card"><p style="margin:0">Discutete al tavolo. Quando avete deciso, il narratore <b>${pn(pub.nar)}</b> inserisce l'accusa: c'è un solo tentativo.</p></div>`;
    const sel = (id, l, opts) => `<label class="f" for="acc-${id}">${l}</label><select id="acc-${id}"><option value="">Scegli…</option>${opts.map((o, j) => `<option value="${j}">${esc(o)}</option>`).join("")}</select>`;
    return `<h2>Il foglio d'accusa</h2><p>Inserisci l'accusa decisa dal tavolo. C'è <b>un solo tentativo</b>: basta una voce sbagliata e l'assassino vince.</p>
    ${sel("chi", "Chi", pub.players.map(q => `${q.name} · ${CH[q.c].m}`))}${sel("arma", "Arma", ARMI.slice(0, pub.no).map(x => x.l))}${sel("orario", "Orario", R6(pub.no).map(SLOT))}${sel("luogo", "Luogo", LU.slice(0, pub.no).map(x => x.l))}${sel("movente", "Movente", MO.map(x => x.l))}
    <p id="accErr" class="sm" style="color:var(--no)"></p><button class="b red" data-a="accuse">Consegna l'accusa</button>`;
  }
  if (ph === "mission") {
    const k = pub.killer;
    if (i !== k) return `<h2>Tutto giusto!</h2><p>L'assassino era <b>${pf(k)}</b>.</p><div class="card"><p style="margin:0">Ma ha ancora un'ultima carta: deve indicare chi, tra voi, possedeva un indizio certo, e su quale voce. Non rivelate nulla finché non ha scelto.</p></div>`;
    return `<h2>Ti hanno scoperto</h2><p>Hai un'ultima carta. Per ogni ospite indica se secondo te conosceva un indizio certo, e su cosa. Devi indovinare tutto, senza segnare nessuno in più.</p>
    ${pub.players.map((q, j) => j === k ? "" : `<label class="f" for="mis-${j}">${esc(q.name)} · ${esc(CH[q.c].m)}</label><select id="mis-${j}"><option value="">Nessun indizio certo</option>${TH4.map(t => `<option value="${t}">Sapeva ${THL[t]}</option>`).join("")}</select>`).join("")}
    <button class="b red" data-a="mission">Conferma</button>`;
  }
  if (ph === "end") {
    const e = pub.end, kw = e.win === "k", s = e.sol;
    return `<div style="text-align:center;padding-top:10px"><p class="mu">${kw ? "L'assassino" : "Gli investigatori"}</p><h1>${kw ? "La fa franca" : "Hanno vinto"}</h1></div>
    <div class="card"><p style="margin:0">${esc(e.msg)}</p></div>
    <div class="card"><h3>La verità</h3><p style="margin:0">Assassino: <b>${pf(e.k)}</b><br>Arma: <b>${esc(s.arma)}</b>, presa ${esc(s.presa)}<br>Orario: <b>${esc(s.orario)}</b><br>Luogo: <b>${esc(s.luogo)}</b><br>Movente: <b>${esc(s.movente)}</b></p></div>
    <div class="card sm"><h3>Gli indizi certi</h3>${e.certs.map(x => `<p style="margin:4px 0"><b>${pn(x.p)}</b> sapeva ${esc(x.th)}</p>`).join("")}</div>
    <div class="card sm"><h3>I dettagli veri della storia</h3>${e.veri.map(t => `<p style="margin:4px 0">${esc(t)}</p>`).join("")}</div>
    <button class="b g" data-a="exit">Esci dalla stanza</button>`;
  }
  return "";
}

// ---------- registro ----------
function registro() {
  const i = myIdx(), isNar = i === pub.nar, rs = Object.entries(pub.res || {}).map(([k, r]) => [+k.slice(1), r]).sort((a, b) => a[0] - b[0]);
  const ent = (n, k, x, r) => `<div class="card"><p class="sm mu" style="margin:0">Enigma ${n + 1} · ${esc(PUZ[n].t)} · da ${pn(x.p)}${r.ram && k === "a" ? " · rigiocato" : ""}</p><p style="margin:6px 0">${esc(x.t)}</p>
    ${x.obj ? `<span class="tag ${x.obj.ok ? "no" : "ok"}">Obiezione di ${pn(x.obj.by)}: ${x.obj.ok ? "falso" : "vero"}</span>` : ""}${x.an != null ? `<span class="tag ${x.an ? "ok" : "no"}">Analisi: ${x.an ? "vero" : "falso"}</span>` : ""}${r.rv ? `<span class="tag ${x.ok ? "ok" : "no"}">Revisione: risposta ${x.ok ? "giusta" : "sbagliata"}</span>` : ""}</div>`;
  const chapters = (pub.story || []).filter((c, ci) => ci <= pub.chRead);
  return `<h2>Registro</h2>
  ${isNar && pub.rev > 0 && rs.length ? `<div class="card sm" style="border-color:var(--ac)"><p style="margin:0 0 8px"><b>Revisioni rimaste: ${pub.rev}.</b> Quando il tavolo lo decide, scegli un enigma: l'app dirà a tutti se la risposta era giusta.</p>${rs.filter(([n, r]) => !r.rv).map(([n, r]) => `<button class="b g" style="min-height:44px;margin:6px 0" data-a="review" data-i="${n}">${n + 1}. ${esc(PUZ[n].t)}</button>`).join("")}</div>` : `<p class="sm mu">Revisioni rimaste: ${pub.rev ?? 0}${pub.rev ? ", le attiva il narratore" : ""}.</p>`}
  ${rs.length ? rs.map(([n, r]) => ent(n, "a", r.a, r) + (r.b ? ent(n, "b", r.b, r) : "")).join("") : `<p class="mu">Ancora nessun indizio.</p>`}
  ${pub.ev.length ? `<h3 style="margin-top:20px">Abilità e revisioni</h3>${pub.ev.map(t => `<div class="card sm"><p style="margin:0">${t}</p></div>`).join("")}` : ""}
  ${chapters.length ? `<h3 style="margin-top:20px">La storia letta finora</h3>${chapters.map(c => `<details class="card"><summary><b>${esc(c.t)}</b></summary>${[...c.p, ...(c.v || []), ...(c.e || [])].map(t => `<p class="sm">${esc(t)}</p>`).join("")}</details>`).join("")}` : ""}`;
}

// ---------- abilità ----------
function abilities() {
  const i = myIdx();
  const mineCode = CH[P(i).c].ab, avail = abilityAvailable(pub, i);
  let form = "";
  if (avail) {
    const sel = (id, opts, ph) => `<select id="${id}"><option value="">${ph}</option>${opts}</select>`;
    const pl = (pred) => pub.players.map((q, j) => pred(j) ? `<option value="${j}">${esc(q.name)} · ${esc(CH[q.c].m)}</option>` : "").join("");
    if (mineCode === "diag") form = sel("abT", pl(j => j !== i), "Scegli il giocatore…");
    if (mineCode === "linea") form = sel("abT", pl(j => !pub.obj[j]), "A chi restituisci il gettone?");
    if (mineCode === "tempo") form = sel("abT", pl(j => j !== answerer(pub, pub.pi)), "Risponde sempre il giocatore di turno");
    if (mineCode === "an") form = sel("abT", Object.entries(pub.res).flatMap(([k, r]) => [["a", r.a], ["b", r.b]].filter(([s, x]) => x && x.an == null).map(([s, x]) => `<option value="${k.slice(1)}:${s}">${+k.slice(1) + 1}. ${esc(x.t.slice(0, 60))}…</option>`)).join(""), "Quale indizio analizzi?");
    if (mineCode === "foto") { let n = 0; form = sel("abT", pub.story.flatMap((c, ci) => ci >= 1 && ci <= pub.chRead ? c.v.map(t => `<option value="${n++}">${esc(t.slice(0, 70))}…</option>`) : []).join(""), "Quale frase della storia?"); }
    if (mineCode === "ram") form = sel("abT", Object.keys(pub.res).map(k => `<option value="${k.slice(1)}">${+k.slice(1) + 1}. ${esc(PUZ[+k.slice(1)].t)}</option>`).join(""), "Quale enigma si rigioca?") + sel("abW", pl(() => true), "Chi risponde?");
  }
  return `<h2>Abilità</h2><p class="sm mu">Ognuna si usa una sola volta in tutta la partita, e il risultato compare a tutti. Quelle «durante un enigma» si attivano prima che il giocatore di turno risponda.</p>
  <div class="card" style="border-color:var(--ac)"><p style="margin:0 0 4px"><b>La tua: ${AB[mineCode].n}</b>${AB[mineCode].ctx ? ' <span class="tag">durante un enigma</span>' : ""}</p><p class="sm mu" style="margin:0 0 8px">${AB[mineCode].d}</p>
  ${pub.used[i] ? `<p class="sm" style="margin:0">Già usata.</p>` : avail ? `${form}<p id="abErr" class="sm" style="color:var(--no);margin:6px 0 0"></p><button class="b" data-a="useAb">Usa ora</button>` : `<p class="sm mu" style="margin:0">Non disponibile in questo momento.</p>`}</div>
  ${pub.players.map((q, j) => j === i ? "" : `<div class="card sm"><p style="margin:0"><b>${AB[CH[q.c].ab].n}</b> · ${esc(q.name)}, ${esc(CH[q.c].m.toLowerCase())}${pub.used[j] ? " · usata" : ""}</p><p class="mu" style="margin:4px 0 0">${AB[CH[q.c].ab].d}</p></div>`).join("")}`;
}

// ---------- pop-up per gli eventi pubblici ----------
function showFlash() {
  if (!pub || !pub.flash) return;
  if (seenFlash == null) { seenFlash = pub.flash.n; return; }
  if (pub.flash.n > seenFlash) {
    seenFlash = pub.flash.n;
    const d = document.createElement("div"); d.className = "flash";
    d.innerHTML = `<div class="card"><h3>${esc(pub.flash.title)}</h3><p>${esc(pub.flash.text)}</p><button class="b" data-a="flashOk">Ok</button></div>`;
    document.body.appendChild(d);
  }
}

function tick() {
  const c = $("clock"); if (c && pub && pub.t0) c.textContent = `minuto ${Math.max(0, Math.floor((DB.now() - pub.t0) / 60000))}`;
  const t = $("tmr");
  if (t && pub && pub.pt0) { const left = Math.max(0, ENIGMA_SEC + ((pub.xt || {})[E(pub.pi)] || 0) - Math.floor((DB.now() - pub.pt0) / 1000)); t.textContent = left ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Tempo scaduto"; t.style.color = left <= 60 ? "var(--no)" : "var(--ac)"; }
}

// ---------------- azioni ----------------
const A = {
  create: () => createRoom(),
  as: b => { try { sessionStorage.setItem("va-uid", b.dataset.i); } catch (e) {} showSheet = false; location.reload(); },
  fake: () => {
    const L = pub.lobby || [], used = new Set(L.map(p => p.c)), free = CH.map((c, i) => i).filter(i => !used.has(i));
    if (!free.length) return;
    const c = free[Math.floor(Math.random() * free.length)], names = ["Anna", "Luca", "Sara", "Marco", "Giulia", "Pietro", "Elena", "Davide", "Chiara", "Franco"];
    const nm = names.find(n => !L.some(p => p.name === n)) || "Ospite";
    send("join", { c, name: nm }, "prova" + Math.random().toString(36).slice(2, 8));
  },
  join: () => { const v = ($("codeIn").value || "").trim().toUpperCase(); if (v.length === 4) enter(v); },
  menu: () => { if (confirmExit()) { safeSet("va-room", null); location.href = homeURL(); } },
  exit: () => { safeSet("va-room", null); location.href = homeURL(); },
  tab: b => { tab = b.dataset.i; render(); window.scrollTo(0, 0); },
  pickc: b => { lobbyName = ($("nameIn") || {}).value || lobbyName; lobbyPick = +b.dataset.i; render(); },
  joinc: () => { const nm = ($("nameIn") || {}).value || ""; lobbyName = nm; send("join", { c: lobbyPick, name: nm }); },
  mv: b => send("move", { i: +b.dataset.i, d: +b.dataset.d }, PROVA ? host.host : null),
  nar: b => send("setNar", { nar: b.dataset.i }, PROVA ? host.host : null),
  start: () => send("start", {}, PROVA ? host.host : null),
  sheetShow: () => { showSheet = true; render(); },
  sheetHide: () => { showSheet = false; render(); },
  storyNext: () => send("storyNext"),
  answer: () => { const v = ($("ans") || {}).value || ""; if (!v.trim()) return; send("answer", { v }); },
  pick: b => send("pick", { j: +b.dataset.i }),
  obj: b => send("objection", { sub: b.dataset.i }),
  next: () => send("next"),
  review: b => send("review", { i: +b.dataset.i }),
  useAb: () => {
    const code = CH[P(myIdx()).c].ab, t = $("abT"), w = $("abW"), err = $("abErr");
    const needT = ["diag", "linea", "an", "foto", "ram"].includes(code);
    if (needT && (!t || t.value === "")) { if (err) err.textContent = "Scegli prima un'opzione."; return; }
    if (code === "ram" && (!w || w.value === "")) { if (err) err.textContent = "Scegli chi risponde."; return; }
    send("ability", { target: t ? t.value : null, who: w ? w.value : null });
    tab = "gioco"; render();
  },
  accuse: b => {
    const v = k => ($("acc-" + k) || {}).value;
    if (["chi", "arma", "orario", "luogo", "movente"].some(k => !v(k))) { $("accErr").textContent = "Compila tutte le voci."; return; }
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Sicuri? Tocca ancora per consegnare"; return; }
    send("accuse", { chi: v("chi"), arma: v("arma"), orario: v("orario"), luogo: v("luogo"), movente: v("movente") });
  },
  mission: b => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Sicuro? Tocca ancora"; return; }
    const m = {}; pub.players.forEach((q, j) => { const s = $("mis-" + j); if (s && s.value) m[j] = s.value; });
    send("mission", { m });
  },
  flashOk: b => { const f = b.closest(".flash"); if (f) f.remove(); }
};
function homeURL() { return location.pathname + (new URLSearchParams(location.search).has("prova") ? "?prova" : ""); }
function confirmExit() { return !pub || pub.phase === "lobby" || pub.phase === "end" || window.confirm("Uscire dalla partita? Potrai rientrare con il codice."); }

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  const f = A[b.dataset.a]; if (f) { e.preventDefault(); f(b); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "ans") { e.preventDefault(); A.answer(); }
  if (e.key === "Enter" && e.target.id === "codeIn") { e.preventDefault(); A.join(); }
});
