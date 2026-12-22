// Motore di gioco: gira solo sul telefono di chi ha creato la stanza (l'host).
// Conosce la soluzione, riceve le azioni dei giocatori e aggiorna lo stato pubblico e quello privato di ognuno.
import {ARMI,LU,MO,MANO,FUMO,AB,CH,PUZ,SCUSE,DOPO,BUIE,TH4,THL,rnd,pick,shuffle,hm,SLOT,SA,SB,cap,norm,R6} from "./data.js";

const E = i => "e" + i;

export function blank() {
  return { pub: { phase: "lobby", lobby: [], nar: null }, sec: {}, priv: {}, dirty: new Set() };
}

// ---------- utilità che dipendono dalla partita ----------
function killerChar(st) { return CH[st.pub.players[st.sec.sol.k].c]; }
function truth(st, cat) {
  const K = killerChar(st), s = st.sec.sol;
  if (cat === "scarpe") return K.sc;
  if (cat === "mano") return K.mano;
  if (cat === "fumo") return K.fumo;
  if (cat === "chi") return s.k;
  return s[cat];
}
function dom(st, cat) {
  if (cat === "mano") return ["sinistra", "destra"];
  if (cat === "fumo") return ["sigaro", "sigarette", "no"];
  if (cat === "scarpe") return [37, 38, 42, 43, 44];
  if (cat === "chi") return st.pub.players.map((p, i) => i);
  if (cat === "movente") return R6(6);
  return R6(st.pub.no);
}
function clue(cat, v, vr) {
  const i = vr % 2;
  if (cat === "arma") return ARMI[v].c[i];
  if (cat === "luogo") return LU[v].c[i];
  if (cat === "movente") return MO[v].c[i];
  if (cat === "orario") {
    const t = hm(1320 + 15 * v + (i ? 11 : 6));
    return i ? `Una cameriera ha sentito un tonfo e un grido verso le ${t}.` : `L'orologio da taschino di Ettore, caduto a terra, si è fermato alle ${t}.`;
  }
  if (cat === "scarpe") return i ? `Sul tappeto c'è l'impronta di una suola numero ${v}, ancora umida.` : `Nel fango sotto la finestra c'è l'impronta di una scarpa numero ${v}.`;
  if (cat === "mano") return MANO[v][i];
  return FUMO[v][i];
}
function fact(st, cat, v, neg) {
  if (cat === "arma") return neg ? `${cap(ARMI[v].art)} non è l'arma del delitto.` : `L'arma del delitto è ${ARMI[v].art}.`;
  if (cat === "orario") return neg ? `Ettore non è morto tra le ${SA(v)} e le ${SB(v)}.` : `Ettore è morto tra le ${SA(v)} e le ${SB(v)}.`;
  if (cat === "luogo") return neg ? `Il delitto non è avvenuto ${LU[v].in}.` : `Il delitto è avvenuto ${LU[v].in}.`;
  if (cat === "movente") return neg ? `Ettore non è stato ucciso per ${MO[v].per}.` : `Ettore è stato ucciso per ${MO[v].per}.`;
  return `${CH[st.pub.players[v].c].n} non è l'assassino.`;
}
function falseClues(st, cat, k) {
  const out = [];
  for (const c of [cat, "scarpe", "fumo", "arma"]) {
    for (const v of shuffle(dom(st, c).filter(x => x !== truth(st, c)))) {
      if (out.length >= k) return out;
      if (!out.some(o => o.c === c && o.v === v)) out.push({ c, v });
    }
  }
  return out;
}
function buildOpts(st, i, good, extra) {
  const cat = st.pub.sched[i], vr = st.pub.sched.slice(0, i).filter(c => c === cat).length + (extra || 0);
  const fs = falseClues(st, cat, good ? 2 : 3).map(o => ({ t: clue(o.c, o.v, vr), tr: false, m: 0 }));
  if (good) return shuffle([{ t: clue(cat, truth(st, cat), vr), tr: true, m: 1 }, ...fs]);
  fs[0].m = 1;
  return shuffle(fs);
}
function makeComp(st, pi) {
  const c = CH[st.pub.players[pi].c], k = st.sec.sol.k;
  const facts = c.ex.map(cat => {
    const cand = cat === "chi" ? dom(st, "chi").filter(v => v !== k && v !== pi) : dom(st, cat).filter(v => v !== truth(st, cat));
    const v = pick(cand);
    return fact(st, cat, v, true);
  });
  return { pre: c.pre, facts };
}
function buildStory(st) {
  const P = st.pub, s = st.sec.sol, k = s.k, all = shuffle(P.players.map((p, i) => i));
  const C = i => CH[P.players[i].c];
  const N = i => C(i).n, o = i => (C(i).f ? "a" : "o"), lo = i => (C(i).f ? "la" : "lo"), lui = i => (C(i).f ? "Lei" : "Lui");
  const fill = (t, i, m) => t.replace(/\{X\}/g, N(i)).replace(/\{o\}/g, o(i)).replace(/\{lo\}/g, lo(i)).replace(/\{Lui\}/g, lui(i)).replace(/\{(\w+)\}/g, (x, key) => (m && m[key] != null ? m[key] : x));
  const cena = all.map(i => {
    const mots = C(i).mot, m = i === k ? s.movente : (mots.find(x => x !== s.movente) ?? mots[0]);
    return { tr: i === k, t: fill(MO[m].s[rnd(2)], i) };
  });
  const home = ARMI[s.arma].h, others = R6(P.no).filter(r => r !== home), dt = shuffle(DOPO);
  const dopo = shuffle(all).map((i, j) => { const r = i === k ? home : pick(others); return { tr: i === k, t: fill(dt[j % dt.length], i, { da: LU[r].da, della: LU[r].della }) }; });
  const os = R6(P.no).filter(v => v !== s.orario), ls = R6(P.no).filter(v => v !== s.luogo), bt = shuffle(BUIE), sc = shuffle(SCUSE);
  const buie = shuffle(all).map((i, j) => {
    const v = i === k ? s.orario : pick(os), r = i === k ? s.luogo : pick(ls);
    return { tr: i === k, t: fill(bt[j % bt.length], i, { a: SA(v), b: SB(v), d: LU[r].d, s: fill(sc[j % sc.length], i) }) };
  });
  const pi_ = pick(all);
  const ch = [
    { t: "Prologo", p: ["Sabato 14 novembre 1936. Una pioggia fitta batte sul lago di Como da tutto il pomeriggio, quando le automobili degli invitati risalgono il viale di cipressi di Villa Ardenghi.", "Il commendatore Ettore Ardenghi compie sessantaquattro anni. Padrone del più grande setificio della zona, ha voluto attorno a sé le persone che contano nella sua vita: chi gli deve denaro, chi lavora per lui, chi lo odia in silenzio. Nessuno ha osato rifiutare l'invito.", `Teresa, la governante, accoglie gli ospiti nell'atrio, sotto lo scalone di marmo. Ettore li riceve a uno a uno nel suo studio, a porta chiusa. Qualcuno ne esce sorridendo; ${N(pi_)} ne esce pallid${o(pi_)}, senza una parola.`, "A mezzanotte e mezza un grido attraversa la villa. Teresa ha trovato il commendatore ai piedi dello scalone, con gli occhi spalancati. Non è morto lì: qualcuno ve lo ha trascinato dopo.", "Poco dopo arriva la notizia peggiore. Una frana ha chiuso l'unica strada, e il telefono gracchia appena. I carabinieri arriveranno all'alba; fino ad allora nessuno lascerà la villa, e nessuno si fida più degli altri.", "Ripercorriamo la serata dall'inizio. Ascoltate con attenzione: non tutto ciò che sentirete conta, ma qualcosa sì."], v: [], e: [] },
    { t: "Capitolo primo · La cena", p: ["Alle 20:30 si va a tavola. Due candelabri d'argento illuminano la sala da pranzo, mentre la pioggia scorre sulle vetrate che danno sul lago. Ettore siede a capotavola e brinda più volte, sempre con lo stesso bicchiere di porto."], v: cena, e: ["Al dolce Ettore è di ottimo umore, o finge di esserlo. Osserva gli ospiti a uno a uno, come se stesse facendo i conti.", "Alle 21:45 si alza: «Ho una faccenda da chiudere». Esce dalla sala, e nessuno lo vedrà più vivo."] },
    { t: "Capitolo secondo · Dopo cena", p: ["Gli ospiti si disperdono per la villa. Chi resta in salone ad ascoltare il grammofono, chi sfida gli altri a biliardo, chi esce sul portico a fumare. Teresa sparecchia e conta le posate d'argento, come ogni sera."], v: dopo, e: ["Verso le dieci e mezza la luce elettrica salta per qualche istante. Quando torna, il grammofono suona ancora, ma nessuno ricorda chi l'abbia caricato l'ultima volta."] },
    { t: "Capitolo terzo · Le ore buie", p: ["Il temporale si fa più violento e la villa si riempie di ombre. Ricostruiamo le ore buie, dalle dieci a mezzanotte: nessuno ha un alibi completo."], v: buie, e: ["A mezzanotte e mezza Teresa sale a portare la camomilla al commendatore. Il resto lo conoscete già."] }
  ];
  return {
    pub: ch.map(c => ({ t: c.t, p: c.p, v: c.v.map(x => x.t), e: c.e })),
    tr: ch.map(c => c.v.map(x => x.tr))
  };
}
export function answerer(pub, i) { const ov = pub.ov && pub.ov[E(i)]; return ov != null ? ov : i % pub.players.length; }
function idxOf(st, uid) { return (st.pub.players || []).findIndex(p => p.uid === uid); }
function flash(st, title, text) { const n = ((st.pub.flash && st.pub.flash.n) || 0) + 1; st.pub.flash = { n, title, text }; }
function event(st, text) { (st.pub.ev = st.pub.ev || []).push(text); }
function name(st, i) { return st.pub.players[i].name; }
function setPriv(st, i, patch) { const uid = st.pub.players[i].uid; st.priv[uid] = Object.assign(st.priv[uid] || {}, patch); st.dirty.add(uid); }

