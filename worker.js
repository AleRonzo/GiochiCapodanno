import { DurableObject } from "cloudflare:workers";
const WORDS = {
  "Cibo": ["Lenticchie","Cotechino","Panettone","Pandoro","Torrone","Lasagne","Tiramisù","Pizza","Sushi","Gelato","Carbonara","Mandarino"],
  "Festa": ["Spumante","Fuochi d'artificio","Conto alla rovescia","Tombola","Karaoke","Vischio","Coriandoli","Brindisi","Regalo","Discoteca","Trenino","Oroscopo"],
  "Luoghi": ["Spiaggia","Aeroporto","Cinema","Palestra","Ospedale","Stadio","Biblioteca","Campeggio","Supermercato","Ufficio","Montagna","Museo"],
  "Animali": ["Pinguino","Giraffa","Delfino","Gufo","Cammello","Riccio","Polpo","Canguro","Fenicottero","Bradipo"],
  "Oggetti": ["Ombrello","Valigia","Specchio","Telecomando","Spazzolino","Chiavi","Cuscino","Frullatore","Bicicletta","Agenda"],
  "Mestieri": ["Pompiere","Dentista","Astronauta","Cuoco","Idraulico","Parrucchiere","Pilota","Giudice","Mago","Bagnino"]
};
const QUESTIONS = [
  "addormentarsi prima di mezzanotte","dimenticare i buoni propositi entro il 2 gennaio","piangere guardando un film d'animazione","diventare famoso per un video imbarazzante","perdere il telefono stasera","arrivare in ritardo al proprio matrimonio","sopravvivere a un'apocalisse zombie","non sopravvivere un giorno senza telefono","vincere alla lotteria e perdere il biglietto","trasferirsi all'estero senza dirlo a nessuno",
  "mandare un messaggio alla persona sbagliata","finire tutto il cotechino","iniziare il trenino","rubare il microfono al karaoke","iscriversi in palestra e non andarci mai","parlare con gli animali come fossero persone","perdersi anche con il navigatore","ridere nel momento meno opportuno","comprare una cosa inutile alle tre di notte","diventare presidente del Consiglio",
  "partecipare a un reality","scrivere un libro sulla propria vita","rispondere a un messaggio dopo tre settimane","bruciare anche l'acqua della pasta","adottare dieci gatti","dire \"arrivo\" mentre è ancora sotto la doccia","sposarsi nel 2027","cambiare lavoro nel 2027","fare amicizia con uno sconosciuto in coda","raccontare sempre la stessa storia",
  "svelare un segreto senza accorgersene","litigare con un elettrodomestico","fare il bagno in mare a gennaio","vincere un quiz televisivo","sbagliare il nome di qualcuno stasera","offrire da bere a tutti","sparire al momento di lavare i piatti","barare a un gioco da tavolo","diventare milionario","tornare bambino davanti a un regalo",
  "organizzare un viaggio e poi annullarlo","portare una valigia enorme per due giorni","commuoversi al brindisi","fare un discorso non richiesto","ballare sul tavolo","presentarsi in costume alla festa sbagliata","credere a una notizia inventata","avere una doppia vita da agente segreto","mangiare il panettone fino a Pasqua","proporre \"un'ultima partita\" alle cinque del mattino"
];
const PROMPTS = [
  "La cosa più assurda che ti è successa nel 2026","Un proposito per il 2027 che non manterrai","La cosa più inutile che hai comprato quest'anno","La figuraccia che non dimentichi","La bugia che racconti più spesso","Il tuo talento inutile","La cosa che faresti con un milione di euro entro domani","Una cosa che da piccolo credevi vera","Il titolo del film sulla tua vita","La tua scusa preferita per non uscire",
  "Il cibo che mangi di nascosto","La canzone che ti vergogni di amare","Il lavoro assurdo che ti piacerebbe fare","La prima cosa che salveresti da casa, dopo le persone","Il messaggio che non avresti dovuto inviare","Una regola che imporresti a tutti","La tua paura più ridicola","Il peggior regalo che hai ricevuto","Cosa diresti a te stesso del primo gennaio 2026","Una cosa che nessuno qui sa di te",
  "Il superpotere più inutile che vorresti","La cosa più strana nel tuo frigo in questo momento","L'ultima cosa che hai cercato online","La tua previsione più folle per il 2027","Il ricordo più bello con questo gruppo"
];
const PAIRS = [
  ["parlare solo in rima per un anno","cantare ogni frase per un mese"],["avere sempre le scarpe bagnate","avere sempre un sassolino nella scarpa"],["rivivere il 2026 da capo","saltare direttamente al 2030"],["mangiare lenticchie ogni giorno del 2027","non mangiare mai più la pizza"],["leggere nel pensiero di tutti","essere invisibile quando vuoi"],["vivere senza musica","vivere senza film e serie"],["arrivare sempre un'ora prima","arrivare sempre venti minuti dopo"],["perdere il telefono per un mese","perdere il portafoglio una volta al mese"],
  ["avere un clone pigro","avere un clone che ti critica"],["vivere in una casa sull'albero","vivere in una barca"],["ridere a ogni funerale","piangere a ogni festa"],["mostrare a tutti la tua galleria foto","leggere ad alta voce le tue chat"],["viaggiare nel passato","viaggiare nel futuro"],["avere tre braccia","avere un occhio dietro la testa"],["dormire solo quattro ore senza stancarti","mangiare di tutto senza conseguenze"],["fare un discorso davanti a mille persone","passare una notte in un castello infestato"],
  ["rinunciare al caffè","rinunciare ai dolci"],["avere sempre caldo","avere sempre freddo"],["sapere la data della tua prossima figuraccia","scoprirla al momento"],["essere il più bravo in un gioco che odi","essere scarso nel tuo gioco preferito"],["vivere in un cartone animato","vivere in un videogioco"],["dire sempre la verità","non poter mai fare domande"],["fare il cenone nello spazio","fare il cenone sott'acqua"],["avere un drago piccolo","avere un criceto gigante"],
  ["lavorare quattro giorni da dieci ore","lavorare sei giorni da cinque ore"],["vestirti da Babbo Natale per tutto gennaio","indossare un pigiama in ufficio per una settimana"],["parlare tutte le lingue","suonare tutti gli strumenti"],["non fare mai più la fila","trovare sempre parcheggio"],["starnutire coriandoli","sudare spumante"],["avere la suoneria a tutto volume per sempre","non poter mai togliere il silenzioso"],["una settimana su un'isola deserta da solo","una settimana in ascensore con questo gruppo"],["avere il pulsante pausa nella vita","avere il pulsante indietro"],
  ["cucinare per tutti ogni domenica","lavare i piatti per tutti ogni domenica"],["mangiare solo cibo freddo","bere solo bevande calde"],["essere famoso ma povero","essere ricco ma sconosciuto"],["ballare ogni volta che senti musica","applaudire ogni volta che qualcuno finisce di parlare"],["avere capelli che cambiano colore con l'umore","avere una sigla che parte quando entri in una stanza"],["un anno senza social","un anno senza carboidrati"],["incontrare i tuoi antenati","incontrare i tuoi pronipoti"],["un tuffo in mare a mezzanotte","correre dieci chilometri domattina alle sei"]
];

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // senza I e O, facili da confondere
const DAY = 24 * 60 * 60 * 1000;
const TURN_MS = 60_000;
const MAX_PLAYERS = 30;
const ALL = Object.entries(WORDS).flatMap(([cat, l]) => l.map(word => ({ cat, word })));

