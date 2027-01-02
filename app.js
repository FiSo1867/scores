'use strict';

/* ---------- small helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ALL = [0, 1, 2, 3];
const sum = a => a.reduce((x, y) => x + y, 0);
const isInt = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
const PATHS = {
  h: 'M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.6A5 5 0 0 1 22 8c0 4-3 7.5-10 13z',
  s: 'M12 2C6 7.5 3 10.500 3 14a4.500 4.500 0 0 0 7.800 3C10.600 19 10 20.500 8.500 22h7c-1.500-1.500-2.100-3-2.300-5A4.500 4.500 0 0 0 21 14c0-3.500-3-6.500-9-12z',
  d: 'M12 1.500 20 12l-8 10.500L4 12z'
};
PATHS.c = 'M12 2a4.800 4.800 0 0 0-4.300 6.900A4.800 4.800 0 1 0 10.700 16c-.2 2.300-.9 4.300-2.200 6h7c-1.300-1.700-2-3.700-2.200-6a4.800 4.800 0 1 0 3-7.100A4.800 4.800 0 0 0 12 2z';
PATHS.j = 'M5 17.500C5 12.500 4.200 10.500 1.800 10.800 3.500 6.800 8 6.500 9.500 10 10 6 12.800 3.600 16 4.600 14.500 6 14.500 8 15 10 17 7 21.500 7.500 22.400 12 20 11.200 19 13 19 17.500zM4.800 19h14.400v2.500H4.800zM.2 12a1.700 1.700 0 1 0 3.400 0 1.700 1.700 0 1 0-3.400 0zM15 5a1.700 1.700 0 1 0 3.400 0A1.700 1.700 0 1 0 15 5zM20.500 13.200a1.700 1.700 0 1 0 3.400 0 1.700 1.700 0 1 0-3.400 0z';
const suit = k => `<svg class="suit" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[k]}"/></svg>`;
// Shiny version, used next to letters and numbers. The colors are in index.html.
const gem = k => `<svg class="suit gem" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[k]}" fill="url(#${'hd'.includes(k) ? 'shineRed' : 'shineBlack'})"/></svg>`;
const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  pen: '<svg class="pen" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  back: line('<path d="M15 5l-7 7 7 7"/>'),
  brush: line('<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.600-2.200-.5-1.500.4-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><path d="M7.500 12v.01M10 7.800v.01M15 7.800v.01"/>'),
  more: line('<path d="M12 5v.01M12 12v.01M12 19v.01"/>'),
  bin: line('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>'),
  gear: line('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.8 1.17V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>')
};
const face = (txt, k) => `<div class="card ${'sc'.includes(k) ? '' : 'red'}"><span class="corner">${txt}${suit(k)}</span><span class="pip">${suit(k)}</span></div>`;
const FAN = {
  leekha: face('A', 'h') + face('10', 'd') + face('Q', 's'),
  trix: face('10', 'd') + face('Q', 's') + face('K', 'h'),
  14: face('A', 's') + face('K', 's') + `<div class="card red joker"><span class="corner">${suit('j')}</span><span class="pip">${suit('j')}</span><span class="word">JOKER</span></div>`
};
const NAMES = { leekha: 'Leekha', 14: '14', trix: 'Trix' };
const gameName = g => NAMES[g.type];

/* ---------- scoring rules ---------- */
function points(g, r) {
  if (g.type === 'trix') return trixPoints(g, r);
  if (g.type === 'leekha') return r.p ? ALL.map(i => r.p[i] || 0) : ALL.map(i => r.h[i] + (r.q === i ? 13 : 0) + (r.d === i ? 10 : 0));
  return ALL.map(i => i === r.w ? -r.v / 5 : r.down[i] === null ? r.v : Math.ceil(r.down[i] * r.v / 100));
}
const WIN_BONUS = 100; // 14 only: taken off for every round won, once round 9 is over
const wins = g => ALL.map(i => g.rounds.filter(r => r.w === i).length);
const played = g => g.rounds.reduce((t, r) => points(g, r).map((p, i) => p + t[i]), [0, 0, 0, 0]);
const totals = g => g.type === 'trix' ? trixTotals(g) : g.type === '14' && g.rounds.length >= 9 ? played(g).map((p, i) => p - WIN_BONUS * wins(g)[i]) : played(g);
const team = i => i < 2 ? 0 : 1;

/* ---------- Trix ----------
   A "side" is a team when playing in teams, or one player when not.
   Every kingdom has the same games, each played once: d diamonds, q queens, h king of hearts,
   c collection, t trix. Complex: x is the first four together. Highest total wins. */
const KIND = { d: ['Diamonds', '−10 each'], q: ['Queens', '−25 each'], h: ['King of Hearts', '−75'], c: ['Collection', '−15 each'], x: ['Complex', 'All four together'], t: ['Trix', '+200 to +50'] };
const PARTS = { d: ['d'], q: ['q'], h: ['h'], c: ['c'], x: ['h', 'q', 'd', 'c'], t: ['t'] };
const PICS = { d: [['10', 'd']], q: [['Q', 's']], h: [['K', 'h']], c: [['9', 'c'], ['7', 'h'], ['A', 's']], x: [['10', 'd'], ['Q', 's'], ['K', 'h']], t: [['J', 'c']] };
const pics = k => `<span class="pics" aria-hidden="true">${PICS[k].map(c => face(...c)).join('')}</span>`;
const PLACE = [200, 150, 100, 50], EACH = { d: 10, c: 15 }, EAT = { q: 25, h: 75 };
const QUEENS = ['s', 'h', 'd', 'c'];
const kinds = g => g.complex ? ['x', 't'] : ['d', 'q', 'h', 'c', 't'];
const sides = g => g.teams ? [0, 1] : ALL;
const sideOf = (g, i) => g.teams ? team(i) : i;
const sideName = (g, s) => g.teams ? `${g.players[s * 2]} & ${g.players[s * 2 + 1]}` : g.players[s];
const kingdomAt = g => Math.floor(g.rounds.length / kinds(g).length);
const inKingdom = g => g.rounds.slice(kingdomAt(g) * kinds(g).length);
const kindsLeft = g => kinds(g).filter(k => !inKingdom(g).some(r => r.k === k));
const trixOver = g => g.rounds.length >= 4 * kinds(g).length;

function trixPoints(g, r) {
  const p = sides(g).map(() => 0);
  for (const part of PARTS[r.k]) {
    if (part === 't') r.t.forEach((i, n) => { p[sideOf(g, i)] += PLACE[n]; });
    else if (EACH[part]) r[part].forEach((n, s) => { p[s] -= n * EACH[part]; });
    else r[part].forEach(e => {
      if (e.w === null) return;
      p[e.w] -= EAT[part] * (e.x ? 2 : 1);
      if (e.x && g.teams) p[1 - e.w] += EAT[part];
      else if (e.x && e.p !== null && e.p >= 0) p[e.p] += EAT[part];
    });
  }
  return p;
}
const trixTotals = g => g.rounds.reduce((t, r) => trixPoints(g, r).map((p, i) => p + t[i]), sides(g).map(() => 0));
// The most one side can still gain on another in each game, with everything doubled.
const swing = (g, k) => ({ d: 130, q: 4 * 75, h: 225, c: 195, x: 130 + 4 * 75 + 225 + 195, t: g.teams ? 200 : 150 }[k]);
function canStillGain(g) {
  if (trixOver(g)) return 0;
  const all = sum(kinds(g).map(k => swing(g, k)));
  return sum(kindsLeft(g).map(k => swing(g, k))) + (3 - kingdomAt(g)) * all;
}
// The side nobody can catch any more (not even for a tie), or null.
function sureWinner(g) {
  const t = trixTotals(g), top = Math.max(...t), s = t.indexOf(top), second = Math.max(...t.filter((_, i) => i !== s));
  return top - second > canStillGain(g) ? { s, lead: top - second, left: canStillGain(g) } : null;
}
function trixResult(g, t) {
  if (!trixOver(g) && !(g.ended && sureWinner(g))) return null;
  const high = Math.max(...t), low = Math.min(...t), all = sides(g);
  const win = all.filter(s => t[s] === high), lose = high === low ? [] : all.filter(s => t[s] === low);
  const join = a => a.map(s => sideName(g, s)).join(' & ');
  return { win, lose, won: high === low ? "It's a tie" : win.length > 1 ? `${join(win)} tied for first` : `${join(win)} won`,
    lost: lose.length ? `${join(lose)} ${g.teams ? 'lost' : 'came last'}` : '', sub: trixOver(g) ? 'All 4 kingdoms are played' : 'Ended early. No one could catch up.' };
}
const eaten = () => ({ w: null, x: false, p: null });
const blank = (g, o, k) => ({ o, k, d: sides(g).map(() => 0), c: sides(g).map(() => 0), q: QUEENS.map(eaten), h: [eaten()], t: [] });
const ownersUsed = g => [...new Set(g.rounds.slice(0, kingdomAt(g) * kinds(g).length).map(r => r.o))];
function trixDraft(g) {
  let o = 0; // the first player starts Kingdom 1; "Change player" can change it
  const now = inKingdom(g), left = trixOver(g) ? [] : kindsLeft(g);
  if (now.length) o = now[0].o;
  else if (g.rounds.length && !trixOver(g)) {
    const around = g.teams ? [0, 2, 1, 3] : ALL, used = ownersUsed(g); // partners sit across from each other
    const at = around.indexOf(g.rounds[g.rounds.length - 1].o);
    o = [1, 2, 3].map(n => around[(at + n) % 4]).find(i => !used.includes(i));
  }
  return blank(g, o, left.length === 1 ? left[0] : null);
}
const eatDone = (g, e) => e.w !== null && (!e.x || g.teams || e.p !== null);
const partDone = (g, r, part) => part === 't' ? r.t.length === 4 : EACH[part] ? sum(r[part]) === 13 : r[part].every(e => eatDone(g, e));
const trixReady = (g, r = current(g)) => r.o !== null && !!r.k && PARTS[r.k].every(p => partDone(g, r, p));