// ---------- creazione della partita ----------
export function createGame(st) {
  const P = st.pub, lobby = P.lobby;
  const n = lobby.length, players = lobby.map(p => ({ uid: p.uid, name: p.name, c: p.c }));
  const narUid = P.nar && lobby.some(p => p.uid === P.nar) ? P.nar : lobby[0].uid;
  const no = n >= 7 ? 8 : 6, k = rnd(n), K = CH[players[k].c];
  const sol = { k, arma: rnd(no), orario: rnd(no), luogo: rnd(no), movente: pick(K.mot) };
  const sched = [["arma", "orario", "scarpe", "luogo"], ["movente", "fumo", "arma", "orario"], ["mano", "luogo", "movente", "scarpe"]].map(shuffle).flat();
  const nc = n <= 6 ? 2 : 3;
  st.pub = { phase: "story", players, nar: players.findIndex(p => p.uid === narUid), no, sched, pi: 0, cur: 0, ch: 0, chRead: -1, res: {}, obj: players.map(() => 1), used: players.map(() => 0), rev: nc, ev: [], cleared: [], cod: [], xt: {}, ov: {}, hint: {}, dm: {}, t0: Date.now(), flash: { n: 0 } };
  st.sec = { sol, res: {} };
  st.sec.comp = players.map((p, i) => makeComp(st, i));
  const th = shuffle(TH4).slice(0, nc), holders = shuffle(players.map((p, i) => i).filter(i => i !== k)).slice(0, nc);
  st.sec.certs = th.map((t, j) => ({ p: holders[j], th: t, txt: fact(st, t, truth(st, t), false) }));
  const story = buildStory(st);
  st.pub.story = story.pub;
  st.sec.storyTr = story.tr;
  players.forEach((p, i) => {
    const ct = st.sec.certs.find(x => x.p === i);
    const priv = { idx: i, role: i === k ? "k" : "i", comp: st.sec.comp[i], cert: ct ? ct.txt : null, opts: null };
    if (i === k) priv.sol = { arma: ARMI[sol.arma].l, presa: LU[ARMI[sol.arma].h].in, orario: SLOT(sol.orario), luogo: LU[sol.luogo].l, movente: MO[sol.movente].l };
    st.priv[p.uid] = priv;
    st.dirty.add(p.uid);
  });
}