const rand = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const clean = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/api/new" && req.method === "POST") {
      const game = url.searchParams.get("game");
      if (!["manche", "impostore", "probabile", "autore", "preferiresti"].includes(game)) return new Response("Gioco non valido", { status: 400 });
      for (let i = 0; i < 10; i++) {
        const code = Array.from({ length: 4 }, () => ALPHABET[rand(ALPHABET.length)]).join("");
        if (await env.ROOM.get(env.ROOM.idFromName(code)).create(code, game)) return Response.json({ code });
      }
      return new Response("Riprova", { status: 503 });
    }
    const m = /^\/ws\/([A-Z]{4})$/.exec(url.pathname);
    if (m) {
      if (req.headers.get("Upgrade") !== "websocket") return new Response("WebSocket richiesto", { status: 426 });
      return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
    }
    if (url.pathname === "/") return new Response(PAGE, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" } });
    return new Response("Non trovato", { status: 404 });
  }
};

/** Una stanza = un Durable Object: stato autoritativo, i segreti vanno solo a chi deve vederli. */
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => { this.s = (await ctx.storage.get("s")) ?? null; });
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async create(code, game) {
    if (this.s) return false;
    this.s = { code, game, phase: "lobby", players: [], nextPid: 1 };
    if (game === "manche") Object.assign(this.s, { score: [0, 0], ptr: [-1, -1], turnTeam: 0, manche: 1, deck: [], all: [], seq: 0 });
    else if (game === "impostore") Object.assign(this.s, { k: 2, round: 0, used: [] });
    else Object.assign(this.s, { round: 0, used: [], custom: [] });
    await this.save();
    return true;
  }

  async save() {
    await this.ctx.storage.put("s", this.s);
    await this.ctx.storage.setAlarm(this.s.phase === "play" && this.s.endsAt ? this.s.endsAt : Date.now() + DAY);
  }

  async alarm() {
    if (!this.s) return;
    if (this.s.endsAt) { this.endTurn(); await this.save(); this.broadcast(); return; }
    if (this.ctx.getWebSockets().length) { await this.ctx.storage.setAlarm(Date.now() + DAY); return; }
    this.s = null;
    await this.ctx.storage.deleteAll();
  }

  async fetch() {
    const { 0: client, 1: server } = new WebSocketPair();
    this.ctx.acceptWebSocket(server);
    if (!this.s) { server.send(JSON.stringify({ t: "gone" })); server.close(4404, "Partita inesistente"); }
    return new Response(null, { status: 101, webSocket: client });
  }

  online(except) {
    const ids = new Set();
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === except || ws.readyState !== 1) continue;
      const a = ws.deserializeAttachment();
      if (a) ids.add(a.id);
    }
    return ids;
  }
  // Conduce il primo giocatore collegato: se si scollega, il comando passa al successivo
  hostId(on) { return (this.s.players.find(p => on.has(p.id)) ?? this.s.players[0])?.id; }

  async webSocketMessage(ws, raw) {
    if (!this.s || typeof raw !== "string" || raw.length > 2000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== "object") return;
    const s = this.s;
    if (m.t === "join") {
      const id = clean(m.id, 64), name = clean(m.name, 16);
      if (id.length < 16 || !name) return;
      if (!s.players.some(p => p.id === id)) {
        if (s.players.length >= MAX_PLAYERS) return this.err(ws, "La stanza è piena.");
        let n = name, i = 2;
        while (s.players.some(p => p.name.toLowerCase() === n.toLowerCase())) n = `${name} ${i++}`;
        const c = [0, 1].map(t => s.players.filter(p => p.team === t).length);
        s.players.push({ id, pid: s.nextPid++, name: n, team: c[0] <= c[1] ? 0 : 1, words: [], pts: 0 });
      }
      ws.serializeAttachment({ id });
      await this.save();
      return this.broadcast();
    }
    const id = ws.deserializeAttachment()?.id;
    const me = s.players.find(p => p.id === id);
    if (!me) return;
    if (m.t === "leave") {
      if (s.phase === "lobby") s.players = s.players.filter(p => p !== me);
      ws.serializeAttachment(null);
      await this.save();
      return this.broadcast();
    }
    const on = this.online(), host = this.hostId(on) === id;
    const e = this[s.game](m, me, host, on);
    if (e) return this.err(ws, e);
    await this.save();
    this.broadcast();
  }

  /* ---------- Le tre manche ---------- */
  manche(m, me, host, on) {
    const s = this.s;
    if (s.phase === "lobby") {
      if (m.t === "words" && Array.isArray(m.words)) {
        const w = m.words.slice(0, 3).map(x => clean(x, 40)).filter(Boolean);
        if (w.length < 3) return "Servono 3 parole.";
        me.words = w;
      } else if (m.t === "team") me.team = 1 - me.team;
      else if (m.t === "shuffle" && host) shuffle([...s.players]).forEach((p, i) => { p.team = i % 2; });
      else if (m.t === "start" && host) {
        for (const t of [0, 1]) if (s.players.filter(p => p.team === t && on.has(p.id)).length < 2) return "Servono almeno 2 giocatori collegati per squadra.";
        const all = s.players.flatMap(p => p.words);
        if (all.length < 6) return "Servono almeno 6 bigliettini.";
        Object.assign(s, { all, deck: shuffle([...all]), score: [0, 0], ptr: [-1, -1], manche: 1, turnTeam: rand(2), last: null });
        this.nextGiver(on);
        s.phase = "ready";
      }
    } else if (s.phase === "ready") {
      if (m.t === "go" && s.giver === me.id) { s.phase = "play"; s.endsAt = Date.now() + TURN_MS; s.got = []; s.seq++; }
      else if (m.t === "skip" && host) this.nextGiver(on);
    } else if (s.phase === "play") {
      if (s.giver !== me.id || m.seq !== s.seq) return; // seq: ignora i doppi tocchi
      if (Date.now() >= s.endsAt) { this.endTurn(); return; }
      if (m.t === "ok") {
        s.got.push(s.deck.shift()); s.score[s.turnTeam]++; s.seq++;
        if (!s.deck.length) this.endTurn();
      } else if (m.t === "pass" && s.deck.length > 1) { s.deck.push(s.deck.shift()); s.seq++; }
    } else if (s.phase === "end" && m.t === "again" && host) {
      s.phase = "lobby"; s.score = [0, 0];
      for (const p of s.players) p.words = [];
    }
  }
  nextGiver(on) {
    const s = this.s, team = s.players.filter(p => p.team === s.turnTeam);
    for (let i = 1; i <= team.length; i++) {
      const j = (s.ptr[s.turnTeam] + i) % team.length;
      if (on.has(team[j].id) || i === team.length) { s.ptr[s.turnTeam] = j; s.giver = team[j].id; return; }
    }
  }
  endTurn() {
    const s = this.s;
    s.last = { name: s.players.find(p => p.id === s.giver)?.name, words: s.got };
    s.endsAt = null;
    if (!s.deck.length) {
      if (s.manche === 3) { s.phase = "end"; return; }
      s.manche++; s.deck = [...s.all];
    }
    shuffle(s.deck);
    s.turnTeam = 1 - s.turnTeam;
    this.nextGiver(this.online());
    s.phase = "ready";
  }

  /* ---------- L'impostore ---------- */
  impostore(m, me, host, on) {
    const s = this.s;
    if (m.t === "k" && host && s.phase === "lobby" && [1, 2, 3].includes(m.k)) s.k = m.k;
    else if (m.t === "start" && host && (s.phase === "lobby" || s.phase === "result")) {
      const inn = s.players.filter(p => on.has(p.id));
      if (inn.length < 2 * s.k + 1) return `Con ${s.k} ${s.k === 1 ? "impostore" : "impostori"} servono almeno ${2 * s.k + 1} giocatori collegati.`;
      if (s.used.length >= ALL.length) s.used = [];
      const free = ALL.filter(w => !s.used.includes(w.word)), w = free[rand(free.length)];
      s.used.push(w.word);
      const pids = inn.map(p => p.pid);
      Object.assign(s, { phase: "talk", round: s.round + 1, word: w, inn: pids, imp: shuffle([...pids]).slice(0, s.k), first: pids[rand(pids.length)], votes: {} });
    } else if (m.t === "vote" && host && s.phase === "talk") s.phase = "vote";
    else if (m.t === "pick" && s.phase === "vote" && s.inn.includes(me.pid) && s.inn.includes(m.pid) && m.pid !== me.pid) {
      s.votes[me.pid] = m.pid;
      if (s.players.every(p => !s.inn.includes(p.pid) || !on.has(p.id) || s.votes[p.pid])) this.result();
    } else if (m.t === "close" && host && s.phase === "vote") this.result();
    else if (m.t === "lobby" && host && s.phase === "result") s.phase = "lobby";
  }
  result() {
    const s = this.s, tally = {};
    for (const v of Object.values(s.votes)) tally[v] = (tally[v] ?? 0) + 1;
    const max = Math.max(0, ...Object.values(tally)), top = Object.keys(tally).filter(k => tally[k] === max).map(Number);
    s.out = top.length === 1 ? top[0] : null;
    s.caught = s.out !== null && s.imp.includes(s.out);
    s.tally = tally;
    for (const p of s.players) if (s.inn.includes(p.pid)) {
      const imp = s.imp.includes(p.pid);
      if (s.caught && !imp) p.pts += 1;
      if (!s.caught && imp) p.pts += 2;
    }
    s.phase = "result";
  }

  /* ---------- Chi è il più probabile a... ---------- */
  probabile(m, me, host, on) {
    const s = this.s;
    if (m.t === "ask" && s.phase !== "vote") {
      const q = clean(m.q, 90).replace(/[?.…]+$/, "").trim();
      if (q.length < 3) return "Scrivi prima la domanda.";
      if (s.custom.length >= 100) return "Avete già aggiunto 100 domande.";
      s.custom.push(q);
    } else if ((m.t === "start" || (m.t === "skip" && s.phase === "vote")) && host) {
      if (m.t === "start" && s.phase === "vote") return;
      const inn = s.players.filter(p => on.has(p.id)).map(p => p.pid);
      if (inn.length < 3) return "Servono almeno 3 giocatori collegati.";
      const free = l => l.filter(q => !s.used.includes(q));
      if (!free([...s.custom, ...QUESTIONS]).length) s.used = [];
      // Le domande del gruppo escono circa una volta su due
      const own = free(s.custom), std = free(QUESTIONS), pool = own.length && (!std.length || rand(2)) ? own : std;
      s.q = pool[rand(pool.length)];
      s.used.push(s.q);
      if (m.t === "start") s.round++;
      Object.assign(s, { phase: "vote", inn, votes: {} });
    } else if (m.t === "pick" && s.phase === "vote" && s.inn.includes(me.pid) && s.inn.includes(m.pid)) {
      s.votes[me.pid] = m.pid;
      if (s.players.every(p => !s.inn.includes(p.pid) || !on.has(p.id) || s.votes[p.pid])) this.count();
    } else if (m.t === "close" && host && s.phase === "vote") this.count();
  }
  count() {
    const s = this.s;
    s.tally = {};
    for (const v of Object.values(s.votes)) s.tally[v] = (s.tally[v] ?? 0) + 1;
    const max = Math.max(0, ...Object.values(s.tally));
    s.top = Object.keys(s.tally).filter(k => s.tally[k] === max).map(Number);
    for (const p of s.players) if (s.top.includes(p.pid)) p.pts++;
    s.phase = "result";
  }

  /* ---------- Chi l'ha scritto? ---------- */
  draw(list, key) {
    const s = this.s;
    let free = list.filter(x => !s.used.includes(key(x)));
    if (!free.length) { s.used = []; free = list; }
    const x = free[rand(free.length)];
    s.used.push(key(x));
    return x;
  }
  allVoted(on) { return this.s.players.every(p => !on.has(p.id) || this.s.votes[p.pid] !== undefined); }
  autore(m, me, host, on) {
    const s = this.s;
    if (host && ((m.t === "start" && (s.phase === "lobby" || s.phase === "end")) || (m.t === "skip" && s.phase === "write"))) {
      if (on.size < 3) return "Servono almeno 3 giocatori collegati.";
      if (m.t === "start") s.round++;
      Object.assign(s, { phase: "write", q: this.draw(PROMPTS, x => x), answers: [], votes: {} });
    } else if (m.t === "answer" && s.phase === "write") {
      const text = clean(m.a, 120);
      if (!text) return "Scrivi prima una risposta.";
      const mine = s.answers.find(a => a.pid === me.pid);
      if (mine) mine.text = text; else s.answers.push({ pid: me.pid, text });
      if (s.answers.length >= 3 && s.players.every(p => !on.has(p.id) || s.answers.some(a => a.pid === p.pid))) this.beginGuess();
    } else if (m.t === "endWrite" && host && s.phase === "write") {
      if (s.answers.length < 3) return "Servono almeno 3 risposte.";
      this.beginGuess();
    } else if (m.t === "pick" && s.phase === "guess" && m.pid !== me.pid && s.answers.some(a => a.pid === m.pid)) {
      s.votes[me.pid] = m.pid;
      if (this.allVoted(on)) this.reveal();
    } else if (m.t === "close" && host && s.phase === "guess") this.reveal();
    else if (m.t === "next" && host && s.phase === "reveal") {
      if (++s.at < s.answers.length) { s.phase = "guess"; s.votes = {}; } else s.phase = "end";
    } else if (m.t === "finish" && host && s.phase === "reveal") s.phase = "end";
  }
  beginGuess() { const s = this.s; shuffle(s.answers); s.at = 0; s.votes = {}; s.phase = "guess"; }
  reveal() {
    const s = this.s, author = s.answers[s.at].pid;
    // Il voto dell'autore serve solo a non farsi scoprire: non conta
    s.right = s.players.filter(p => p.pid !== author && s.votes[p.pid] === author).map(p => p.pid);
    for (const p of s.players) {
      if (s.right.includes(p.pid)) p.pts++;
      if (p.pid === author && !s.right.length) p.pts += 3;
    }
    s.phase = "reveal";
  }

  /* ---------- Preferiresti...? ---------- */
  preferiresti(m, me, host, on) {
    const s = this.s;
    if (host && ((m.t === "start" && s.phase !== "vote") || (m.t === "skip" && s.phase === "vote"))) {
      if (on.size < 3) return "Servono almeno 3 giocatori collegati.";
      if (m.t === "start") s.round++;
      Object.assign(s, { phase: "vote", pair: this.draw(PAIRS, x => x[0]), votes: {} });
    } else if (m.t === "ab" && s.phase === "vote" && (m.v === 0 || m.v === 1)) {
      s.votes[me.pid] = m.v;
      if (this.allVoted(on)) this.split();
    } else if (m.t === "close" && host && s.phase === "vote") this.split();
  }
  split() {
    const s = this.s;
    s.sides = [0, 1].map(v => s.players.filter(p => s.votes[p.pid] === v).map(p => p.pid));
    const [a, b] = s.sides.map(x => x.length);
    s.lose = a && b && a !== b ? (a < b ? 0 : 1) : null;
    if (s.lose !== null) for (const p of s.players) if (s.sides[s.lose].includes(p.pid)) p.pts++;
    s.phase = "result";
  }

  /* ---------- Invio dello stato ---------- */
  view(me, on) {
    const s = this.s, hostId = this.hostId(on);
    const v = {
      t: "state", code: s.code, game: s.game, phase: s.phase, host: me.id === hostId, me: me.pid,
      players: s.players.map(p => ({ pid: p.pid, name: p.name, team: p.team, on: on.has(p.id), ready: p.words.length > 0, pts: p.pts, host: p.id === hostId }))
    };
    if (s.game === "manche") {
      const giver = s.players.find(p => p.id === s.giver);
      Object.assign(v, { score: s.score, manche: s.manche, turnTeam: s.turnTeam, left: s.deck.length, last: s.last, giver: giver?.pid, words: me.words, slips: s.players.reduce((n, p) => n + p.words.length, 0) });
      if (s.phase === "play") {
        v.ms = Math.max(0, s.endsAt - Date.now()); v.got = s.got.length;
        if (me.id === s.giver) { v.word = s.deck[0]; v.seq = s.seq; }
      }
    } else if (s.game === "probabile") {
      Object.assign(v, { round: s.round, custom: s.custom.length });
      if (s.phase !== "lobby") Object.assign(v, { q: s.q, inn: s.inn, playing: s.inn.includes(me.pid), voted: Object.keys(s.votes).length, myVote: s.votes[me.pid] });
      if (s.phase === "result") Object.assign(v, { tally: s.tally, top: s.top });
    } else if (s.game === "autore") {
      Object.assign(v, { round: s.round, q: s.q });
      if (s.phase === "write") Object.assign(v, { done: s.answers.length, mine: s.answers.find(a => a.pid === me.pid)?.text });
      if (s.phase === "guess" || s.phase === "reveal") {
        const a = s.answers[s.at];
        Object.assign(v, { text: a.text, at: s.at + 1, tot: s.answers.length, isMine: a.pid === me.pid, voted: Object.keys(s.votes).length, myVote: s.votes[me.pid], authors: s.players.filter(p => s.answers.some(x => x.pid === p.pid)).map(p => p.pid) });
        if (s.phase === "reveal") Object.assign(v, { author: a.pid, right: s.right });
      }
    } else if (s.game === "preferiresti") {
      v.round = s.round;
      if (s.phase !== "lobby") Object.assign(v, { pair: s.pair, voted: Object.keys(s.votes).length, myVote: s.votes[me.pid] });
      if (s.phase === "result") Object.assign(v, { sides: s.sides, lose: s.lose });
    } else {
      Object.assign(v, { k: s.k, round: s.round });
      if (s.phase !== "lobby") {
        const isImp = s.imp.includes(me.pid);
        Object.assign(v, { inn: s.inn, first: s.first, playing: s.inn.includes(me.pid), voted: Object.keys(s.votes).length, myVote: s.votes[me.pid] });
        if (v.playing) v.role = isImp ? { imp: true, cat: s.word.cat } : { imp: false, word: s.word.word };
        if (s.phase === "result") Object.assign(v, { word: s.word.word, imp: s.imp, out: s.out, caught: s.caught, tally: s.tally });
      }
    }
    return v;
  }
  broadcast(except) {
    const on = this.online(except);
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === except) continue;
      const me = this.s.players.find(p => p.id === ws.deserializeAttachment()?.id);
      if (me) try { ws.send(JSON.stringify(this.view(me, on))); } catch {}
    }
  }
  err(ws, msg) { ws.send(JSON.stringify({ t: "err", msg })); }
  async webSocketClose(ws) { try { ws.close(); } catch {} if (this.s) this.broadcast(ws); }
  async webSocketError(ws) { if (this.s) this.broadcast(ws); }
}

