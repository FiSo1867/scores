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
PATHS.j = 'M5 17.500C5 12.500 4.200 10.500 1.800 10.800 3.500 6.800 8 6.500 9.500 10 10 6 12.800 3.600 16 4.600 14.500 6 14.500 8 15 10 17 7 21.500 7.500 22.400 12 20 11.200 19 13 19 17.500zM4.800 19h14.400v2.500H4.800zM.2 12a1.700 1.700 0 1 0 3.400 0 1.700 1.700 0 1 0-3.400 0zM15 5a1.700 1.700 0 1 0 3.400 0A1.700 1.700 0 1 0 15 5zM20.500 13.200a1.700 1.700 0 1 0 3.400 0 1.700 1.700 0 1 0-3.400 0z';
const suit = k => `<svg class="suit" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[k]}"/></svg>`;
const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  back: line('<path d="M15 5l-7 7 7 7"/>'),
  brush: line('<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.600-2.200-.5-1.500.4-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><path d="M7.500 12v.01M10 7.800v.01M15 7.800v.01"/>'),
  more: line('<path d="M12 5v.01M12 12v.01M12 19v.01"/>'),
  gear: line('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.8 1.17V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>')
};
const face = (txt, k) => `<div class="card ${k === 's' ? '' : 'red'}"><span class="corner">${txt}${suit(k)}</span><span class="pip">${suit(k)}</span></div>`;
const FAN = {
  leekha: face('A', 'h') + face('10', 'd') + face('Q', 's'),
  14: face('A', 's') + face('K', 's') + `<div class="card red joker"><span class="corner">${suit('j')}</span><span class="pip">${suit('j')}</span><span class="word">JOKER</span></div>`
};
const gameName = g => g.type === '14' ? '14' : 'Leekha';

/* ---------- scoring rules ---------- */
function points(g, r) {
  if (g.type === 'leekha') return ALL.map(i => r.h[i] + (r.q === i ? 13 : 0) + (r.d === i ? 10 : 0));
  return ALL.map(i => i === r.w ? -r.v / 5 : r.down[i] === null ? r.v : Math.ceil(r.down[i] * r.v / 100));
}
const WIN_BONUS = 100; // 14 only: taken off for every round won, once round 9 is over
const wins = g => ALL.map(i => g.rounds.filter(r => r.w === i).length);
const played = g => g.rounds.reduce((t, r) => points(g, r).map((p, i) => p + t[i]), [0, 0, 0, 0]);
const totals = g => g.type === '14' && g.rounds.length >= 9 ? played(g).map((p, i) => p - WIN_BONUS * wins(g)[i]) : played(g);
const team = i => i < 2 ? 0 : 1;