function startPuzzle(st, i) {
  const P = st.pub;
  P.phase = "puzzle"; P.pi = i; P.cur = i; P.replay = null; P.pt0 = Date.now();
  P.ans = { who: answerer(P, i), sub: "a", stage: "answer" };
}
function finishShown(st) { st.pub.phase = "shown"; st.pub.ans = null; }

// ---------- gestione delle azioni ----------
export function handle(st, a) {
  const P = st.pub, me = idxOf(st, a.uid);
  try {
    if (P.phase === "lobby") return lobbyAction(st, a);
    if (me < 0) return;
    const isNar = me === P.nar;
    switch (a.t) {
      case "storyNext": {
        if (!isNar || P.phase !== "story") return;
        P.chRead = Math.max(P.chRead, P.ch);
        if (P.ch === 0) { P.ch = 1; return; }
        startPuzzle(st, P.pi);
        return;
      }
      case "answer": {
        if (P.phase !== "puzzle" || !P.ans || P.ans.stage !== "answer" || P.ans.who !== me) return;
        const i = P.cur, v = norm(a.v || "");
        if (!v) return;
        const good = PUZ[i].a.includes(v), sub = P.ans.sub;
        const prevA = st.sec.res[E(i)];
        const opts = buildOpts(st, i, good, P.replay && sub === "a" ? 1 : 0);
        const r = st.sec.res[E(i)] = sub === "a" ? { a: { p: me, ok: good, opts, pick: null } } : Object.assign(st.sec.res[E(i)], { b: { p: me, ok: good, opts, pick: null } });
        if (sub === "a" && P.replay && prevA) r.ram = 1;
        P.ans.stage = "pick";
        setPriv(st, me, { opts: opts.map(o => ({ t: o.t, m: o.m })), optFor: i });
        return;
      }
      case "pick": {
        if (P.phase !== "puzzle" || !P.ans || P.ans.stage !== "pick" || P.ans.who !== me) return;
        const i = P.cur, sub = P.ans.sub, x = st.sec.res[E(i)][sub], j = +a.j;
        if (!(j >= 0 && j < 3)) return;
        x.pick = j; x.tr = x.opts[j].tr;
        setPriv(st, me, { opts: null, optFor: null });
        const pr = P.res[E(i)] = sub === "a" ? { a: { p: me, t: x.opts[j].t }, ram: st.sec.res[E(i)].ram || 0 } : Object.assign(P.res[E(i)], { b: { p: me, t: x.opts[j].t } });
        if (sub === "a" && !P.replay && P.dm[E(i)] != null) { P.ans = { who: P.dm[E(i)], sub: "b", stage: "answer" }; return; }
        finishShown(st);
        return;
      }
      case "objection": {
        if (P.phase !== "shown" || !P.obj[me]) return;
        const i = P.cur, sub = a.sub === "b" ? "b" : "a", pr = P.res[E(i)] && P.res[E(i)][sub], x = st.sec.res[E(i)][sub];
        if (!pr || pr.obj || pr.p === me) return;
        P.obj[me] = 0;
        pr.obj = { by: me, ok: !x.tr };
        flash(st, "Obiezione!", `${name(st, me)} contesta l'indizio «${pr.t}». L'indizio è ${x.tr ? "VERO" : "FALSO"}.`);
        return;
      }
      case "next": {
        if (!isNar || P.phase !== "shown") return;
        if (P.replay) { const ret = P.replay.ret; P.replay = null; P.cur = P.pi; if (ret === "puzzle") { P.phase = "puzzle"; P.ans = { who: answerer(P, P.pi), sub: "a", stage: "answer" }; } else P.phase = ret; return; }
        const n = P.pi + 1;
        if (n >= 12) { P.pi = 12; P.phase = "final"; return; }
        P.pi = n; P.cur = n;
        if (n % 4 === 0) { P.ch = n / 4 + 1; P.phase = "story"; return; }
        startPuzzle(st, n);
        return;
      }
      case "review": {
        if (!isNar || P.rev <= 0) return;
        const i = +a.i, pr = P.res[E(i)], r = st.sec.res[E(i)];
        if (!pr || pr.rv) return;
        P.rev--; pr.rv = 1; pr.a.ok = r.a.ok ? 1 : 0; if (pr.b) pr.b.ok = r.b.ok ? 1 : 0;
        const txt = [pr.a, pr.b].filter(Boolean).map(x => `la risposta di ${name(st, x.p)} era ${x.ok ? "GIUSTA" : "SBAGLIATA"}`).join("; ");
        event(st, `<b>Revisione</b> sull'enigma ${i + 1}: ${txt}.`);
        flash(st, "Revisione", `Enigma ${i + 1}, «${PUZ[i].t}»: ${txt}.`);
        return;
      }
      case "ability": return ability(st, me, a);
      case "accuse": {
        if (!isNar || P.phase !== "final") return;
        const s = st.sec.sol, w = [];
        if (+a.chi !== s.k) w.push("chi"); if (+a.arma !== s.arma) w.push("l'arma"); if (+a.orario !== s.orario) w.push("l'orario"); if (+a.luogo !== s.luogo) w.push("il luogo"); if (+a.movente !== s.movente) w.push("il movente");
        P.acc = { chi: +a.chi, arma: +a.arma, orario: +a.orario, luogo: +a.luogo, movente: +a.movente };
        if (w.length) return endGame(st, "k", `Il foglio d'accusa sbagliava ${w.join(", ")}. L'assassino la fa franca.`);
        P.phase = "mission"; P.killer = s.k;
        return;
      }
      case "mission": {
        if (P.phase !== "mission" || me !== st.sec.sol.k) return;
        const m = a.m || {}; let ok = true;
        P.players.forEach((q, i) => { if (i === st.sec.sol.k) return; const c = st.sec.certs.find(x => x.p === i); if ((c ? c.th : "") !== (m[i] || "")) ok = false; });
        return endGame(st, ok ? "k" : "i", ok ? "L'accusa era giusta, ma l'assassino ha capito chi conosceva gli indizi certi, e su cosa. La fa franca lo stesso." : "Accusa perfetta, e l'assassino non è riuscito a scoprire chi conosceva gli indizi certi. Giustizia è fatta.");
      }
    }
  } catch (e) { console.error("azione non valida", a, e); }
}