// Pagina del gioco (HTML, CSS e JavaScript)
const PAGE = "<!DOCTYPE html>\n<html lang=\"it\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#000000\">\n<title>Giochi di Capodanno</title>\n<link rel=\"icon\" href=\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6'/><path d='M11 7l10 9-10 9' fill='none' stroke='%23FDC300' stroke-width='5'/></svg>\">\n<link href=\"https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&display=swap\" rel=\"stylesheet\">\n<style>\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nbody{margin:0;background:#000;color:#fff;font:500 17px/1.45 Manrope,system-ui,sans-serif}\nmain{max-width:460px;margin:auto;padding:20px 18px 48px}\nheader{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px}\nh1{font-size:23px;line-height:1.15;margin:0}h1 span,#code{color:#FDC300}#bar{white-space:nowrap}#code{font-size:21px;letter-spacing:2px}\nh2{font-size:18px;margin:24px 0 6px}p{margin:10px 0}\nbutton,input,select{font:inherit;width:100%;min-height:52px;padding:12px 14px;border-radius:10px;margin-top:8px}\ninput,select{background:#fff;color:#000;border:2px solid #fff}\nbutton{background:#FDC300;color:#000;border:2px solid #FDC300;font-weight:800;touch-action:manipulation;cursor:pointer}\nbutton.alt{background:#000;color:#FDC300}button:disabled{opacity:.45}\n:focus-visible{outline:3px solid #fff;outline-offset:2px}\n.link{background:none;border:0;color:#fff;font-weight:500;text-decoration:underline;margin-top:28px}\n.row{display:flex;gap:8px}.row input{text-transform:uppercase;letter-spacing:3px}.row button{width:auto}\n.pick{text-align:left}.pick b,.pick small{display:block}.pick small{font-weight:500}\n.teams{display:grid;grid-template-columns:1fr 1fr;gap:16px}.teams>*{min-width:0}\n.grid{display:grid;grid-template-columns:1fr 1fr;gap:0 8px}.grid button{min-width:0;overflow-wrap:anywhere}.sel{background:#FDC300!important;color:#000!important}\nul{list-style:none;padding:0;margin:0}li{padding:4px 0;overflow-wrap:anywhere}li::before{content:\"> \";color:#FDC300;font-weight:800}li.off{opacity:.5}\n.big{margin:14px 0;min-height:150px;border:3px solid #FDC300;border-radius:16px;padding:18px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:27px;line-height:1.25;font-weight:800;overflow-wrap:anywhere;white-space:pre-line}\n#card{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;cursor:pointer}\n.score{display:grid;grid-template-columns:1fr 1fr;gap:10px}.score div{border:2px solid #fff;border-radius:10px;padding:8px 12px;display:flex;justify-content:space-between;align-items:center}\n.score b{font-size:26px}.score .now{background:#FDC300;border-color:#FDC300;color:#000}\n.rule b{color:#FDC300}#time{font-size:60px;line-height:1;font-weight:800;text-align:center;font-variant-numeric:tabular-nums}#time.low{color:#FDC300}\n#bOk{min-height:76px;font-size:21px}#opts .sel{background:#FDC300;color:#000}\n#err,#net{background:#fff;color:#000;padding:10px 14px;border-radius:10px;font-weight:700}#net{border-radius:0;text-align:center}\n.note{color:#FDC300;font-weight:700}.or{text-align:center}\n.ab{min-height:96px;font-size:20px;line-height:1.3}.ab small{display:block;margin-top:6px;font-size:15px;font-weight:500}.ab:disabled{opacity:1}\n</style>\n</head>\n<body>\n<div id=\"net\" hidden>Riconnessione in corso…</div>\n<main>\n<header><h1><span>&gt;</span> <b id=\"title\">Giochi di Capodanno</b></h1><div id=\"bar\" hidden>Stanza <b id=\"code\"></b></div></header>\n<p id=\"err\" role=\"alert\" hidden></p>\n\n<section data-v=\"home\">\n  <label>Il tuo nome<input id=\"name\" maxlength=\"16\" autocomplete=\"given-name\"></label>\n  <h2>Entra in una stanza</h2>\n  <div class=\"row\"><input id=\"join\" maxlength=\"4\" autocapitalize=\"characters\" autocomplete=\"off\" placeholder=\"Codice\" aria-label=\"Codice stanza\"><button id=\"bJoin\">Entra</button></div>\n  <h2>Oppure creane una</h2>\n  <button class=\"pick\" data-new=\"manche\"><b>Le tre manche</b><small>Due squadre: a parole, con una parola sola, mimando</small></button>\n  <button class=\"pick\" data-new=\"impostore\"><b>L'impostore</b><small>Una parola segreta, ma qualcuno non la conosce</small></button>\n  <button class=\"pick\" data-new=\"probabile\"><b>Chi è il più probabile a…</b><small>Una domanda, un voto segreto, nessuna pietà</small></button>\n  <button class=\"pick\" data-new=\"autore\"><b>Chi l'ha scritto?</b><small>Risposte anonime, indovinate l'autore</small></button>\n  <button class=\"pick\" data-new=\"preferiresti\"><b>Preferiresti…?</b><small>Due scelte assurde, la minoranza paga pegno</small></button>\n</section>\n\n<section data-v=\"lobbyM\" hidden>\n  <button class=\"alt share\">Invita gli amici</button>\n  <form id=\"fWords\">\n    <h2>I tuoi 3 bigliettini</h2>\n    <p>Personaggi, oggetti o ricordi del gruppo.</p>\n    <input maxlength=\"40\" aria-label=\"Parola 1\" autocomplete=\"off\"><input maxlength=\"40\" aria-label=\"Parola 2\" autocomplete=\"off\"><input maxlength=\"40\" aria-label=\"Parola 3\" autocomplete=\"off\">\n    <button id=\"bWords\">Consegna</button><button type=\"button\" class=\"alt\" id=\"bIdea\">Suggerisci tu</button>\n  </form>\n  <div class=\"teams\"><div><h2>Gialli</h2><ul id=\"t0\"></ul></div><div><h2>Bianchi</h2><ul id=\"t1\"></ul></div></div>\n  <button class=\"alt\" data-s=\"team\">Cambia squadra</button>\n  <div class=\"host\"><button class=\"alt\" data-s=\"shuffle\">Mescola le squadre</button><button data-s=\"start\">Inizia (<span id=\"slips\"></span> bigliettini)</button></div>\n  <p class=\"guest\">Attendi che chi conduce avvii la partita.</p>\n</section>\n\n<section data-v=\"gameM\" hidden>\n  <div class=\"score\"><div id=\"s0\">Gialli<b></b></div><div id=\"s1\">Bianchi<b></b></div></div>\n  <p class=\"rule\"><b id=\"mN\"></b> <span id=\"mR\"></span></p>\n  <div id=\"ready\">\n    <div class=\"big\" id=\"who\"></div>\n    <button id=\"bGo\" data-s=\"go\">Via! 60 secondi</button>\n    <p id=\"last\"></p>\n    <button class=\"alt host\" data-s=\"skip\">Salta questo giocatore</button>\n  </div>\n  <div id=\"playM\">\n    <div id=\"time\" role=\"timer\"></div>\n    <div class=\"big\" id=\"word\"></div>\n    <div id=\"acts\"><button id=\"bOk\">Indovinata</button><button class=\"alt\" id=\"bPass\">Passa</button></div>\n  </div>\n  <p id=\"left\"></p>\n</section>\n\n<section data-v=\"endM\" hidden>\n  <div class=\"big\" id=\"winner\"></div>\n  <div class=\"score\"><div id=\"e0\">Gialli<b></b></div><div id=\"e1\">Bianchi<b></b></div></div>\n  <button class=\"host\" data-s=\"again\">Nuova partita</button>\n</section>\n\n<section data-v=\"lobbyI\" hidden>\n  <button class=\"alt share\">Invita gli amici</button>\n  <h2>Giocatori</h2><ul id=\"pl\"></ul>\n  <div class=\"host\"><label>Impostori<select id=\"k\"><option>1</option><option>2</option><option>3</option></select></label><button data-s=\"start\">Inizia</button></div>\n  <p class=\"guest\">Attendi che chi conduce avvii la partita.</p>\n</section>\n\n<section data-v=\"gameI\" hidden>\n  <h2>Giro <span id=\"rn\"></span></h2>\n  <div id=\"card\" class=\"big\" role=\"button\" tabindex=\"0\"></div>\n  <div id=\"talk\"><p id=\"first\"></p><p>A turno, un indizio di una sola parola. Poi si vota.</p><button class=\"host\" data-s=\"vote\">Passa al voto</button></div>\n  <div id=\"vote\"><h2>Chi è l'impostore?</h2><div id=\"opts\"></div><p id=\"voted\"></p><button class=\"alt host\" data-s=\"close\">Chiudi il voto</button></div>\n</section>\n\n<section data-v=\"resI\" hidden>\n  <div class=\"big\" id=\"res\"></div><p id=\"resD\"></p>\n  <h2>Classifica</h2><ul id=\"rank\"></ul>\n  <div class=\"host\"><button data-s=\"start\">Nuovo giro</button><button class=\"alt\" data-s=\"lobby\">Cambia impostazioni</button></div>\n  <p class=\"guest\">Attendi il prossimo giro.</p>\n</section>\n<section data-v=\"lobbyP\" hidden>\n  <button class=\"alt share\">Invita gli amici</button>\n  <h2>Giocatori</h2><ul id=\"ppl\"></ul>\n  <div class=\"host\"><button data-s=\"start\">Inizia</button></div>\n  <p class=\"guest\">Attendi che chi conduce avvii la partita.</p>\n</section>\n\n<section data-v=\"voteP\" hidden>\n  <h2>Domanda <span id=\"pn\"></span></h2>\n  <div class=\"big\" id=\"pq\"></div>\n  <div id=\"popts\" class=\"grid\"></div><p id=\"pvoted\"></p>\n  <div class=\"host\"><button class=\"alt\" data-s=\"close\">Chiudi il voto</button><button class=\"alt\" data-s=\"skip\">Cambia domanda</button></div>\n</section>\n\n<section data-v=\"resP\" hidden>\n  <p id=\"prq\"></p>\n  <div class=\"big\" id=\"ptop\"></div>\n  <ul id=\"ptally\"></ul>\n  <button class=\"host\" data-s=\"start\">Prossima domanda</button>\n  <p class=\"guest\">Attendi la prossima domanda.</p>\n  <h2>Più volte il più votato</h2><ul id=\"prank\"></ul>\n</section>\n\n<section data-v=\"writeA\" hidden>\n  <h2>Giro <span id=\"an\"></span></h2>\n  <div class=\"big\" id=\"aq\"></div>\n  <form id=\"fAns\"><label>La tua risposta anonima<input id=\"ans\" maxlength=\"120\" autocomplete=\"off\"></label><button id=\"bAns\">Consegna</button></form>\n  <p id=\"adone\"></p>\n  <div class=\"host\"><button class=\"alt\" data-s=\"endWrite\">Chiudi le risposte</button><button class=\"alt\" data-s=\"skip\">Cambia domanda</button></div>\n</section>\n\n<section data-v=\"guessA\" hidden>\n  <p id=\"gq\"></p>\n  <div class=\"big\" id=\"gt\"></div>\n  <div id=\"gvote\"><h2>Chi l'ha scritto?</h2><p id=\"gmine\" class=\"note\">È la tua! Vota qualcuno per non farti scoprire: non conta.</p><div id=\"gopts\" class=\"grid\"></div><p id=\"gvoted\"></p><button class=\"alt host\" data-s=\"close\">Chiudi il voto</button></div>\n  <div id=\"grev\"><h2 id=\"gauthor\"></h2><p id=\"gright\"></p><button class=\"host\" data-s=\"next\" id=\"gnext\"></button><button class=\"alt host\" data-s=\"finish\" id=\"gfin\">Vai alla classifica</button><p class=\"guest\">Attendi che chi conduce prosegua.</p></div>\n</section>\n\n<section data-v=\"endA\" hidden>\n  <h2>Classifica</h2><ul id=\"arank\"></ul>\n  <button class=\"host\" data-s=\"start\">Nuova domanda</button>\n  <p class=\"guest\">Attendi la prossima domanda.</p>\n</section>\n\n<section data-v=\"gameW\" hidden>\n  <h2>Preferiresti… (<span id=\"wn\"></span>)</h2>\n  <button class=\"alt ab\" id=\"w0\"></button><p class=\"or\">oppure</p><button class=\"alt ab\" id=\"w1\"></button>\n  <div id=\"wvote\"><p id=\"wvoted\"></p><div class=\"host\"><button class=\"alt\" data-s=\"close\">Chiudi il voto</button><button class=\"alt\" data-s=\"skip\">Cambia domanda</button></div></div>\n  <div id=\"wres\"><h2 id=\"wout\"></h2><button class=\"host\" data-s=\"start\">Prossima domanda</button><p class=\"guest\">Attendi la prossima domanda.</p><h2>Volte in minoranza</h2><ul id=\"wrank\"></ul></div>\n</section>\n\n<form id=\"fAsk\" hidden>\n  <h2>Aggiungi una domanda vostra</h2>\n  <label>Chi è il più probabile a…<input id=\"ask\" maxlength=\"90\" autocomplete=\"off\" placeholder=\"cantare in ascensore\"></label>\n  <button class=\"alt\">Aggiungi in segreto</button><p id=\"askN\"></p>\n</form>\n<button class=\"link\" id=\"bLeave\" hidden>Esci dalla stanza</button>\n</main>\n<script>\nconst $ = i => document.getElementById(i), $$ = q => document.querySelectorAll(q);\nconst store = {\n  get(k) { try { return localStorage.getItem(k); } catch { return null; } },\n  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }\n};\nconst IDEAS = [\"Babbo Natale\",\"Sherlock Holmes\",\"Cleopatra\",\"Leonardo da Vinci\",\"Dracula\",\"Pinocchio\",\"Napoleone\",\"Il vicino di casa\",\"La suocera\",\"Trenino di Capodanno\",\"Lavatrice\",\"Monopattino\",\"Mongolfiera\",\"Tagliaerba\",\"Caffettiera\",\"Buoni propositi\",\"Lenticchie\",\"Karaoke\",\"Selfie\",\"Sciatore\",\"Pinguino\",\"Dinosauro\",\"Matrimonio\",\"Torre di Pisa\",\"Vigile urbano\",\"Yoga\",\"Zanzara\",\"Pantofole\",\"Barbecue\",\"Sonnambulo\",\"Dentista\",\"Ascensore\",\"Cruciverba\",\"Fantasma\",\"Idraulico\",\"Gondola\",\"Popcorn\",\"Tatuaggio\",\"Vulcano\",\"Astronauta\"];\nconst RULES = [\"Descrivi a parole, senza dire quella scritta.\", \"Una sola parola come indizio.\", \"Solo mimo, senza parlare.\"];\nconst TEAM = [\"Gialli\", \"Bianchi\"];\nlet id = store.get(\"id\");\nif (!id) { id = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, \"0\")).join(\"\"); store.set(\"id\", id); }\nlet ws, room = null, st = null, deadline = 0, seen = 0, retry, wake;\n\nfunction error(m) { $(\"err\").textContent = m || \"\"; $(\"err\").hidden = !m; if (m) scrollTo(0, 0); }\nconst send = m => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };\nconst show = v => $$(\"[data-v]\").forEach(e => { e.hidden = e.dataset.v !== v; });\n\nfunction connect() {\n  clearTimeout(retry);\n  if (ws) { ws.onclose = ws.onmessage = null; ws.close(); }\n  if (!room) return;\n  const w = ws = new WebSocket(`${location.protocol === \"https:\" ? \"wss\" : \"ws\"}://${location.host}/ws/${room}`);\n  w.onopen = () => { seen = Date.now(); $(\"net\").hidden = true; send({ t: \"join\", id, name: $(\"name\").value }); };\n  w.onmessage = e => {\n    seen = Date.now();\n    if (e.data === \"pong\") return;\n    const m = JSON.parse(e.data);\n    if (m.t === \"err\") error(m.msg);\n    else if (m.t === \"gone\") { leave(); error(\"Questa stanza non esiste o è scaduta.\"); }\n    else { error(); const moved = !st || st.phase !== m.phase || st.round !== m.round; st = m; if (m.ms != null) deadline = Date.now() + m.ms; render(); if (moved) scrollTo(0, 0); }\n  };\n  w.onclose = () => { if (room) { $(\"net\").hidden = false; retry = setTimeout(connect, 1500); } };\n}\nsetInterval(() => {\n  if (!room) return;\n  if (ws?.readyState === 1) { if (Date.now() - seen > 45000) connect(); else ws.send(\"ping\"); }\n}, 20000);\ndocument.addEventListener(\"visibilitychange\", () => {\n  if (document.hidden || !room) return;\n  if (ws?.readyState !== 1 || Date.now() - seen > 30000) connect();\n  keepAwake();\n});\nasync function keepAwake() { try { wake = await navigator.wakeLock?.request(\"screen\"); } catch {} }\n\nfunction enter(code) {\n  const n = $(\"name\").value.trim();\n  if (!n) { error(\"Scrivi prima il tuo nome.\"); $(\"name\").focus(); return; }\n  if (!/^[A-Z]{4}$/.test(code)) return error(\"Il codice è di 4 lettere.\");\n  error(); store.set(\"name\", n); store.set(\"room\", code); room = code; st = null;\n  history.replaceState(null, \"\", \"#\" + code);\n  $$(\"#fWords input\").forEach(i => { i.value = \"\"; });\n  connect(); keepAwake();\n}\nfunction leave() {\n  send({ t: \"leave\" }); room = null; st = null; store.set(\"room\", null);\n  const w = ws; ws = null; if (w) { w.onclose = null; setTimeout(() => w.close(), 200); }\n  history.replaceState(null, \"\", location.pathname);\n  $(\"fAsk\").hidden = $(\"net\").hidden = $(\"bar\").hidden = $(\"bLeave\").hidden = true; $(\"title\").textContent = \"Giochi di Capodanno\"; show(\"home\");\n}\n\nfunction list(ul, items) {\n  ul.replaceChildren(...items.map(([text, on]) => { const li = document.createElement(\"li\"); li.textContent = text; if (!on) li.className = \"off\"; return li; }));\n}\nconst nameOf = pid => st.players.find(p => p.pid === pid)?.name ?? \"?\";\nconst label = p => p.name + (p.pid === st.me ? \" (tu)\" : \"\") + (p.host ? \" · conduce\" : \"\");\n\nfunction render() {\n  const s = st;\n  $(\"title\").textContent = { manche: \"Le tre manche\", impostore: \"L'impostore\", probabile: \"Il più probabile\", autore: \"Chi l'ha scritto?\", preferiresti: \"Preferiresti…?\" }[s.game];\n  $(\"bar\").hidden = $(\"bLeave\").hidden = false; $(\"code\").textContent = s.code;\n  $$(\".host\").forEach(e => { e.hidden = !s.host; }); $$(\".guest\").forEach(e => { e.hidden = s.host; });\n  $(\"fAsk\").hidden = s.game !== \"probabile\" || s.phase === \"vote\";\n  ({ manche: renderM, impostore: renderI, probabile: renderP, autore: renderA, preferiresti: renderW })[s.game](s);\n}\nfunction lobby(s) { show(\"lobbyP\"); list($(\"ppl\"), s.players.map(p => [label(p), p.on])); }\nconst ranking = (ul, s) => list(ul, s.players.filter(p => p.pts).sort((a, b) => b.pts - a.pts).map(p => [`${p.name}: ${p.pts}`, p.on]));\nconst votedText = s => `Hanno votato in ${s.voted} su ${s.players.filter(p => p.on).length}.`;\nlet ansKey = \"\";\nfunction renderA(s) {\n  if (s.phase === \"lobby\") return lobby(s);\n  if (s.phase === \"end\") { show(\"endA\"); return ranking($(\"arank\"), s); }\n  if (s.phase === \"write\") {\n    show(\"writeA\"); $(\"an\").textContent = s.round; $(\"aq\").textContent = s.q;\n    const key = s.code + s.round + s.q;\n    if (key !== ansKey) { ansKey = key; $(\"ans\").value = s.mine || \"\"; }\n    $(\"bAns\").textContent = s.mine ? \"Consegnata ✓ Aggiorna\" : \"Consegna\";\n    $(\"adone\").textContent = `Hanno risposto in ${s.done} su ${s.players.filter(p => p.on).length}.`;\n    return;\n  }\n  show(\"guessA\");\n  const rev = s.phase === \"reveal\";\n  $(\"gq\").textContent = `${s.q} (${s.at} di ${s.tot})`; $(\"gt\").textContent = `«${s.text}»`;\n  $(\"gvote\").hidden = rev; $(\"grev\").hidden = !rev;\n  if (rev) {\n    $(\"gauthor\").textContent = `L'ha scritto ${nameOf(s.author)}!`;\n    $(\"gright\").textContent = s.right.length ? `Hanno indovinato: ${s.right.map(nameOf).join(\", \")}.` : `Nessuno ha indovinato: 3 punti a ${nameOf(s.author)}.`;\n    const last = s.at === s.tot;\n    $(\"gnext\").textContent = last ? \"Vai alla classifica\" : \"Prossima risposta\"; $(\"gfin\").hidden = last || !s.host;\n    return;\n  }\n  $(\"gmine\").hidden = !s.isMine; $(\"gvoted\").textContent = votedText(s);\n  $(\"gopts\").replaceChildren(...s.authors.filter(p => p !== s.me).map(pid => {\n    const b = document.createElement(\"button\"); b.className = \"alt\" + (s.myVote === pid ? \" sel\" : \"\"); b.textContent = nameOf(pid);\n    b.setAttribute(\"aria-pressed\", s.myVote === pid); b.onclick = () => send({ t: \"pick\", pid }); return b;\n  }));\n}\nfunction renderW(s) {\n  if (s.phase === \"lobby\") return lobby(s);\n  show(\"gameW\"); $(\"wn\").textContent = s.round;\n  const res = s.phase === \"result\";\n  $(\"wvote\").hidden = res; $(\"wres\").hidden = !res;\n  for (const v of [0, 1]) {\n    const b = $(\"w\" + v); b.textContent = s.pair[v]; b.disabled = res;\n    b.className = \"alt ab\" + (s.myVote === v ? \" sel\" : \"\"); b.setAttribute(\"aria-pressed\", s.myVote === v);\n    if (res) { const n = document.createElement(\"small\"); n.textContent = `${s.sides[v].length}: ${s.sides[v].map(nameOf).join(\", \") || \"nessuno\"}`; b.append(n); }\n  }\n  $(\"wvoted\").textContent = votedText(s);\n  if (res) {\n    $(\"wout\").textContent = s.lose != null ? `Pegno per: ${s.sides[s.lose].map(nameOf).join(\", \")}` : !s.voted ? \"Nessun voto.\" : s.sides[0].length && s.sides[1].length ? \"Parità: nessun pegno.\" : \"Tutti d'accordo: nessun pegno.\";\n    ranking($(\"wrank\"), s);\n  }\n}\nfunction renderP(s) {\n  $(\"askN\").textContent = s.custom ? `Domande vostre: ${s.custom}` : \"\";\n  if (s.phase === \"lobby\") { show(\"lobbyP\"); return list($(\"ppl\"), s.players.map(p => [label(p), p.on])); }\n  const q = `Chi è il più probabile a… ${s.q}?`;\n  if (s.phase === \"vote\") {\n    show(\"voteP\"); $(\"pn\").textContent = s.round; $(\"pq\").textContent = q;\n    $(\"pvoted\").textContent = (s.playing ? \"\" : \"Voti dalla prossima domanda. \") + `Hanno votato in ${s.voted} su ${s.inn.length}.`;\n    $(\"popts\").replaceChildren(...(s.playing ? s.inn : []).map(pid => {\n      const b = document.createElement(\"button\"); b.className = \"alt\" + (s.myVote === pid ? \" sel\" : \"\"); b.textContent = nameOf(pid) + (pid === s.me ? \" (tu)\" : \"\");\n      b.setAttribute(\"aria-pressed\", s.myVote === pid); b.onclick = () => send({ t: \"pick\", pid }); return b;\n    }));\n    return;\n  }\n  show(\"resP\"); $(\"prq\").textContent = q;\n  $(\"ptop\").textContent = s.top.length ? s.top.map(nameOf).join(\" e \") + \"!\" : \"Nessun voto\";\n  list($(\"ptally\"), Object.entries(s.tally).sort((a, b) => b[1] - a[1]).map(([p, n]) => [`${nameOf(+p)}: ${n} ${n === 1 ? \"voto\" : \"voti\"}`, true]));\n  list($(\"prank\"), s.players.filter(p => p.pts).sort((a, b) => b.pts - a.pts).map(p => [`${p.name}: ${p.pts}`, p.on]));\n}\nfunction renderM(s) {\n  if (s.phase === \"lobby\") {\n    show(\"lobbyM\");\n    for (const t of [0, 1]) list($(\"t\" + t), s.players.filter(p => p.team === t).map(p => [label(p) + (p.ready ? \" ✓\" : \"\"), p.on]));\n    $(\"bWords\").textContent = s.words.length ? \"Consegnati ✓ Aggiorna\" : \"Consegna\";\n    $(\"slips\").textContent = s.slips;\n    return;\n  }\n  const pre = s.phase === \"end\" ? \"e\" : \"s\";\n  for (const t of [0, 1]) { $(pre + t).querySelector(\"b\").textContent = s.score[t]; $(pre + t).className = (s.phase === \"end\" ? s.score[t] >= s.score[1 - t] : s.turnTeam === t) ? \"now\" : \"\"; }\n  if (s.phase === \"end\") {\n    show(\"endM\");\n    $(\"winner\").textContent = s.score[0] === s.score[1] ? \"Pareggio!\" : `Vincono i ${TEAM[s.score[0] > s.score[1] ? 0 : 1]}!`;\n    $$(\"#fWords input\").forEach(i => { i.value = \"\"; });\n    return;\n  }\n  show(\"gameM\");\n  const mine = s.giver === s.me, play = s.phase === \"play\";\n  $(\"mN\").textContent = `Manche ${s.manche} di 3.`; $(\"mR\").textContent = RULES[s.manche - 1];\n  $(\"left\").textContent = s.left === 1 ? \"Resta 1 bigliettino\" : `Restano ${s.left} bigliettini`;\n  $(\"ready\").hidden = play; $(\"playM\").hidden = !play;\n  if (play) {\n    const team = s.players.find(p => p.pid === s.me).team === s.turnTeam;\n    $(\"word\").textContent = mine ? s.word : `${nameOf(s.giver)} dà gli indizi\\n${team ? \"Indovina!\" : \"Tocca agli avversari\"}`;\n    $(\"acts\").hidden = !mine; $(\"bPass\").disabled = s.left < 2; $(\"bOk\").disabled = false; tick();\n  } else {\n    $(\"who\").textContent = mine ? \"Tocca a te!\\nPrendi il telefono e parti\" : `Tocca a ${nameOf(s.giver)}\\n(${TEAM[s.turnTeam]})`;\n    $(\"bGo\").hidden = !mine;\n    $(\"last\").textContent = s.last ? `Turno di ${s.last.name}: ${s.last.words.length ? s.last.words.join(\", \") : \"nessuna parola indovinata\"}` : \"\";\n  }\n}\nfunction tick() {\n  if (st?.phase !== \"play\") return;\n  const n = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));\n  $(\"time\").textContent = n; $(\"time\").className = n <= 10 ? \"low\" : \"\";\n}\nsetInterval(tick, 200);\n\nlet held = false;\nconst COVER = \"Tieni premuto\\nper vedere\";\nfunction card() {\n  const r = st?.role;\n  $(\"card\").textContent = !st?.playing ? \"Giochi dal prossimo giro\" : !held ? COVER : r.imp ? `Sei l'impostore!\\nCategoria: ${r.cat}` : r.word;\n}\nfunction renderI(s) {\n  if (s.phase === \"lobby\") {\n    show(\"lobbyI\"); list($(\"pl\"), s.players.map(p => [label(p), p.on]));\n    if (document.activeElement !== $(\"k\")) $(\"k\").value = s.k;\n    return;\n  }\n  if (s.phase === \"result\") {\n    show(\"resI\");\n    const names = s.imp.map(nameOf).join(\", \");\n    $(\"res\").textContent = s.caught ? \"Impostore smascherato!\" : s.imp.length > 1 ? \"Vincono gli impostori!\" : \"Vince l'impostore!\";\n    $(\"resD\").textContent = `Parola: ${s.word}. ${s.imp.length > 1 ? \"Impostori\" : \"Impostore\"}: ${names}. ${s.out == null ? \"Nessuno eliminato: voti in parità.\" : `Il più votato: ${nameOf(s.out)}, con ${s.tally[s.out]} voti.`}`;\n    list($(\"rank\"), [...s.players].sort((a, b) => b.pts - a.pts).map(p => [`${p.name}: ${p.pts}`, p.on]));\n    return;\n  }\n  show(\"gameI\"); $(\"rn\").textContent = s.round; card();\n  $(\"talk\").hidden = s.phase !== \"talk\"; $(\"vote\").hidden = s.phase !== \"vote\";\n  $(\"first\").textContent = `Comincia ${nameOf(s.first)}.`;\n  $(\"voted\").textContent = `Hanno votato in ${s.voted} su ${s.inn.length}.`;\n  if (s.phase === \"vote\") $(\"opts\").replaceChildren(...(s.playing ? s.inn.filter(p => p !== s.me) : []).map(pid => {\n    const b = document.createElement(\"button\"); b.className = \"alt\" + (s.myVote === pid ? \" sel\" : \"\"); b.textContent = nameOf(pid);\n    b.setAttribute(\"aria-pressed\", s.myVote === pid); b.onclick = () => send({ t: \"pick\", pid }); return b;\n  }));\n}\n\nconst hold = v => { if (held !== v) { held = v; card(); } };\n$(\"card\").onpointerdown = () => hold(true);\nfor (const e of [\"pointerup\", \"pointercancel\", \"pointerleave\", \"blur\", \"keyup\"]) $(\"card\").addEventListener(e, () => hold(false));\n$(\"card\").onkeydown = e => { if (e.key === \" \" || e.key === \"Enter\") { e.preventDefault(); hold(true); } };\n$(\"card\").oncontextmenu = e => e.preventDefault();\n$(\"bOk\").onclick = () => { $(\"bOk\").disabled = true; send({ t: \"ok\", seq: st.seq }); };\n$(\"bPass\").onclick = () => { $(\"bPass\").disabled = true; send({ t: \"pass\", seq: st.seq }); };\n$$(\"[data-s]\").forEach(b => { b.onclick = () => send({ t: b.dataset.s }); });\n$(\"k\").onchange = e => { send({ t: \"k\", k: +e.target.value }); e.target.blur(); };\n$(\"fWords\").onsubmit = e => { e.preventDefault(); send({ t: \"words\", words: [...$$(\"#fWords input\")].map(i => i.value) }); document.activeElement?.blur(); };\n$(\"fAsk\").onsubmit = e => { e.preventDefault(); const q = $(\"ask\").value.trim(); if (!q) return; send({ t: \"ask\", q }); $(\"ask\").value = \"\"; };\n$(\"fAns\").onsubmit = e => { e.preventDefault(); send({ t: \"answer\", a: $(\"ans\").value }); document.activeElement?.blur(); };\nfor (const v of [0, 1]) $(\"w\" + v).onclick = () => send({ t: \"ab\", v });\n$(\"bIdea\").onclick = () => { const l = [...IDEAS]; $$(\"#fWords input\").forEach(i => { const w = l.splice(Math.random() * l.length | 0, 1)[0]; if (!i.value.trim()) i.value = w; }); };\n$(\"bJoin\").onclick = () => enter($(\"join\").value.trim().toUpperCase());\n$$(\"[data-new]\").forEach(b => { b.onclick = async () => {\n  if (!$(\"name\").value.trim()) return enter(\"\");\n  b.disabled = true;\n  try { const r = await fetch(\"/api/new?game=\" + b.dataset.new, { method: \"POST\" }); if (!r.ok) throw 0; enter((await r.json()).code); }\n  catch { error(\"Non riesco a creare la stanza. Riprova.\"); }\n  b.disabled = false;\n}; });\n$$(\".share\").forEach(b => { b.onclick = async () => {\n  const url = `${location.origin}/#${room}`;\n  try { if (navigator.share) await navigator.share({ title: \"Giochi di Capodanno\", text: `Entra nella stanza ${room}`, url }); else { await navigator.clipboard.writeText(url); b.textContent = \"Link copiato\"; } } catch {}\n}; });\n$(\"bLeave\").onclick = leave;\n\n$(\"name\").value = store.get(\"name\") || \"\";\nconst h = location.hash.slice(1).toUpperCase();\nif (/^[A-Z]{4}$/.test(h)) $(\"join\").value = h;\nif ($(\"name\").value && store.get(\"room\") && (!h || h === store.get(\"room\"))) enter(store.get(\"room\"));\n</script>\n</body>\n</html>\n";