function result(g) {
  const t = totals(g);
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
const newDraft = type => type === 'leekha' ? { h: [0, 0, 0, 0], q: null, d: null, sel: 'h' } : { w: null, v: null, down: [null, null, null, null], ok: [false, false, false, false] };

/* ---------- saved data (phone only) ---------- */
const KEY = 'cardscore.v1';
const okSeat = n => n === null || isInt(n, 0, 3);

function cleanRound(type, r, draft) {
  if (!r || typeof r !== 'object') return null;
  if (type === 'leekha') {
    if (!Array.isArray(r.h) || r.h.length !== 4 || !r.h.every(n => isInt(n, 0, 13)) || sum(r.h) > 13 || !okSeat(r.q) || !okSeat(r.d)) return null;
    if (!draft && (sum(r.h) !== 13 || r.q === null || r.d === null)) return null;
    const out = { h: [...r.h], q: r.q, d: r.d };
    if (draft) out.sel = ['h', 'q', 'd'].includes(r.sel) ? r.sel : 'h';
    return out;
  }
  if (!okSeat(r.w) || ![null, 100, 150, 200].includes(r.v) || !Array.isArray(r.down) || r.down.length !== 4 || !r.down.every(n => n === null || isInt(n, 0, 999))) return null;
  if (!draft && (r.w === null || r.v === null)) return null;
  if (!draft) return { w: r.w, v: r.v, down: [...r.down] };
  // ok[i] = the user has answered "down or not" for player i. 0 is not a valid count.
  const down = r.down.map(n => n || null);
  return { w: r.w, v: r.v, down, ok: ALL.map(i => down[i] !== null || (r.down[i] === null && Array.isArray(r.ok) && r.ok[i] === true)) };
}
function cleanGame(g) {
  if (!g || !['leekha', '14'].includes(g.type) || typeof g.id !== 'string' || !Number.isFinite(g.created)) return null;
  if (!Array.isArray(g.players) || g.players.length !== 4 || !g.players.every(p => typeof p === 'string' && p.trim())) return null;
  if (g.type === 'leekha' && ![101, 151, 201].includes(g.limit)) return null;
  if (!Array.isArray(g.rounds)) return null;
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
    gold: ['Gold', '#0c0b09'], purple: ['Purple', '#1d1038'], cherry: ['Cherry', '#5c0f1a'], sky: ['Sky', '#174a94'], rose: ['Rose', '#8f1c46'] },
  btn: { chunky: ['3D'], soft: ['Soft'], shiny: ['Shiny'], pill: ['Outline'], neon: ['Glow'], retro: ['Retro'], square: ['Square'], bubble: ['Bubble'] },
  cards: { classic: ['Classic'], dark: ['Black'], bold: ['Bold'], royal: ['Royal'], pastel: ['Pastel'], match: ['Matching'] }
};
const BEST = { color: 'gold', btn: 'chunky', cards: 'bold' };
const cleanLook = l => Object.fromEntries(Object.keys(LOOKS).map(k => [k, l && Object.hasOwn(LOOKS[k], l[k]) ? l[k] : BEST[k]]));
function applyLook() {
  Object.assign(document.documentElement.dataset, db.look);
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
      </div></main>`;
  },

  setup() {
    const s = setup, L = s.type === 'leekha';
    const input = i => `<input data-name="${i}" aria-label="Player ${i + 1}" placeholder="Player ${i + 1}" value="${esc(s.players[i])}" maxlength="14" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="${i < 3 ? 'next' : 'done'}">`;
    return headBar(L ? 'Leekha' : '14', L ? '4 players' : '9 rounds', btn('pick', ICON.back, 'Back')) + `<main>
      ${L ? `<p class="label">Playing in teams?</p><div class="seg"><button data-act="teams" data-v="" ${press(!s.teams)}>No teams</button><button data-act="teams" data-v="1" ${press(s.teams)}>Teams</button></div>
      <p class="label">Play until</p><div class="seg">${[101, 151, 201].map(n => `<button data-act="limit" data-v="${n}" ${press(s.limit === n)}>${n}</button>`).join('')}</div>` : ''}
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
      ${list.length ? '<p class="swipe-hint">Swipe a game left to delete it</p>' : ''}
      ${list.length ? `<div class="list">${list.map(g => `<div class="swipe" data-id="${esc(g.id)}"><button class="del" data-act="delgame" data-id="${esc(g.id)}">Delete</button>${gameCard(g)}</div>`).join('')}</div>` : `<p class="empty">${view.tab === 'active' ? 'No game going on. Start one below.' : 'Finished games will show up here.'}</p>`}
      </main><footer><button class="primary" data-act="pick">New game</button></footer>`;
  },

  game() {
    const g = game(), res = result(g), n = g.rounds.length;
    const sub = g.type === '14' ? (res ? 'Finished' : `Round ${n + 1} of 9`) : `Up to ${g.limit}${res ? '' : ` · Round ${n + 1}`}`;
    const t = totals(g);
    const tied = g.type === 'leekha' && !res && Math.max(...t) >= g.limit;
    return headBar(gameName(g), sub, btn('home', ICON.back, 'Back to games'), btn('menu', ICON.more, 'Game options')) + `<main>
      ${g.type === '14' ? `<div class="bar9" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>` : ''}
      ${board(g, t, res)}
      ${tied ? '<p class="notice">Tied at the top. Keep playing until one is higher.</p>' : ''}
      ${res ? `<div class="result">${g.type === '14' ? '' : `<div class="fan" aria-hidden="true">${FAN.leekha}</div>`}${g.type === '14' ? `<h2 class="won">${esc(res.won)}</h2>${res.lost ? `<h2 class="lost">${esc(res.lost)}</h2>` : ''}` : `<h2 class="lost">${esc(res.lost)}</h2><h3>${esc(res.won)}</h3>`}<p>${esc(res.sub)}</p>${g.type === '14' ? ranking(g) : ''}</div>` : g.type === 'leekha' ? leekhaEntry(g) : entry14(g)}
      </main><footer>${res ? `<div class="stack"><button class="primary" data-act="rematch">Rematch</button><button class="secondary" data-act="home">All games</button></div>`
        : `<button class="primary" data-act="submit" ${ready(g) ? '' : 'disabled'}>${submitText(g)}</button>`}</footer>`;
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
  const info = res ? 'Finished' : g.type === '14' ? `Round ${g.rounds.length + 1} of 9` : `Up to ${g.limit}`;
  return `${still ? '<div class="game">' : `<button class="game" data-act="open" data-id="${esc(g.id)}">`}<div class="top"><div><b>${gameName(g)}</b><div class="date">${esc(date)}</div></div><span>${info}</span></div>
    <div class="mini ${g.teams ? 'teams' : ''}">${ALL.map(i => `<div class="${mark(res, i)}"><span class="n">${esc(g.players[i])}</span><span class="s">${t[i]}</span></div>`).join('')}</div>${res && res.lost ? `<div class="who-lost">${esc(res.lost)}</div>` : ''}${still ? '</div>' : '</button>'}`;
}

function ate(r, i) {
  return [r.h[i] ? `<span class="r-red">${suit('h')} ${r.h[i]}</span>` : '', r.q === i ? `<span>Q${suit('s')}</span>` : '', r.d === i ? `<span class="r-red">10${suit('d')}</span>` : ''].filter(Boolean).join(' ');
}

function board(g, t, res) {
  const last = g.rounds[g.rounds.length - 1], w = wins(g), lp = last && points(g, last);
  const signed = n => n > 0 ? '+' + n : n;
  return `<section class="board" aria-label="Scores"><div class="cols ${g.teams ? 'teams' : ''}">${ALL.map(i => {
    const pct = g.limit ? Math.min(100, t[i] / g.limit * 100) : 0;
    return `<div class="p ${mark(res, i)}">${g.type === '14' ? `<div class="wins">${w[i] ? 'Won ' + w[i] : ''}</div>` : ''}
      <div class="n">${esc(g.players[i])}</div><div class="s ${String(t[i]).length > 3 ? 'long' : ''}">${t[i]}</div>
      ${g.limit ? `<div class="bar"><i class="${pct >= 80 ? 'hot' : ''}" style="width:${pct}%"></i></div>` : ''}
      <div class="last">${!last ? '' : g.type === 'leekha' ? ate(last, i) : signed(lp[i])}</div></div>`;
  }).join('')}</div>
  ${g.rounds.length ? `<button class="toggle" data-act="rounds" aria-expanded="${!!view.rounds}">${view.rounds ? 'Hide rounds' : 'Show all rounds'}</button>` : '<div style="height:10px"></div>'}
  ${view.rounds && g.rounds.length ? `<table class="rounds">${g.rounds.map((r, n) => `<tr>${points(g, r).map((p, i) => `<td class="${p < 0 ? 'neg' : ''}">${i ? '' : `<span class="r">${n + 1}</span>`}${signed(p)}</td>`).join('')}</tr>`).join('')}</table>` : ''}</section>`;
}

function leekhaEntry(g) {
  const d = g.draft, left = 13 - sum(d.h), pts = points(g, d);
  const ask = ready(g) ? 'All done. Check it, then submit.' : { h: left ? 'Who ate hearts?' : 'All hearts are given', q: 'Who ate the queen?', d: 'Who ate the 10?' }[d.sel];
  const card = (k, s, txt, done, count) => `<button class="card ${s === 's' ? '' : 'red'} ${done ? 'done' : ''}" data-act="sel" data-v="${k}" ${press(d.sel === k)} aria-label="${{ h: 'Hearts', q: 'Queen of spades', d: '10 of diamonds' }[k]}, ${count}"><span class="corner">${txt}</span><span class="pip">${suit(s)}</span><span class="count">${count}</span></button>`;
  return `<p class="prompt">${ask}</p><div class="hand">
    ${card('h', 'h', '', !left, left ? `${left} left` : 'done')}${card('q', 's', 'Q', d.q !== null, '13 points')}${card('d', 'd', '10', d.d !== null, '10 points')}</div>
    <div class="tiles">${ALL.map(i => `<button class="tile" data-act="give" data-i="${i}"><div class="row"><span>${esc(g.players[i])}</span><span class="pts">${pts[i] ? '+' + pts[i] : ''}</span></div><div class="got">${ate(d, i) || 'Nothing yet'}</div></button>`).join('')}</div>`;
}

function entry14(g) {
  const d = g.draft, pts = d.w !== null && d.v ? points(g, d) : null;
  return `<p class="label">Who won this round?</p><div class="who">${ALL.map(i => `<button data-act="won" data-i="${i}" ${press(d.w === i)}>${esc(g.players[i])}</button>`).join('')}</div>
    ${d.w === null ? '' : `<p class="label">Won with</p><div class="seg">${[100, 150, 200].map(v => `<button data-act="value" data-v="${v}" ${press(d.v === v)}>${v}</button>`).join('')}</div>`}
    ${!pts ? '' : `<p class="label">Were the others down?</p><div class="others">${ALL.filter(i => i !== d.w).map(i => `<div class="other"><div class="row"><b>${esc(g.players[i])}</b><small>${d.ok[i] ? '+' + pts[i] : 'Choose one'}</small></div>
      <div class="seg"><button data-act="notdown" data-i="${i}" ${press(d.ok[i] && d.down[i] === null)}>Not down</button><button data-act="down" data-i="${i}" ${press(d.down[i] !== null)}>${d.down[i] === null ? 'Down' : 'Down: ' + d.down[i]}</button></div></div>`).join('')}</div>`}`;
}

const ready = g => g.type === 'leekha' ? sum(g.draft.h) === 13 && g.draft.q !== null && g.draft.d !== null : g.draft.w !== null && g.draft.v !== null && unanswered(g) < 0;
const unanswered = g => ALL.findIndex(i => i !== g.draft.w && !g.draft.ok[i]);
function submitText(g) {
  if (ready(g)) return 'Submit round';
  if (g.type === '14') return g.draft.w === null ? 'Choose the winner' : g.draft.v === null ? 'Choose 100, 150 or 200' : `Was ${esc(g.players[unanswered(g)])} down?`;
  return `${36 - sum(points(g, g.draft))} points left to give`;
}

let lastScreen = '';
function render() {
  if (view.name === 'game' && !game()) view = { name: 'home', tab: 'active' };
  const id = view.name + (view.id || ''), same = id === lastScreen;
  const scroll = same && $('main') ? $('main').scrollTop : 0;
  const f = document.activeElement && document.activeElement.dataset, focus = same && f && f.act ? { ...f } : null;
  $('#app').innerHTML = screens[view.name]();
  $('main').scrollTop = scroll;
  if (!same) {
    $('main').classList.add('enter');
    if ($('#toast').classList.contains('has-undo')) $('#toast').classList.remove('show', 'has-undo');
  }
  if (focus) {
    const el = [...document.querySelectorAll('#app [data-act]')].find(b => b.dataset.act === focus.act && b.dataset.v === focus.v && b.dataset.i === focus.i && b.dataset.k === focus.k);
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

function heartSheet(i) {
  const g = game(), d = g.draft, max = 13 - sum(d.h) + d.h[i];
  if (!max) return toast('All 13 hearts are already given');
  openSheet(`<h2>${esc(g.players[i])}</h2><p>How many hearts?</p><div class="nums">${Array.from({ length: 14 }, (_, n) => `<button data-act="hearts" data-i="${i}" data-v="${n}" ${n > max ? 'disabled' : ''} ${press(d.h[i] === n)}>${n}</button>`).join('')}</div>
    <button class="primary" data-act="hearts" data-i="${i}" data-v="${max}">All that are left (${max})</button>`);
}
function padSheet() {
  const g = game(), v = g.draft.v, n = pad.text === '' ? null : Number(pad.text);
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
function createGame(type, players, teams, limit) {
  const g = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), type, created: Date.now(), players, teams, limit, rounds: [], draft: newDraft(type) };
  db.games.push(g);
  const low = players.map(p => p.toLowerCase());
  db.names = [...players, ...db.names.filter(n => !low.includes(n.toLowerCase()))].slice(0, 30);
  save(); view = { name: 'game', id: g.id, tab: 'active' }; render();
}
function nextCard(d) {
  const open = [['h', sum(d.h) < 13], ['q', d.q === null], ['d', d.d === null]].filter(x => x[1]).map(x => x[0]);
  if (!open.includes(d.sel) && open.length) d.sel = open[0];
}
const update = () => { save(); render(); };

const actions = {
  home() { view = db.games.length ? { name: 'home', tab: 'active' } : { name: 'pick' }; render(); },
  pick() { view = { name: 'pick' }; render(); },
  design() { closeSheet(); view = { name: 'design' }; render(); },
  look(d) { db.look[d.k] = d.v; applyLook(); update(); },
  tab(d) { view.tab = d.v; render(); },
  open(d) { view = { name: 'game', id: d.id }; render(); },
  choose(d) { setup = { type: d.v, teams: d.v === 'leekha', limit: d.v === 'leekha' ? 101 : null, players: ['', '', '', ''] }; view = { name: 'setup' }; render(); },
  teams(d) { setup.teams = !!d.v; render(); },
  limit(d) { setup.limit = Number(d.v); render(); },
  chip(d) {
    const at = setup.players.findIndex(p => p.trim().toLowerCase() === d.v.toLowerCase());
    if (at >= 0) { setup.players[at] = ''; return render(); }
    const i = setup.players.findIndex(p => !p.trim());
    if (i < 0) return toast('Tap a green name to take it out first');
    setup.players[i] = d.v; render();
  },
  clearnames() { setup.players = ['', '', '', '']; render(); },
  start() { createGame(setup.type, setup.players.map(p => p.trim()), setup.teams, setup.limit); },

  rounds() { view.rounds = !view.rounds; render(); },
  sel(d) { game().draft.sel = d.v; update(); },
  give(d) {
    const r = game().draft, i = Number(d.i);
    if (r.sel === 'h') return heartSheet(i);
    r[r.sel] = r[r.sel] === i ? null : i;
    if (r[r.sel] !== null) nextCard(r);
    update();
  },
  hearts(d) { const r = game().draft; r.h[Number(d.i)] = Number(d.v); nextCard(r); closeSheet(); update(); },

  won(d) { const r = game().draft; const i = Number(d.i); if (r.w !== null && r.w !== i) { r.down[r.w] = null; r.ok[r.w] = false; } r.w = i; r.down[i] = null; r.ok[i] = false; update(); },
  value(d) { game().draft.v = Number(d.v); update(); $('.others').scrollIntoView({ block: 'end', behavior: 'smooth' }); },
  notdown(d) { const r = game().draft, i = Number(d.i); r.down[i] = null; r.ok[i] = true; update(); },
  down(d) { const i = Number(d.i), n = game().draft.down[i]; pad = { i, text: n === null ? '' : String(n) }; padSheet(); },
  key(d) { padKey(d.v); },
  padok() { const r = game().draft; r.down[pad.i] = Number(pad.text); r.ok[pad.i] = true; closeSheet(); update(); },

  submit() {
    const g = game();
    if (!ready(g) || result(g)) return;
    g.rounds.push(cleanRound(g.type, g.draft)); g.draft = newDraft(g.type);
    update(); $('main').scrollTop = 0;
  },
  menu() {
    const g = game();
    openSheet(`<h2>${gameName(g)}</h2><div class="stack" style="margin-top:16px"><button class="secondary" data-act="undo" ${g.rounds.length ? '' : 'disabled style="opacity:.4"'}>Fix last round</button>
      <button class="secondary" data-act="rematch">New game, same players</button><button class="secondary danger" data-act="askdelete">Delete this game</button><button class="secondary" data-act="close">Close</button></div>`);
  },
  undo() {
    const g = game(), r = g.rounds.pop();
    g.draft = cleanRound(g.type, r.h ? { ...r, sel: 'h' } : { ...r, ok: [true, true, true, true] }, true);
    closeSheet(); update(); toast('Last round is open again. Fix it and submit.');
  },
  rematch() { const g = game(); closeSheet(); createGame(g.type, [...g.players], g.teams, g.limit); },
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