function lobbyAction(st, a) {
  const P = st.pub; P.lobby = P.lobby || [];
  const L = P.lobby, k = L.findIndex(p => p.uid === a.uid);
  if (a.t === "join") {
    const c = +a.c, nm = String(a.name || "").trim().slice(0, 20) || (CH[c] ? CH[c].n.split(" ")[0] : "");
    if (!CH[c] || L.some(p => p.c === c && p.uid !== a.uid)) return;
    if (k >= 0) { L[k].c = c; L[k].name = nm; return; }
    if (L.length >= 10) return;
    L.push({ uid: a.uid, name: nm, c });
    if (!P.nar) P.nar = a.uid;
    return;
  }
  if (a.t === "leave" && k >= 0) { L.splice(k, 1); if (P.nar === a.uid) P.nar = L[0] ? L[0].uid : null; return; }
  if (a.uid !== st.host) return;
  if (a.t === "move") { const i = +a.i, d = +a.d, j = i + d; if (L[i] && L[j]) [L[i], L[j]] = [L[j], L[i]]; return; }
  if (a.t === "setNar") { if (L.some(p => p.uid === a.nar)) P.nar = a.nar; return; }
  if (a.t === "kick") { const i = L.findIndex(p => p.uid === a.target); if (i >= 0) L.splice(i, 1); return; }
  if (a.t === "start" && L.length >= 4 && L.length <= 10) createGame(st);
}