function cleanTrixRound(g, r, draft) {
  if (!r || typeof r !== 'object') return null;
  const n = sides(g).length, counts = a => Array.isArray(a) && a.length === n && a.every(x => isInt(x, 0, 13)) && sum(a) <= 13;
  const eats = (a, len) => Array.isArray(a) && a.length === len && a.every(e => e && typeof e.x === 'boolean' && (e.w === null || isInt(e.w, 0, n - 1)) && (e.p === null || (isInt(e.p, -1, n - 1) && e.x && e.p !== e.w)));
  if (!okSeat(r.o) || !(r.k === null || kinds(g).includes(r.k))) return null;
  if (!draft && (r.o === null || r.k === null)) return null;
  const ok = { d: counts, c: counts, q: a => eats(a, 4), h: a => eats(a, 1), t: a => Array.isArray(a) && a.length <= 4 && a.every(i => isInt(i, 0, 3)) && new Set(a).size === a.length };
  const copyEats = a => a.map(e => ({ w: e.w, x: e.x, p: e.p }));
  const copy = { d: a => [...a], c: a => [...a], t: a => [...a], q: copyEats, h: copyEats };
  const out = draft ? blank(g, r.o, r.k) : { o: r.o, k: r.k };
  for (const part of draft ? Object.keys(ok) : PARTS[r.k]) {
    if (!ok[part](r[part])) { if (draft) continue; return null; }
    if (!draft && !partDone(g, r, part)) return null;
    out[part] = copy[part](r[part]);
  }
  return out;
}
function cleanTrix(g) {
  const out = { id: g.id, type: 'trix', created: g.created, players: g.players.map(p => p.trim().slice(0, 14)), teams: !!g.teams, complex: !!g.complex, limit: null, rounds: [], told: !!g.told, ended: !!g.ended };
  if (g.rounds.length > 4 * kinds(out).length) return null;
  for (const raw of g.rounds) {
    const r = cleanTrixRound(out, raw), now = inKingdom(out);
    // each game once per kingdom, one owner per kingdom, one kingdom per player
    if (!r || !kindsLeft(out).includes(r.k) || (now.length ? now[0].o !== r.o : ownersUsed(out).includes(r.o))) return null;
    out.rounds.push(r);
  }
  const fresh = trixDraft(out), d = cleanTrixRound(out, g.draft, true);
  out.draft = d && d.o !== null && !trixOver(out) && (d.k === null ? fresh.k === null : kindsLeft(out).includes(d.k)) &&
    (inKingdom(out).length ? d.o === fresh.o : !ownersUsed(out).includes(d.o)) ? d : fresh;
  return out;
}

function result(g) {
  const t = totals(g);
  if (g.type === 'trix') return trixResult(g, t);
  const join = a => a.map(i => g.players[i]).join(' & ');
  if (g.type === '14') {
    if (g.rounds.length < 9) return null;
    const low = Math.min(...t), w = ALL.filter(i => t[i] === low);
    const top = Math.max(...t), l = top === low ? [] : ALL.filter(i => t[i] === top);
    return { win: w, lose: l, won: `${join(w)} won`, lost: l.length ? `${join(l)} came last` : '', sub: 'Each round won takes 100 off at the end' };
  }
  const top = Math.max(...t);
  if (top < g.limit) return null;
  const high = ALL.filter(i => t[i] === top);
  if (g.teams) {
    if (new Set(high.map(team)).size > 1) return null;
    const lose = ALL.filter(i => team(i) === team(high[0]));
    const win = ALL.filter(i => !lose.includes(i));
    return { lose, win, won: `${join(win)} won`, lost: `${join(lose)} lost`, sub: `${g.players[high[0]]} has the highest score: ${top}` };
  }
  if (high.length > 1) return null;
  const low = Math.min(...t);
  const win = ALL.filter(i => t[i] === low);
  return { lose: high, win, won: `${join(win)} had the lowest score`, lost: `${join(high)} lost`, sub: `Lowest ${low}, highest ${top}` };
}
// Leekha: p[i] = how much player i ate (null = no number yet), at = whose list is open.
// Rounds saved before this have h, q and d (hearts, queen, 10) instead. They stay like that until they are changed.
const ROUND = 36;
const given = r => sum(r.p.map(n => n || 0));
const leekhaDone = r => r.p.every(n => n !== null) && given(r) === ROUND;
// The round on the screen: an old one being fixed, or the one being played.
const current = g => view.edit ? view.edit.r : g.draft;
// A round the way it is saved, or null while something is missing.
const asSaved = (g, r) => g.type === 'trix' ? cleanTrixRound(g, r) : cleanRound(g.type, r);
const roundName = (g, n) => g.type === 'trix' ? `Kingdom ${Math.floor(n / kinds(g).length) + 1} · ${esc(g.players[g.rounds[n].o])}` : `Round ${n + 1}`;
const fixBar = g => view.edit ? `<div class="lhead"><b>${roundName(g, view.edit.n)}</b><button data-act="rcancel">Cancel</button></div>` : '';
const newDraft = type => type === 'leekha' ? { p: [null, null, null, null], at: null } : { w: null, v: null, down: [null, null, null, null], ok: [false, false, false, false] };

/* ---------- saved data (phone only) ---------- */
const KEY = 'cardscore.v1';
const okSeat = n => n === null || isInt(n, 0, 3);

