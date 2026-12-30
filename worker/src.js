// ArrowFlow daily leaderboard (Cloudflare Worker + KV). Built by build.py, which pastes the game's
// level generator from index.html in place of the GEN marker, so the server rebuilds the exact board.
// Routes: GET /api/start?day=D (start token), GET /api/board?day=D, POST /api/score.
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
/*GEN*/
/*NICK*/
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
const json = (o, status = 200, extra = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...CORS, ...extra } });
const utcDay = () => Math.floor(Date.now() / 86400000);
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const sha = async (t) => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));
const newKey = () => hex(crypto.getRandomValues(new Uint8Array(18)));
let SECRET = null;
const secret = async (env) => {
  if (SECRET) return SECRET;
  let s = await env.KV.get('cfg:secret');
  if (!s) { s = newKey() + newKey(); await env.KV.put('cfg:secret', s); }
  return (SECRET = await crypto.subtle.importKey('raw', enc.encode(s), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']));
};
const hmac = async (env, msg) => hex(await crypto.subtle.sign('HMAC', await secret(env), enc.encode(msg))).slice(0, 32);
const dayKey = (d) => `day:${d}`, nickKey = (n) => `nick:${n.toLowerCase()}`;
const BOARDS = new Map();
const boardFor = (d) => { if (!BOARDS.has(d)) { if (BOARDS.size > 4) BOARDS.clear(); BOARDS.set(d, buildDaily(d)); } return BOARDS.get(d); };
const cmp = (a, b) => a.t - b.t || a.w - b.w || a.at - b.at;
// Names that fail the filter, or that were reported and added to cfg:banned, show as "Player".
const shown = (n, banned) => (nameOk(n) && !banned.has(n.toLowerCase()) ? n : 'Player');
const ranked = (rows, banned = new Set()) => { rows.sort(cmp); let r = 0; return rows.map((e, i) => ({ rank: i && rows[i - 1].t === e.t && rows[i - 1].w === e.w ? r : (r = i + 1), name: shown(e.name, banned), t: e.t, w: e.w })); };
const bannedSet = async (env) => new Set(((await env.KV.get('cfg:banned', 'json')) || []).map((n) => String(n).toLowerCase()));

// Replay the taps on the day's board: every tap must be a line still on the board; blocked taps count as
// wrong (+10 s each); the board must end empty.
const replay = (L, seq) => {
  const { cols, rows, arrows } = L, n = arrows.length;
  if (!Array.isArray(seq) || seq.length < n || seq.length > n + 2000) return null;
  const grid = new Int32Array(cols * rows).fill(-1), gone = new Uint8Array(n);
  arrows.forEach((a) => a.cells.forEach(([x, y]) => (grid[y * cols + x] = a.id)));
  let wrong = 0, left = n;
  for (const id of seq) {
    if (!Number.isInteger(id) || id < 0 || id >= n || gone[id]) return null;
    const a = arrows[id], [hx, hy] = a.cells[a.cells.length - 1];
    let x = hx + a.dir[0], y = hy + a.dir[1], hit = false;
    while (x >= 0 && y >= 0 && x < cols && y < rows) { const o = grid[y * cols + x]; if (o >= 0 && !gone[o]) { hit = true; break; } x += a.dir[0]; y += a.dir[1]; }
    if (hit) { wrong++; continue; }
    gone[id] = 1; left--;
  }
  return left === 0 ? { wrong, n } : null;
};

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const today = utcDay(), day = Number(url.searchParams.get('day'));
    if (req.method === 'GET' && url.pathname === '/api/start') {
      if (day !== today) return json({ error: 'That puzzle is not today\'s.' }, 400);
      const ts = Date.now();
      return json({ token: `${day}.${ts}.${await hmac(env, `${day}.${ts}`)}` }, 200, { 'cache-control': 'no-store' });
    }
    if (req.method === 'GET' && url.pathname === '/api/board') {
      if (!Number.isInteger(day) || day < DAILY_START || day > today) return json({ error: 'Unknown day.' }, 400);
      const rows = (await env.KV.get(dayKey(day), 'json')) || [];
      return json({ day, total: rows.length, entries: ranked(rows, await bannedSet(env)).slice(0, 100) }, 200, { 'cache-control': 'max-age=15' });
    }
    if (req.method === 'POST' && url.pathname === '/api/score') {
      let b; try { b = await req.json(); } catch (e) { return json({ error: 'Bad request.' }, 400); }
      const d = b && b.day;
      if (!Number.isInteger(d) || d < DAILY_START || d > today || d < today - 1) return json({ error: 'That puzzle isn\'t open for times any more.' }, 400);
      const [td, ts, sig] = String(b.token || '').split('.');
      if (+td !== d || !ts || sig !== await hmac(env, `${td}.${ts}`)) return json({ error: 'This game wasn\'t started online, so it can\'t be ranked.' }, 400);
      const name = String(b.name || '').replace(/[^\p{L}\p{N} _.'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16);
      if (!name) return json({ error: 'Pick a nickname using letters and numbers.' }, 400);
      if (!nameOk(name) || (await bannedSet(env)).has(name.toLowerCase())) return json({ error: 'That nickname isn\'t allowed. Please pick another.', rejected: true }, 400);
      const r = replay(boardFor(d), b.seq);
      if (!r) return json({ error: 'That solve doesn\'t check out.' }, 400);
      const secs = Number(b.secs), elapsed = (Date.now() - Number(ts)) / 1000;
      if (!(secs >= Math.max(5, r.n * 0.2)) || secs > elapsed + 30) return json({ error: 'That time doesn\'t check out.' }, 400);
      const claim = await env.KV.get(nickKey(name), 'json');
      let key = null;
      if (claim && !(b.key && claim.hs.includes(await sha(String(b.key))))) return json({ error: `"${name}" belongs to another player. Pick another nickname.`, claimed: true }, 403);
      const rows = (await env.KV.get(dayKey(d), 'json')) || [];
      if (rows.some((e) => e.name.toLowerCase() === name.toLowerCase())) return json({ error: `"${name}" has already posted a time for this puzzle.`, already: true }, 409);
      if (rows.length >= 5000) return json({ error: 'Today\'s board is full.' }, 429);
      if (!claim) { key = newKey(); await env.KV.put(nickKey(name), JSON.stringify({ name, hs: [await sha(key)], at: Date.now() })); }
      const e = { name, t: Math.round(secs) + 10 * r.wrong, w: r.wrong, s: Math.round(secs), at: Date.now() };
      rows.push(e);
      await env.KV.put(dayKey(d), JSON.stringify(rows), { expirationTtl: 400 * 86400 });
      const list = ranked(rows.slice()), me = list.find((x) => x.name === name) || list[list.length - 1];
      return json({ ok: true, name, key, rank: me.rank, total: rows.length, t: e.t, w: e.w });
    }
    return json({ error: 'Not found' }, 404);
  },
};