function canAbility(st, me, code) {
  const P = st.pub;
  if (P.used[me] || P.phase === "end" || P.phase === "mission") return false;
  const pre = P.phase === "puzzle" && P.ans && P.ans.sub === "a" && P.ans.stage === "answer" && !P.replay;
  if (AB[code].ctx) {
    if (!pre) return false;
    if (code === "dm") return P.dm[E(P.pi)] == null && answerer(P, P.pi) !== me;
    if (code === "germ") return !P.hint[E(P.pi)];
    return true;
  }
  if (code === "an") return Object.values(P.res || {}).some(r => (r.a && r.a.an == null) || (r.b && r.b.an == null));
  if (code === "ram") return (P.phase === "story" || P.phase === "final" || pre) && Object.keys(P.res || {}).some(k => +k.slice(1) !== P.pi || P.phase === "final");
  if (code === "foto") return P.chRead >= 1;
  if (code === "linea") return P.obj.some(x => !x);
  if (code === "orme") return P.players.some((q, i) => i !== st.sec.sol.k && !P.cleared.includes(i));
  if (code === "cod") return MO.some((m, i) => i !== st.sec.sol.movente && !P.cod.includes(i));
  return true;
}
export function abilityAvailable(pub, me) {
  // versione pubblica (senza soluzione) usata dall'interfaccia per abilitare il pulsante
  const code = CH[pub.players[me].c].ab, P = pub;
  if (P.used[me] || P.phase === "end" || P.phase === "mission" || P.phase === "lobby") return false;
  const pre = P.phase === "puzzle" && P.ans && P.ans.sub === "a" && P.ans.stage === "answer" && !P.replay;
  if (AB[code].ctx) {
    if (!pre) return false;
    if (code === "dm") return (P.dm || {})[E(P.pi)] == null && answerer(P, P.pi) !== me;
    if (code === "germ") return !(P.hint || {})[E(P.pi)];
    return true;
  }
  if (code === "an") return Object.values(P.res || {}).some(r => (r.a && r.a.an == null) || (r.b && r.b.an == null));
  if (code === "ram") return (P.phase === "story" || P.phase === "final" || pre) && Object.keys(P.res || {}).length > 0;
  if (code === "foto") return P.chRead >= 1;
  if (code === "linea") return P.obj.some(x => !x);
  return true;
}