function cleanRound(type, r, draft) {
  if (!r || typeof r !== 'object') return null;
  if (type === 'leekha' && Array.isArray(r.p)) {
    if (r.p.length !== 4 || !r.p.every(n => isInt(n, 0, ROUND) || (draft && n === null))) return null;
    if (!draft) return leekhaDone(r) ? { p: [...r.p] } : null;
    return { p: [...r.p], at: isInt(r.at, 0, 3) ? r.at : null };
  }
  if (type === 'leekha') {
    if (!Array.isArray(r.h) || r.h.length !== 4 || !r.h.every(n => isInt(n, 0, 13)) || sum(r.h) > 13 || !okSeat(r.q) || !okSeat(r.d)) return null;
    if (!draft && (sum(r.h) !== 13 || r.q === null || r.d === null)) return null;
    const out = { h: [...r.h], q: r.q, d: r.d };
    if (!draft) return out;
    // a round that was half filled in the old way: keep the players whose number is certain
    const whole = sum(r.h) === 13, sure = r.q !== null && r.d !== null, pts = ALL.map(i => r.h[i] + (r.q === i ? 13 : 0) + (r.d === i ? 10 : 0));
    return { p: ALL.map(i => sure && (whole || (Array.isArray(r.ok) && r.ok[i] === true)) ? pts[i] : null), at: null };
  }
  if (!okSeat(r.w) || ![null, 100, 150, 200].includes(r.v) || !Array.isArray(r.down) || r.down.length !== 4 || !r.down.every(n => n === null || isInt(n, 0, 999))) return null;
  if (!draft && (r.w === null || r.v === null)) return null;
  if (!draft) return { w: r.w, v: r.v, down: [...r.down] };
  // ok[i] = the user has answered "down or not" for player i. 0 is not a valid count.
  const down = r.down.map(n => n || null);
  return { w: r.w, v: r.v, down, ok: ALL.map(i => down[i] !== null || (r.down[i] === null && Array.isArray(r.ok) && r.ok[i] === true)) };
}
function cleanGame(g) {
  if (!g || !['leekha', '14', 'trix'].includes(g.type) || typeof g.id !== 'string' || !Number.isFinite(g.created)) return null;
  if (!Array.isArray(g.players) || g.players.length !== 4 || !g.players.every(p => typeof p === 'string' && p.trim())) return null;
  if (g.type === 'leekha' && ![101, 151, 201].includes(g.limit)) return null;
  if (!Array.isArray(g.rounds)) return null;
  if (g.type === 'trix') return cleanTrix(g);
  const rounds = g.rounds.map(r => cleanRound(g.type, r));
  if (rounds.includes(null) || (g.type === '14' && rounds.length > 9)) return null;
  return {
    id: g.id, type: g.type, created: g.created, players: g.players.map(p => p.trim().slice(0, 14)),
    teams: g.type === 'leekha' && !!g.teams, limit: g.type === 'leekha' ? g.limit : null,
    rounds, draft: cleanRound(g.type, g.draft, true) || newDraft(g.type)
  };
}
const LOOKS = {
  color: { felt: ['Green', '#0c3b29'], night: ['Night', '#0e1311'], navy: ['Midnight', '#0d1230'], wine: ['Wine', '#2b0f1d'], ivory: ['Ivory', '#1c5a40'],
    gold: ['Gold', '#0c0b09'], purple: ['Purple', '#1d1038'], cherry: ['Cherry', '#5c0f1a'], sky: ['Sky', '#174a94'], rose: ['Rose', '#8f1c46'], mono: ['B & W', '#000000'], smono: ['Soft B&W', '#202123'], bgreen: ['Black & green', '#0e0f0f'] },
  btn: { chunky: ['3D'], soft: ['Soft'], shiny: ['Shiny'], pill: ['Outline'], neon: ['Glow'], retro: ['Retro'], square: ['Square'], bubble: ['Bubble'], black: ['Black & green'] },
  cards: { mono: ['White'], classic: ['Classic'], dark: ['Black'], bold: ['Bold'], royal: ['Royal'], pastel: ['Pastel'], match: ['Matching'] }
};
const BEST = { color: 'gold', btn: 'chunky', cards: 'mono' };
const cleanLook = l => {
  const look = Object.fromEntries(Object.keys(LOOKS).map(k => [k, l && Object.hasOwn(LOOKS[k], l[k]) ? l[k] : BEST[k]]));
  if (!l || l.set !== 2) look.cards = BEST.cards; // the white cards are new: switch to them once, they can still be changed
  return { ...look, set: 2 };
};
function applyLook() {
  for (const k of Object.keys(LOOKS)) document.documentElement.dataset[k] = db.look[k];
  $('meta[name=theme-color]').content = LOOKS.color[db.look.color][1];
}
const cleanNames = a => {
  const seen = new Set();
  return (Array.isArray(a) ? a : []).filter(n => typeof n === 'string').map(n => n.trim().slice(0, 14))
    .filter(n => n && !seen.has(n.toLowerCase()) && seen.add(n.toLowerCase())).slice(0, 30);
};
const MAX_TRASH = 30;
function cleanDb(d) {
  return {
    trash: (Array.isArray(d.trash) ? d.trash : []).map(g => {
      const c = cleanGame(g);
      return c && { ...c, deleted: Number.isFinite(g.deleted) ? g.deleted : Date.now() };
    }).filter(Boolean).slice(0, MAX_TRASH),
    pinned: cleanNames(d.pinned),
    look: cleanLook(d.look),
    games: (Array.isArray(d.games) ? d.games : []).map(cleanGame).filter(Boolean),
    names: cleanNames(d.names)
  };
}
function load() {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
    if (raw) return cleanDb(JSON.parse(raw));
  } catch (e) {
    try { if (raw) localStorage.setItem(KEY + '.broken', raw); } catch (_) { }
  }
  return { games: [], trash: [], names: [], pinned: [], look: cleanLook() };
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch (e) { toast('Could not save. Your phone storage may be full.'); }
}

let db = load();
let view = { name: db.games.length ? 'home' : 'pick', tab: 'active' };
let setup = null, pad = null;
const game = () => db.games.find(g => g.id === view.id);

/* ---------- screens ---------- */
const headBar = (title, sub, left, right) => `<header>${left || '<span></span>'}<div class="title"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${right || '<span></span>'}</header>`;
const btn = (act, icon, label) => `<button class="icon-btn" data-act="${act}" aria-label="${label}">${icon}</button>`;
const press = on => `aria-pressed="${!!on}"`;

const screens = {
  design() {
    const pick = (k, body) => Object.entries(LOOKS[k]).map(([v, [name]]) => `<button class="look" data-act="look" data-k="${k}" data-v="${v}" ${press(db.look[k] === v)}>${body(v)}<span>${name}</span></button>`).join('');
    const sample = ['42', '17', '88', '31'];
    return headBar('Design', 'Tap to try', btn('home', ICON.back, 'Back')) + `<main>
      <section class="board try" aria-hidden="true"><div class="cols">${ALL.map(i => `<div class="p ${i === 1 ? 'win' : i === 2 ? 'lose' : ''}"><div class="n">${esc(db.names[i] || 'Player ' + (i + 1))}</div><div class="s">${sample[i]}</div><div class="bar"><i class="${i === 2 ? 'hot' : ''}" style="width:${sample[i]}%"></i></div></div>`).join('')}</div></section>
      <p class="label">Colors</p><div class="looks five">${pick('color', v => `<i class="swatch" data-color="${v}"><b></b></i>`)}</div>
      <p class="label">Buttons</p><div class="looks two">${pick('btn', v => `<i class="btns" data-color="${db.look.color}" data-btn="${v}"><b class="fake on">100</b><b class="fake">150</b></i>`)}</div>
      <p class="label">Cards</p><div class="looks">${pick('cards', v => `<i class="minis" data-cards="${v}"><b class="card red"><span class="pip">${suit('h')}</span></b><b class="card"><span class="pip">${suit('s')}</span></b></i>`)}</div>
      </main><footer><button class="primary" data-act="home">Use this design</button></footer>`;
  },

  trash() {
    return headBar('Deleted games', '', btn('settings', ICON.back, 'Back to settings')) + `<main>
      ${db.trash.length ? `<p class="swipe-hint">The last ${MAX_TRASH} games you delete stay here</p><div class="list">${db.trash.map(g => `<div class="trashed">${gameCard(g, true)}<div class="backup"><button class="primary" data-act="restore" data-id="${esc(g.id)}">Bring back</button><button class="secondary danger" data-act="askforever" data-id="${esc(g.id)}">Delete forever</button></div></div>`).join('')}</div>`
        : '<p class="empty">Nothing here. Games you delete will show up here.</p>'}
      </main><footer><button class="primary" data-act="settings">Done</button></footer>`;
  },

  settings() {
    return headBar('Settings', '', btn('home', ICON.back, 'Back')) + `<main>
      <p class="label">Players who are always there</p><div class="chips pins">${db.pinned.map(n => `<button data-act="unpin" data-v="${esc(n)}" aria-label="Remove ${esc(n)}">${esc(n)} <span aria-hidden="true">✕</span></button>`).join('')}</div>
      <div class="pinrow"><input id="pinBox" aria-label="Names to add" placeholder="Name, name, name" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done"><button class="secondary" data-act="pin">Add</button></div>
      <p class="label">Backup</p><p class="note">Your games are saved only on this phone.</p><div class="backup"><button class="secondary" data-act="export">Export</button><button class="secondary" data-act="import">Import</button></div>
      <p class="label">Deleted games</p><button class="secondary" data-act="trash">${db.trash.length ? `See deleted games (${db.trash.length})` : 'No deleted games'}</button>
      </main><footer><button class="primary" data-act="home">Done</button></footer>`;
  },

  pick() {
    return headBar('Scores', '', db.games.length ? btn('home', ICON.back, 'Back') : btn('design', ICON.brush, 'Change design'), btn('settings', ICON.gear, 'Settings')) +
      `<main><p class="prompt">What are you playing?</p><div class="pick">
      <button data-act="choose" data-v="leekha"><strong>Leekha</strong><span class="sub">4 players, solo or teams</span><div class="fan" aria-hidden="true">${FAN.leekha}</div></button>
      <button data-act="choose" data-v="14"><strong>14</strong><span class="sub">4 players, 9 rounds</span><div class="fan" aria-hidden="true">${FAN[14]}</div></button>
      <button data-act="choose" data-v="trix"><strong>Trix</strong><span class="sub">4 players, 4 kingdoms</span><div class="fan" aria-hidden="true">${FAN.trix}</div></button>
      </div></main>`;
  },

  setup() {
    const s = setup, L = s.type === 'leekha', T = s.type === 'trix';
    const input = i => `<input data-name="${i}" aria-label="Player ${i + 1}" placeholder="Player ${i + 1}" value="${esc(s.players[i])}" maxlength="14" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="${i < 3 ? 'next' : 'done'}">`;
    return headBar(NAMES[s.type], T ? '4 kingdoms' : L ? '4 players' : '9 rounds', btn('pick', ICON.back, 'Back')) + `<main>
      ${L || T ? `<p class="label">Playing in teams?</p><div class="seg"><button data-act="teams" data-v="" ${press(!s.teams)}>No teams</button><button data-act="teams" data-v="1" ${press(s.teams)}>Teams</button></div>` : ''}
      ${T ? `<p class="label">Complex?</p><div class="seg"><button data-act="complex" data-v="" ${press(!s.complex)}>Not complex</button><button data-act="complex" data-v="1" ${press(s.complex)}>Complex</button></div>
      <p class="note under">${s.complex ? '2 games each kingdom: the four together, then Trix' : '5 games each kingdom, one at a time'}</p>` : ''}
      ${L ? `<p class="label">Play until</p><div class="seg">${[101, 151, 201].map(n => `<button data-act="limit" data-v="${n}" ${press(s.limit === n)}>${n}</button>`).join('')}</div>` : ''}
      <div class="labelrow"><p class="label">Who is playing?</p><button data-act="clearnames">Clear names</button></div><div class="names">
      ${s.teams ? '<div class="team">Team A</div>' : ''}${input(0)}${input(1)}${s.teams ? '<div class="team">Team B</div>' : ''}${input(2)}${input(3)}</div>
      <div class="chips">${cleanNames([...db.pinned, ...db.names]).map(n => `<button data-act="chip" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div>
      </main><footer><p class="hint" id="hint"></p><button class="primary" id="start" data-act="start">Start game</button></footer>`;
  },

  home() {
    const active = db.games.filter(g => !result(g)), done = db.games.filter(result);
    const list = (view.tab === 'active' ? active : done).slice().sort((a, b) => b.created - a.created);
    return headBar('Scores', '', btn('design', ICON.brush, 'Change design'), btn('settings', ICON.gear, 'Settings')) + `<main>
      <div class="seg"><button data-act="tab" data-v="active" ${press(view.tab === 'active')}>Active (${active.length})</button><button data-act="tab" data-v="history" ${press(view.tab === 'history')}>History</button></div>
      ${list.length ? '<p class="swipe-hint">Swipe a game left or tap the bin to delete it</p>' : ''}
      ${list.length ? `<div class="list">${list.map(g => `<div class="swipe" data-id="${esc(g.id)}"><button class="del" data-act="delgame" data-id="${esc(g.id)}">Delete</button>${gameCard(g)}<button class="bin" data-act="delgame" data-id="${esc(g.id)}" aria-label="Delete this game">${ICON.bin}</button></div>`).join('')}</div>` : `<p class="empty">${view.tab === 'active' ? 'No game going on. Start one below.' : 'Finished games will show up here.'}</p>`}
      </main><footer><button class="primary" data-act="pick">New game</button></footer>`;
  },

  game() {
    const g = game(), over = result(g), res = view.edit ? null : over, n = g.rounds.length, L = g.type === 'leekha';
    if (g.type === 'trix') return trixScreen(g, res, over);
    const sub = g.type === '14' ? (over ? 'Finished' : `Round ${n + 1} of 9`) : `Up to ${g.limit}${over ? ' · Finished' : ` · Round ${n + 1}`}`;
    const t = totals(g);
    const tied = L && !res && !view.edit && Math.max(...t) >= g.limit;
    return headBar(gameName(g), sub, btn('home', ICON.back, 'Back to games'), btn('menu', ICON.more, 'Game options')) + `<main class="fit">
      ${g.type === '14' ? `<div class="bar9" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>` : ''}
      ${board(g, t, res)}
      ${tied ? '<p class="notice">Tied at the top. Keep playing until one is higher.</p>' : ''}
      ${res ? `<div class="result">${g.type === '14' ? '' : `<div class="fan" aria-hidden="true">${FAN.leekha}</div>`}${g.type === '14' ? `<h2 class="won">${esc(res.won)}</h2>${res.lost ? `<h2 class="lost">${esc(res.lost)}</h2>` : ''}` : `<h2 class="lost">${esc(res.lost)}</h2><h3>${esc(res.won)}</h3>`}<p>${esc(res.sub)}</p>${g.type === '14' ? ranking(g) : ''}</div>` : g.type === 'leekha' ? leekhaEntry(g) : entry14(g)}
      </main><footer>${res ? `<div class="stack"><button class="primary" data-act="rematch">Rematch</button><button class="secondary" data-act="home">All games</button></div>`
        : L && current(g).at !== null ? eatPad(g) : `<button class="primary" data-act="submit" ${ready(g) ? '' : 'disabled'}>${submitText(g)}</button>`}</footer>`;
  }
};

// End of a game of 14: everyone in order, with the 100 per win taken off.
function ranking(g) {
  const t = totals(g), before = played(g), w = wins(g), last = Math.max(...t), first = Math.min(...t);
  return `<table class="rank">${ALL.slice().sort((a, b) => t[a] - t[b]).map(i => {
    const place = t.filter(x => x < t[i]).length + 1, isLast = t[i] === last && last !== first;
    return `<tr class="${t[i] === first ? 'win' : isLast ? 'lose' : ''}"><td>${isLast ? 'Last' : ['1st', '2nd', '3rd', '4th'][place - 1]}</td><td class="n">${esc(g.players[i])}</td><td class="how">${before[i]}${w[i] ? ` − ${w[i] * WIN_BONUS}` : ''}</td><td class="s">${t[i]}</td></tr>`;
  }).join('')}</table>`;
}

const mark = (res, i) => !res ? '' : res.win.includes(i) ? 'win' : res.lose.includes(i) ? 'lose' : '';

function gameCard(g, still) {
  const t = totals(g), res = result(g);
  const date = new Date(g.created).toLocaleString([], { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const info = res ? 'Finished' : g.type === 'trix' ? `Kingdom ${kingdomAt(g) + 1} of 4` : g.type === '14' ? `Round ${g.rounds.length + 1} of 9` : `Up to ${g.limit}`;
  return `${still ? '<div class="game">' : `<button class="game" data-act="open" data-id="${esc(g.id)}">`}<div class="top"><div><b>${gameName(g)}</b><div class="date">${esc(date)}</div></div><span>${info}</span></div>
    <div class="mini ${g.type === 'trix' && g.teams ? 'two' : g.teams ? 'teams' : ''}">${t.map((_, i) => `<div class="${mark(res, i)}"><span class="n">${esc(g.type === 'trix' ? sideName(g, i) : g.players[i])}</span><span class="s">${t[i]}</span></div>`).join('')}</div>${res && res.lost ? `<div class="who-lost">${esc(res.lost)}</div>` : ''}${still ? '</div>' : '</button>'}`;
}

function board(g, t, res) {
  const w = wins(g);
  return `<section class="board b-${g.type}" aria-label="Scores"><div class="cols ${g.teams ? 'teams' : ''}">${ALL.map(i => {
    const pct = g.limit ? Math.min(100, t[i] / g.limit * 100) : 0;
    return `<div class="p ${mark(res, i)}">${g.type === '14' ? `<div class="wins">${w[i] ? 'Won ' + w[i] : ''}</div>` : ''}
      <div class="n">${esc(g.players[i])}</div><div class="s ${String(t[i]).length > 3 ? 'long' : ''}">${t[i]}</div>
      ${g.limit ? `<div class="bar"><i class="${pct >= 80 ? 'hot' : ''}" style="width:${pct}%"></i></div>` : ''}
      </div>`;
  }).join('')}</div>
  ${roundList(g)}</section>`;
}

// Every round, always on the board. Tapping one opens it to be fixed.
function roundList(g) {
  if (!g.rounds.length) return '<div style="height:10px"></div>';
  const X = g.type === 'trix', per = X ? kinds(g).length : 0;
  return `<div class="rlist">${g.rounds.map((r, n) => {
    const name = X ? { h: 'King', c: 'Collect' }[r.k] || KIND[r.k][0] : n + 1;
    return `${X && n % per === 0 ? `<div class="rking">${roundName(g, n)}</div>` : ''}<button class="rrow ${X ? g.teams ? 'x2' : 'x4' : ''} ${view.edit && view.edit.n === n ? 'fixing' : ''}" data-act="redit" data-n="${n}" aria-label="${X ? KIND[r.k][0] : 'Round ' + name}, tap to fix it"><i>${name}</i>${points(g, r).map(p => `<span class="${X ? p > 0 ? 'neg' : '' : p < 0 ? 'neg' : ''}">${g.type === 'leekha' ? p : plus(p)}</span>`).join('')}${ICON.pen}</button>`;
  }).join('')}</div>`;
}

function leekhaEntry(g) {
  const d = current(g), left = ROUND - given(d), n = view.edit ? view.edit.n : g.rounds.length;
  return `<div class="lhead"><b>Round ${n + 1}</b><span class="left ${left < 0 ? 'over' : left ? '' : 'full'}" role="status">${left < 0 ? `${-left} too many` : `${left} left of ${ROUND}`}</span>${view.edit ? '<button data-act="rcancel">Cancel</button>' : ''}</div>
    <div class="llist ${g.teams ? 'byteam' : ''}">${ALL.map(i => `<div class="lwrap" data-i="${i}"><div class="lall" aria-hidden="true"><span>All 36</span><span>All 36</span></div><div class="lrow ${d.at === i ? 'turn' : ''}"><button class="who1" data-act="lpick" data-i="${i}" aria-expanded="${d.at === i}" aria-label="${esc(g.players[i])}, ${d.p[i] === null ? 'no number yet' : d.p[i]}, tap to choose"><b>${esc(g.players[i])}</b><span class="num ${d.p[i] === null ? 'none' : ''}">${d.p[i] === null ? '–' : d.p[i]}</span></button></div></div>`).join('')}</div>`;
}

function entry14(g) {
  const d = current(g), pts = d.w !== null && d.v ? points(g, d) : null;
  return `${fixBar(g)}<p class="label">Who won this round?</p><div class="who">${ALL.map(i => `<button data-act="won" data-i="${i}" ${press(d.w === i)}>${esc(g.players[i])}</button>`).join('')}</div>
    ${d.w === null ? '' : `<p class="label">Won with</p><div class="seg">${[100, 150, 200].map(v => `<button data-act="value" data-v="${v}" ${press(d.v === v)}>${v}</button>`).join('')}</div>`}
    ${!pts ? '' : `<p class="label">Were the others down?</p><div class="others">${ALL.filter(i => i !== d.w).map(i => `<div class="other"><div class="row"><b>${esc(g.players[i])}</b><small>${d.ok[i] ? '+' + pts[i] : 'Choose one'}</small></div>
      <div class="seg"><button data-act="notdown" data-i="${i}" ${press(d.ok[i] && d.down[i] === null)}>Not down</button><button data-act="down" data-i="${i}" ${press(d.down[i] !== null)}>${d.down[i] === null ? 'Down' : 'Down: ' + d.down[i]}</button></div></div>`).join('')}</div>`}`;
}

/* ---------- Trix screens ---------- */
const plus = n => n > 0 ? '+' + n : String(n).replace('-', '−');
function trixScreen(g, res, over) {
  const t = totals(g), sure = !res && !view.edit && sureWinner(g);
  const sub = over ? 'Finished' : `Kingdom ${kingdomAt(g) + 1} · ${esc(g.players[g.draft.o])}`;
  return headBar('Trix', sub, btn('home', ICON.back, 'Back to games'), btn('menu', ICON.more, 'Game options')) + `<main class="fit">
    <section class="board b-trix" aria-label="Scores"><div class="cols ${g.teams ? 'two' : ''}">${t.map((n, s) => `<div class="p ${mark(res, s)}"><div class="n">${esc(sideName(g, s))}</div><div class="s ${!g.teams && String(n).length > 3 ? 'long' : ''}">${plus(n).replace('+', '')}</div></div>`).join('')}</div>
    ${roundList(g)}</section>
    ${sure ? `<div class="notice sure"><span>${esc(sideName(g, sure.s))} already won</span><button class="secondary" data-act="endgame">End game</button></div>` : ''}
    ${res ? `<div class="result"><div class="fan" aria-hidden="true">${FAN.trix}</div><h2 class="won">${esc(res.won)}</h2>${res.lost ? `<h2 class="lost">${esc(res.lost)}</h2>` : ''}<p>${esc(res.sub)}</p></div>` : trixEntry(g)}
    </main><footer>${res ? `<div class="stack"><button class="primary" data-act="rematch">Rematch</button>${trixOver(g) ? '' : '<button class="secondary" data-act="goon">Keep playing this game</button>'}<button class="secondary" data-act="home">All games</button></div>`
      : `<button class="primary" data-act="submit" ${trixReady(g) ? '' : 'disabled'}>${trixText(g)}</button>`}</footer>`;
}
function trixText(g) {
  const d = current(g), left = (n, word) => `${n} ${word}${n === 1 ? '' : 's'} left to give`;
  if (!d.k) return 'Choose a game';
  if (trixReady(g)) return view.edit ? 'Save this game' : 'Submit game';
  const part = PARTS[d.k].find(p => !partDone(g, d, p));
  if (part === 't') return `Who finished ${['first', 'second', 'third', 'last'][d.t.length]}?`;
  if (EACH[part]) return left(13 - sum(d[part]), part === 'd' ? 'diamond' : 'collection');
  const e = d[part].find(x => !eatDone(g, x));
  return e.w !== null ? `Who gets the +${EAT[part]}?` : part === 'h' ? 'Who ate the king?' : left(d.q.filter(x => x.w === null).length, 'queen');
}
function trixEntry(g) {
  const d = current(g), started = inKingdom(g).length > 0;
  const free = 4 - ownersUsed(g).length;
  const head = d.k ? `${fixBar(g)}<div class="now">${pics(d.k)}<div><h2>${KIND[d.k][0]}</h2><small>${KIND[d.k][1]}</small></div>${!view.edit && kindsLeft(g).length > 1 ? '<button data-act="tback">Change game</button>' : ''}</div>`
    : `<div class="labelrow"><p class="prompt">${esc(g.players[d.o])}, choose a game</p>${!started && free > 1 ? '<button data-act="tchange">Change player</button>' : ''}</div>`;
  if (!d.k) return head + `<div class="tiles kinds ${g.complex ? '' : 'three'}">${kinds(g).map(k => {
    const gone = !kindsLeft(g).includes(k);
    return `<button class="tile" data-act="tkind" data-k="${k}" ${gone ? 'disabled' : ''}>${pics(k)}<div class="row"><span>${KIND[k][0]}</span></div><div class="got">${gone ? '✓ Played' : KIND[k][1]}</div></button>`;
  }).join('')}</div>`;
  const many = PARTS[d.k].length > 1;
  return head + PARTS[d.k].map(part => {
    const title = { d: 'Diamonds', c: 'Collection', q: 'Queens', h: 'King of Hearts' }[part];
    return (many ? `<p class="label">${title}${partDone(g, d, part) ? ' ✓' : ''}</p>` : '') + (part === 't' ? placeTiles(g) : EACH[part] ? countTiles(g, part) : `<div class="others">${d[part].map((e, n) => eatBox(g, part, e, n)).join('')}</div>`);
  }).join('') + (trixReady(g) ? `<p class="label">This game</p><div class="sumup">${points(g, d).map((p, s) => `<div><span>${esc(sideName(g, s))}</span><b class="${p > 0 ? 'neg' : ''}">${plus(p)}</b></div>`).join('')}</div>` : '');
}
const placeTiles = g => `<p class="note">Tap the players in the order they finished</p><div class="tiles">${ALL.map(i => {
  const at = current(g).t.indexOf(i);
  return `<button class="tile" data-act="tplace" data-i="${i}" ${press(at >= 0)}><div class="row"><span>${esc(g.players[i])}</span><span>${at < 0 ? '' : '+' + PLACE[at]}</span></div><div class="got">${at < 0 ? 'Still playing' : ['1st', '2nd', '3rd', '4th'][at]}</div></button>`;
}).join('')}</div>`;
const countTiles = (g, part) => `<p class="note">${part === 'd' ? 'Who ate diamonds?' : 'How many collections?'} ${sum(current(g)[part]) < 13 ? `${13 - sum(current(g)[part])} left` : 'All 13 given'}</p><div class="tiles">${sides(g).map(s => {
  const n = current(g)[part][s];
  return `<button class="tile" data-act="tcount" data-k="${part}" data-i="${s}"><div class="row"><span>${esc(sideName(g, s))}</span></div><div class="got">${n ? `<b>${n}</b> −${n * EACH[part]}` : 'None'}</div></button>`;
}).join('')}</div>`;
function eatBox(g, part, e, n) {
  const k = part === 'h' ? 'h' : QUEENS[n], val = EAT[part], at = `data-k="${part}" data-n="${n}"`;
  const name = part === 'h' ? 'King of hearts' : `Queen of ${{ s: 'spades', h: 'hearts', d: 'diamonds', c: 'clubs' }[k]}`;
  return `<div class="other eat"><div class="row"><b aria-label="${name}">${part === 'h' ? 'K' : 'Q'}${gem(k)} <small>−${val * (e.x ? 2 : 1)}</small></b><button class="dbl" data-act="tdouble" ${at} ${press(e.x)} aria-label="Double ${name}">Double</button></div>
    <div class="seg" role="group" aria-label="Who ate it?">${sides(g).map(s => {
      const bad = e.x && e.w === s, good = e.x && e.w !== null && !bad && (g.teams || e.p === s);
      return `<button class="${bad ? 'ate' : good ? 'gain' : ''}" data-act="tate" ${at} data-v="${s}" ${press(e.w === s || good)}>${esc(sideName(g, s))}${bad ? `<i>−${val * 2}</i>` : good ? `<i>+${val}</i>` : ''}</button>`;
    }).join('')}</div>
    ${!e.x ? '' : e.w === null ? '<p class="gets">Tap who ate it</p>' : g.teams ? '' : `<div class="gets"><span>${e.p === null ? `Now tap who gets the +${val}` : e.p < 0 ? `No one gets the +${val}` : ''}</span>${e.p === null || e.p < 0 ? `<button class="dbl" data-act="tplus" ${at} data-v="-1" ${press(e.p === -1)}>No one</button>` : ''}</div>`}</div>`;
}
function countSheet(part, s) {
  const g = game(), a = current(g)[part], max = g.teams ? 13 : 13 - sum(a) + a[s];
  if (!max) return toast('All 13 are already given');
  openSheet(`<h2>${esc(sideName(g, s))}</h2><p>${part === 'd' ? 'How many diamonds?' : 'How many collections?'}</p><div class="nums">${Array.from({ length: 14 }, (_, n) => `<button data-act="tset" data-k="${part}" data-i="${s}" data-v="${n}" ${n > max ? 'disabled' : ''} ${press(a[s] === n)}>${n}</button>`).join('')}</div>
    ${g.teams ? '<p>The other team gets the rest</p>' : `<button class="primary" data-act="tset" data-k="${part}" data-i="${s}" data-v="${max}">All that are left (${max})</button>`}`);
}
function sureSheet(g) {
  const w = sureWinner(g);
  openSheet(`<h2 class="wontxt">${esc(sideName(g, w.s))} won!</h2><p>No one can catch up anymore. The lead is ${w.lead}, and the most anyone can still gain is ${w.left}.</p><div class="stack"><button class="primary" data-act="endgame">OK, end the game</button><button class="secondary" data-act="close">Keep playing</button></div>`);
}

// The list from 0 to 36 for the player whose turn it is to get a number.
function eatPad(g) {
  const d = current(g), i = d.at, rest = ROUND - given(d) + (d.p[i] || 0), last = ALL.every(x => x === i || d.p[x] !== null);
  return `<div class="hpad"><div class="row"><p>How much did <b>${esc(g.players[i])}</b> eat?</p><button data-act="lclose">Close</button></div>
    <div class="hnums all">${Array.from({ length: ROUND + 1 }, (_, n) => `<button class="${n > rest ? 'much' : last && n === rest ? 'fits' : ''}" data-act="lnum" data-v="${n}" ${press(d.p[i] === n)}>${n}</button>`).join('')}</div></div>`;
}

const ready = g => g.type === 'trix' ? trixReady(g) : g.type === 'leekha' ? leekhaDone(current(g)) : current(g).w !== null && current(g).v !== null && unanswered(g) < 0;
const unanswered = g => ALL.findIndex(i => i !== current(g).w && !current(g).ok[i]);
function submitText(g) {
  if (g.type === 'leekha') {
    const d = current(g), none = d.p.filter(n => n === null).length, left = ROUND - given(d);
    if (ready(g)) return `Save round ${view.edit ? view.edit.n + 1 : g.rounds.length + 1}`;
    return none === 4 ? 'Tap a name to start' : left < 0 ? `${-left} too many` : none ? `${none} ${none > 1 ? 'players' : 'player'} left` : `${left} points left`;
  }
  if (ready(g)) return view.edit ? `Save round ${view.edit.n + 1}` : 'Submit round';
  return current(g).w === null ? 'Choose the winner' : current(g).v === null ? 'Choose 100, 150 or 200' : `Was ${esc(g.players[unanswered(g)])} down?`;
}

let lastScreen = '';
function render() {
  if (view.name === 'game' && !game()) view = { name: 'home', tab: 'active' };
  const id = view.name + (view.id || ''), same = id === lastScreen;
  const scroll = same && $('main') ? $('main').scrollTop : 0;
  const old = same && $('.rlist'), was = old && { at: old.scrollTop, n: old.children.length, h: old.clientHeight };
  const f = document.activeElement && document.activeElement.dataset, focus = same && f && f.act ? { ...f } : null;
  $('#app').innerHTML = screens[view.name]();
  $('main').scrollTop = scroll;
  const list = $('.rlist'), fixing = list && list.querySelector('.fixing');
  if (fixing) list.scrollTop = fixing.offsetTop - list.offsetTop - (list.clientHeight - fixing.offsetHeight) / 2;
  else if (list) list.scrollTop = was && was.n === list.children.length && was.h === list.clientHeight ? was.at : list.scrollHeight;
  if (!same) {
    $('main').classList.add('enter');
    if ($('#toast').classList.contains('has-undo')) $('#toast').classList.remove('show', 'has-undo');
  }
  if (focus) {
    const el = [...document.querySelectorAll('#app [data-act]')].find(b => b.dataset.act === focus.act && b.dataset.v === focus.v && b.dataset.i === focus.i && b.dataset.k === focus.k && b.dataset.n === focus.n);
    if (el) el.focus({ preventScroll: true });
  }
  lastScreen = id;
  if (view.name === 'setup') checkSetup();
}

function checkSetup() {
  const p = setup.players.map(n => n.trim()), low = p.map(n => n.toLowerCase());
  const missing = p.filter(n => !n).length, dup = !missing && new Set(low).size < 4;
  $('#start').disabled = missing > 0 || dup;
  $('#hint').textContent = dup ? 'Two players have the same name' : missing ? `${missing} ${missing > 1 ? 'names' : 'name'} to go` : '';
  document.querySelectorAll('[data-act=chip]').forEach(b => { b.setAttribute('aria-pressed', low.includes(b.dataset.v.toLowerCase())); });
}

/* ---------- pop-up sheets ---------- */
const sheet = $('#sheet');
function openSheet(html) { sheet.innerHTML = html; if (!sheet.open) sheet.showModal(); }
function closeSheet() { pad = null; if (sheet.open) sheet.close(); }
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
sheet.addEventListener('close', () => { if (!sheet.open) pad = null; });

let toastTimer;
function toast(msg, undo) {
  const t = $('#toast');
  t.innerHTML = esc(msg) + (undo ? '<button data-act="undel">Undo</button>' : '');
  t.classList.toggle('has-undo', !!undo); t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show', 'has-undo'), undo ? 6000 : 2800);
}
let deletedId = null;

function padSheet() {
  const g = game(), v = current(g).v, n = pad.text === '' ? null : Number(pad.text);
  const note = v === 100 ? 'Added as it is' : `Multiplied by ${v / 100}${n === null ? '' : ` = ${Math.ceil(n * v / 100)}`}`;
  openSheet(`<h2>${esc(g.players[pad.i])}</h2><p>${note}</p><div class="display">${pad.text || '0'}</div><div class="pad">
    ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button data-act="key" data-v="${k}">${k}</button>`).join('')}<button data-act="key" data-v="C" aria-label="Clear">C</button><button data-act="key" data-v="0">0</button><button data-act="key" data-v="del" aria-label="Delete last number">⌫</button></div>
    <button class="primary" data-act="padok" ${n ? '' : 'disabled'}>OK</button>`);
}
function padKey(k) {
  if (k === 'C') pad.text = '';
  else if (k === 'del') pad.text = pad.text.slice(0, -1);
  else if (k === '0' && !pad.text) return toast("It can't be 0");
  else if (pad.text.length < 3) pad.text += k;
  padSheet();
}
document.addEventListener('keydown', e => {
  if (!pad) return;
  if (/^\d$/.test(e.key)) padKey(e.key);
  else if (e.key === 'Backspace') padKey('del');
  else if (e.key === 'Enter' && pad.text !== '') { e.preventDefault(); actions.padok(); }
});