function ability(st, me, a) {
  const P = st.pub, c = CH[P.players[me].c], code = c.ab, ab = AB[code], who = `${name(st, me)} (${c.m.toLowerCase()})`;
  if (!canAbility(st, me, code)) return;
  const done = (title, text) => { P.used[me] = 1; event(st, `<b>${ab.n}</b>, ${who}: ${text}`); flash(st, `${ab.n} · ${name(st, me)}`, text); };
  switch (code) {
    case "dm": P.dm[E(P.pi)] = me; return done(ab.n, `sull'enigma ${P.pi + 1} risponderà anche ${name(st, me)}.`);
    case "germ": P.hint[E(P.pi)] = 1; return done(ab.n, `suggerimento per l'enigma ${P.pi + 1}: ${PUZ[P.pi].hint}`);
    case "tempo": {
      P.xt[E(P.pi)] = (P.xt[E(P.pi)] || 0) + 180;
      const t = a.target != null && a.target !== "" ? +a.target : -1;
      if (t >= 0 && t < P.players.length) { P.ov[E(P.pi)] = t; P.ans.who = t; }
      return done(ab.n, `tre minuti in più sull'enigma ${P.pi + 1}${t >= 0 ? `, e risponde ${name(st, t)}` : ""}.`);
    }
    case "orme": { const x = pick(P.players.map((q, i) => i).filter(i => i !== st.sec.sol.k && !P.cleared.includes(i))); P.cleared.push(x); return done(ab.n, `le impronte scagionano ${CH[P.players[x].c].n} (${name(st, x)}): non è l'assassino.`); }
    case "cod": { const m = pick(MO.map((x, i) => i).filter(i => i !== st.sec.sol.movente && !P.cod.includes(i))); P.cod.push(m); return done(ab.n, `il movente non è: ${MO[m].l}.`); }
    case "diag": { const t = +a.target; if (!(t >= 0 && t < P.players.length) || t === me) return; const cp = st.sec.comp[t]; return done(ab.n, `la Competenza vera di ${name(st, t)} (${CH[P.players[t].c].m.toLowerCase()}): ${cp.facts.join(" ")}`); }
    case "an": {
      const [i, sub] = String(a.target || "").split(":"), pr = P.res[E(+i)] && P.res[E(+i)][sub], x = st.sec.res[E(+i)] && st.sec.res[E(+i)][sub];
      if (!pr || !x || pr.an != null) return; pr.an = x.tr ? 1 : 0;
      return done(ab.n, `l'indizio «${pr.t}» è ${x.tr ? "VERO" : "FALSO"}.`);
    }
    case "foto": {
      const flat = []; st.pub.story.forEach((ch, ci) => { if (ci >= 1 && ci <= P.chRead) ch.v.forEach((t, vi) => flat.push({ t, tr: st.sec.storyTr[ci][vi] })); });
      const x = flat[+a.target]; if (!x) return;
      return done(ab.n, `«${x.t}» È ${x.tr ? "UN DETTAGLIO VERO" : "UN DEPISTAGGIO"}.`);
    }
    case "linea": { const t = +a.target; if (!(t >= 0) || P.obj[t]) return; P.obj[t] = 1; return done(ab.n, `${name(st, t)} riavrà il suo gettone Obiezione.`); }
    case "ram": {
      const i = +a.target, w = +a.who;
      if (!P.res[E(i)] || !(w >= 0 && w < P.players.length)) return;
      done(ab.n, `l'enigma ${i + 1}, «${PUZ[i].t}», si rigioca: risponde ${name(st, w)}.`);
      P.replay = { i, ret: P.phase }; P.cur = i; P.phase = "puzzle"; P.ans = { who: w, sub: "a", stage: "answer" };
      return;
    }
  }
}