/* ---------- what each button does ---------- */
function createGame(type, players, teams, limit, complex) {
  const g = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), type, created: Date.now(), players, teams, limit, rounds: [] };
  if (type === 'trix') Object.assign(g, { complex: !!complex, told: false, ended: false });
  g.draft = type === 'trix' ? trixDraft(g) : newDraft(type);
  db.games.push(g);
  const low = players.map(p => p.toLowerCase());
  db.names = [...players, ...db.names.filter(n => !low.includes(n.toLowerCase()))].slice(0, 30);
  save(); view = { name: 'game', id: g.id, tab: 'active' }; render();
}
let padClosed = 0;
const update = () => { save(); render(); };

const actions = {
  home() { view = db.games.length ? { name: 'home', tab: 'active' } : { name: 'pick' }; render(); },
  pick() { view = { name: 'pick' }; render(); },
  design() { closeSheet(); view = { name: 'design' }; render(); },
  look(d) {
    db.look[d.k] = d.v;
    if (d.v === 'bgreen') Object.assign(db.look, { btn: 'black', cards: 'mono' }); // a full design: brings its own buttons and cards
    applyLook(); update();
  },
  tab(d) { view.tab = d.v; render(); },
  open(d) { view = { name: 'game', id: d.id }; render(); },
  choose(d) { setup = { type: d.v, teams: d.v !== '14', complex: false, limit: d.v === 'leekha' ? 101 : null, players: ['', '', '', ''] }; view = { name: 'setup' }; render(); },
  teams(d) { setup.teams = !!d.v; render(); },
  limit(d) { setup.limit = Number(d.v); render(); },
  complex(d) { setup.complex = !!d.v; render(); },
  chip(d) {
    const at = setup.players.findIndex(p => p.trim().toLowerCase() === d.v.toLowerCase());
    if (at >= 0) { setup.players[at] = ''; return render(); }
    const i = setup.players.findIndex(p => !p.trim());
    if (i < 0) return toast('Tap a green name to take it out first');
    setup.players[i] = d.v; render();
  },
  clearnames() { setup.players = ['', '', '', '']; render(); },
  start() { createGame(setup.type, setup.players.map(p => p.trim()), setup.teams, setup.limit, setup.complex); },

  towner(d) { current(game()).o = Number(d.i); closeSheet(); update(); },
  tchange() {
    const g = game(), used = ownersUsed(g);
    openSheet(`<h2>Who has Kingdom ${kingdomAt(g) + 1}?</h2><div class="stack" style="margin-top:16px">${ALL.filter(i => !used.includes(i)).map(i => `<button class="secondary" data-act="towner" data-i="${i}">${esc(g.players[i])}</button>`).join('')}</div>`);
  },
  tkind(d) { const g = game(); g.draft = blank(g, g.draft.o, d.k); update(); },
  tback() { const g = game(); g.draft = blank(g, g.draft.o, null); update(); },
  tcount(d) { countSheet(d.k, Number(d.i)); },
  tset(d) {
    const g = game(), a = current(g)[d.k], i = Number(d.i), n = Number(d.v);
    a[i] = n; if (g.teams) a[1 - i] = 13 - n;
    closeSheet(); update();
  },
  tate(d) {
    const g = game(), e = current(g)[d.k][Number(d.n)], s = Number(d.v);
    // Doubled without teams: the first tap is who ate it (red), the next is who gets the points (green).
    if (e.x && !g.teams && e.w !== null && e.w !== s) e.p = e.p === s ? null : s;
    else { e.w = e.w === s ? null : s; e.p = null; }
    update();
  },
  tdouble(d) { const e = current(game())[d.k][Number(d.n)]; e.x = !e.x; e.p = null; update(); },
  tplus(d) { const e = current(game())[d.k][Number(d.n)], v = Number(d.v); e.p = e.p === v ? null : v; update(); },
  tplace(d) {
    const r = current(game()), i = Number(d.i), at = r.t.indexOf(i);
    if (at >= 0) r.t = r.t.slice(0, at);
    else { r.t.push(i); if (r.t.length === 3) r.t.push(ALL.find(x => !r.t.includes(x))); }
    update();
  },
  endgame() { const g = game(); g.ended = true; closeSheet(); update(); $('main').scrollTop = 0; },
  goon() { game().ended = false; update(); },

  // Leekha: tap a name, pick a number, and the next player without one opens
  lpick(d) { const r = current(game()), i = Number(d.i); r.at = r.at === i ? null : i; update(); },
  lclose() { current(game()).at = null; padClosed = Date.now(); update(); },
  lnum(d) {
    const r = current(game()), i = r.at;
    if (i === null) return;
    r.p[i] = Number(d.v);
    const next = [1, 2, 3].map(n => (i + n) % 4).find(n => r.p[n] === null);
    r.at = next === undefined ? null : next;
    if (r.at === null) padClosed = Date.now();
    update();
  },
  // Swiping a line gives that player everything. Swiping the same line again takes it back.
  lall(d) {
    const g = game(), r = current(g), i = Number(d.i), had = r.p[i] === ROUND && leekhaDone(r);
    r.p = ALL.map(x => had ? null : x === i ? ROUND : 0); r.at = null; padClosed = Date.now();
    update(); toast(had ? 'Cleared' : `${g.players[i]} takes all 36`);
  },
  // Fixing an old round happens on a copy in view.edit, so the round being played is never touched.
  redit(d) {
    const g = game(), n = Number(d.n), e = view.edit, old = g.rounds[n];
    if (e && e.n === n) return closeSheet();
    if (e && JSON.stringify(asSaved(g, e.r)) !== e.was) { closeSheet(); return toast(g.type === 'trix' ? 'Save this game first, or cancel it' : `Save round ${e.n + 1} first, or cancel it`); }
    const r = g.type === 'trix' ? cleanTrixRound(g, old, true) : g.type === '14' ? cleanRound('14', { ...old, ok: [true, true, true, true] }, true) : { p: points(g, old), at: null };
    view.edit = { n, r, was: JSON.stringify(asSaved(g, r)) };
    closeSheet(); render(); $('main').scrollTop = 0;
  },
  rcancel() { view.edit = null; render(); $('main').scrollTop = 0; },

  won(d) { const r = current(game()); const i = Number(d.i); if (r.w !== null && r.w !== i) { r.down[r.w] = null; r.ok[r.w] = false; } r.w = i; r.down[i] = null; r.ok[i] = false; update(); },
  value(d) { current(game()).v = Number(d.v); update(); $('.others').scrollIntoView({ block: 'end', behavior: 'smooth' }); },
  notdown(d) { const r = current(game()), i = Number(d.i); r.down[i] = null; r.ok[i] = true; update(); },
  down(d) { const i = Number(d.i), n = current(game()).down[i]; pad = { i, text: n === null ? '' : String(n) }; padSheet(); },
  key(d) { padKey(d.v); },
  padok() { const r = current(game()); r.down[pad.i] = Number(pad.text); r.ok[pad.i] = true; closeSheet(); update(); },

  submit() {
    const g = game();
    if (view.edit && ready(g) && Date.now() - padClosed >= 450) {
      const e = view.edit, now = asSaved(g, e.r), name = g.type === 'trix' ? KIND[now.k][0] : `Round ${e.n + 1}`;
      if (JSON.stringify(now) !== e.was) g.rounds[e.n] = now; // not changed: keep it exactly as it was
      view.edit = null;
      const sure = g.type === 'trix' && !trixOver(g) && !!sureWinner(g), tell = sure && !g.told;
      if (g.type === 'trix') { g.told = sure; if (!sure) g.ended = false; }
      update(); $('main').scrollTop = 0; toast(`${name} is saved`);
      if (tell) sureSheet(g);
      return;
    }
    if (view.edit || !ready(g) || result(g) || Date.now() - padClosed < 450) return; // a double tap on a number must not submit
    if (g.type === 'trix') {
      g.rounds.push(cleanTrixRound(g, g.draft)); g.draft = trixDraft(g);
      const tell = !trixOver(g) && !g.told && !!sureWinner(g);
      if (tell) g.told = true;
      update(); $('main').scrollTop = 0;
      if (tell) sureSheet(g);
      return;
    }
    g.rounds.push(cleanRound(g.type, g.draft)); g.draft = newDraft(g.type);
    update(); $('main').scrollTop = 0;
  },
  menu() {
    const g = game();
    openSheet(`<h2>${gameName(g)}</h2><div class="stack" style="margin-top:16px"><button class="secondary" data-act="undo" ${g.rounds.length ? '' : 'disabled style="opacity:.4"'}>${g.type === 'trix' ? 'Fix last game' : 'Fix last round'}</button>
      <button class="secondary" data-act="rematch">New game, same players</button><button class="secondary danger" data-act="askdelete">Delete this game</button><button class="secondary" data-act="close">Close</button></div>`);
  },
  undo() {
    const g = game();
    if (g.type !== 'trix') return actions.redit({ n: g.rounds.length - 1 });
    // Trix: takes the last game back, so it can also be changed into another game
    view.edit = null;
    g.draft = cleanTrixRound(g, g.rounds.pop(), true); g.ended = false; g.told = !!sureWinner(g);
    closeSheet(); update(); $('main').scrollTop = 0; toast('Last game is open again. Fix it and submit.');
  },
  rematch() { const g = game(); closeSheet(); createGame(g.type, [...g.players], g.teams, g.limit, g.complex); },
  askdelete() { openSheet(`<h2>Delete this game?</h2><p>You can bring it back from Settings.</p><div class="stack"><button class="secondary danger" data-act="delete">Delete</button><button class="secondary" data-act="close">Keep it</button></div>`); },
  delete() { const id = view.id; closeSheet(); actions.home(); actions.delgame({ id }); },
  delgame(d) {
    const g = db.games.find(x => x.id === d.id);
    if (!g) return;
    db.games = db.games.filter(x => x !== g);
    db.trash = [{ ...g, deleted: Date.now() }, ...db.trash].slice(0, MAX_TRASH);
    deletedId = g.id; update(); toast('Game deleted', true);
  },
  undel() { actions.restore({ id: deletedId }); },
  restore(d) {
    const i = db.trash.findIndex(x => x.id === d.id);
    if (i < 0) return;
    const { deleted, ...g } = db.trash.splice(i, 1)[0];
    if (!db.games.some(x => x.id === g.id)) db.games.push(g);
    update(); toast(result(g) ? 'Game is back in History' : 'Game is back in Active');
  },
  trash() { view = { name: 'trash' }; render(); },
  askforever(d) { openSheet(`<h2>Delete forever?</h2><p>You can't get this one back.</p><div class="stack"><button class="secondary danger" data-act="forever" data-id="${esc(d.id)}">Delete forever</button><button class="secondary" data-act="close">Keep it</button></div>`); },
  forever(d) { db.trash = db.trash.filter(g => g.id !== d.id); closeSheet(); update(); },
  pin() {
    const box = $('#pinBox'), add = box.value.split(/[,\n،]/);
    if (!add.some(n => n.trim())) return box.focus();
    db.pinned = cleanNames([...db.pinned, ...add]); update();
  },
  unpin(d) { db.pinned = db.pinned.filter(n => n !== d.v); update(); },
  close() { closeSheet(); },

  settings() { closeSheet(); view = { name: 'settings' }; render(); },
  async export() {
    const name = `scores-${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File([JSON.stringify({ app: 'card-score', version: 1, ...db }, null, 1)], name, { type: 'application/json' });
    closeSheet();
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  },
  import() { closeSheet(); $('#importFile').click(); }
};

/* ---------- swipe left: a little shows Delete, all the way deletes ---------- */
const DEL = 104;
let drag = null, swiped = false;
function slide(wrap, open) {
  wrap.classList.remove('moving');
  wrap.classList.toggle('open', open);
  wrap.classList.remove('far');
  wrap.querySelector('.del').style.width = '';
  wrap.querySelector('.game').style.transform = open ? `translateX(${-DEL}px)` : '';
}
function swipeAway(wrap) {
  wrap.classList.remove('moving');
  wrap.querySelector('.del').style.width = '100%';
  wrap.querySelector('.game').style.transform = 'translateX(-105%)';
  setTimeout(() => actions.delgame({ id: wrap.dataset.id }), 180);
}
document.addEventListener('pointerdown', e => {
  swiped = false; drag = null;
  const wrap = e.target.closest('.swipe');
  document.querySelectorAll('.swipe.open').forEach(w => { if (w !== wrap) slide(w, false); });
  const card = e.target.closest('.swipe .game');
  if (card && e.isPrimary && e.button === 0) drag = { wrap, card, x: e.clientX, y: e.clientY, from: wrap.classList.contains('open') ? -DEL : 0, pos: 0, on: false, width: wrap.offsetWidth };
});
document.addEventListener('pointermove', e => {
  if (!drag || !e.isPrimary) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.on) {
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
    if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
    drag.on = true; drag.card.setPointerCapture(e.pointerId); drag.wrap.classList.add('moving');
  }
  drag.pos = Math.max(-drag.width, Math.min(0, drag.from + dx));
  drag.card.style.transform = `translateX(${drag.pos}px)`;
  drag.wrap.querySelector('.del').style.width = `${Math.min(drag.width, Math.max(DEL, -drag.pos) + 20)}px`;
  drag.wrap.classList.toggle('far', drag.pos < -drag.width * .6);
});
const endDrag = finished => {
  if (drag && drag.on) {
    swiped = true;
    if (finished && drag.pos < -drag.width * .6) swipeAway(drag.wrap);
    else slide(drag.wrap, drag.pos < -DEL / 2);
  }
  drag = null;
};
document.addEventListener('pointerup', () => endDrag(true));
document.addEventListener('pointercancel', () => endDrag(false));
// A swipe must not also open the game, and tapping a swiped game just closes it.
document.addEventListener('click', e => {
  const wrap = e.target.closest('.swipe');
  if (!wrap || e.target.closest('.del')) return;
  if (swiped || wrap.classList.contains('open')) {
    e.stopPropagation(); e.preventDefault();
    if (!swiped) slide(wrap, false);
    swiped = false;
  }
}, true);

/* ---------- Leekha: swipe a player's line to give them all 36 ---------- */
let pull = null, pulled = false;
document.addEventListener('pointerdown', e => {
  pulled = false;
  const el = e.target.closest('.lrow');
  pull = el && e.isPrimary && e.button === 0 ? { el, wrap: el.parentElement, x: e.clientX, y: e.clientY, on: false, far: false } : null;
});
document.addEventListener('pointermove', e => {
  if (!pull || !e.isPrimary) return;
  const dx = e.clientX - pull.x, dy = e.clientY - pull.y;
  if (!pull.on) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    if (Math.abs(dy) > Math.abs(dx)) { pull = null; return; }
    pull.on = true; pull.el.setPointerCapture(e.pointerId); pull.wrap.classList.add('moving');
  }
  pull.far = Math.abs(dx) > pull.wrap.offsetWidth * .35;
  pull.el.style.transform = `translateX(${dx}px)`;
  pull.wrap.classList.toggle('far', pull.far);
});
const endPull = finished => {
  if (pull && pull.on) {
    pulled = true;
    if (finished && pull.far) actions.lall({ i: pull.wrap.dataset.i });
    else { pull.el.style.transform = ''; pull.wrap.classList.remove('moving', 'far'); }
  }
  pull = null;
};
document.addEventListener('pointerup', () => endPull(true));
document.addEventListener('pointercancel', () => endPull(false));
// A swipe must not also press the button it started on.
document.addEventListener('click', e => {
  if (pulled && e.target.closest('.lrow')) { e.stopPropagation(); e.preventDefault(); }
  pulled = false;
}, true);

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b && !b.disabled) actions[b.dataset.act](b.dataset);
});
document.addEventListener('focusin', e => { if (e.target.dataset.name !== undefined) e.target.select(); });
document.addEventListener('input', e => {
  if (e.target.dataset.name === undefined) return;
  setup.players[Number(e.target.dataset.name)] = e.target.value; checkSetup();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'pinBox') return actions.pin();
  if (e.key !== 'Enter' || e.target.dataset.name === undefined) return;
  const next = document.querySelector(`[data-name="${Number(e.target.dataset.name) + 1}"]`);
  next ? next.focus() : e.target.blur();
});
$('#importFile').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    if (!raw || raw.app !== 'card-score') throw new Error('not a backup');
    const inc = cleanDb(raw), have = new Set(db.games.map(g => g.id));
    const fresh = inc.games.filter(g => !have.has(g.id) && have.add(g.id));
    db.games.push(...fresh);
    const active = new Set(db.games.map(g => g.id)), binned = new Set();
    db.trash = [...db.trash, ...inc.trash].filter(g => !active.has(g.id) && !binned.has(g.id) && binned.add(g.id))
      .sort((x, y) => y.deleted - x.deleted).slice(0, MAX_TRASH);
    const known = new Set(db.names.map(n => n.toLowerCase()));
    const before = known.size - (cleanNames([...db.pinned, ...inc.pinned]).length - db.pinned.length);
    db.pinned = cleanNames([...db.pinned, ...inc.pinned]);
    db.names = [...db.names, ...inc.names.filter(n => !known.has(n.toLowerCase()) && known.add(n.toLowerCase()))].slice(0, 30);
    const newNames = known.size - before;
    save(); actions.home();
    toast(fresh.length ? `Added ${fresh.length} ${fresh.length > 1 ? 'games' : 'game'}` : newNames ? 'Names added' : 'You already have everything in this backup');
  } catch (err) { toast("This file isn't a Scores backup"); }
});

// On the Home Screen, iPhone can give a page that starts under the clock but stops
// short of the real bottom, and it draws nothing below that. So never place anything
// outside the page: only drop the spare space under the buttons when that happens.
function fitScreen() {
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;height:env(safe-area-inset-top)';
  document.body.append(probe);
  const clock = probe.offsetHeight;
  probe.remove();
  const app = navigator.standalone === true;
  document.documentElement.classList.toggle('under-clock', app && clock > 0);
  document.documentElement.classList.toggle('short-page', app && clock > 0 && innerHeight > innerWidth && screen.height - innerHeight > 20);
}
fitScreen();
addEventListener('resize', fitScreen);

applyLook();
render();
// Keeps a copy of the app on the phone so it opens without internet.
if ('serviceWorker' in navigator) {
  // A new version shows right away, unless the user is in the middle of something.
  const updating = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updating && ['home', 'pick'].includes(view.name) && !sheet.open) location.reload();
  });
  navigator.serviceWorker.register('./sw.js').catch(() => { });
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