function endGame(st, win, msg) {
  const P = st.pub, s = st.sec.sol;
  P.phase = "end";
  P.end = {
    win, msg, k: s.k,
    sol: { arma: ARMI[s.arma].l, presa: LU[ARMI[s.arma].h].in, orario: SLOT(s.orario), luogo: LU[s.luogo].l, movente: MO[s.movente].l },
    certs: st.sec.certs.map(c => ({ p: c.p, th: THL[c.th] })),
    veri: st.sec.storyTr.map((tr, ci) => { const j = tr.indexOf(true); return j >= 0 ? P.story[ci].v[j] : null; }).filter(Boolean)
  };
}

// Normalizza lo stato letto dal database (Firebase toglie array e oggetti vuoti)
export function normalize(st) {
  const P = st.pub = st.pub || { phase: "lobby" };
  P.lobby = P.lobby || [];
  if (P.phase !== "lobby") {
    const n = (P.players || []).length;
    ["res", "xt", "ov", "hint", "dm"].forEach(k => P[k] = P[k] || {});
    ["ev", "cleared", "cod"].forEach(k => P[k] = P[k] || []);
    P.obj = P.obj || Array(n).fill(0); P.used = P.used || Array(n).fill(0);
    P.flash = P.flash || { n: 0 };
    st.sec = st.sec || {}; st.sec.res = st.sec.res || {};
  }
  return st;
}
