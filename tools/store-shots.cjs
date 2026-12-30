// Makes the App Store screenshots (1320 x 2868, the 6.9-inch size) from the iPhone app's files.
// Run `npm run build` in app/ first. Usage: OUT=folder node tools/store-shots.cjs  (default: store-shots/)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const www = path.join(__dirname, '..', 'app', 'www'), out = path.resolve(process.env.OUT || 'store-shots'); fs.mkdirSync(out, { recursive: true });
const MOCK = `const plugins = { NativePurchases: { getPurchases: async () => ({ purchases: [] }), getProducts: async () => ({ products: [{ identifier: 'com.bg27studios.arrowflow.full', priceString: '£3.99' }] }), addListener: () => ({}) }, Preferences: { get: async () => ({ value: null }), set: async () => {} }, Haptics: {} }; export const registerPlugin = (n) => plugins[n];`;
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/vendor/capacitor.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(MOCK); } const f = path.join(www, u === '/' ? 'index.html' : u); if (!f.startsWith(www) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.js': 'text/javascript', '.html': 'text/html', '.png': 'image/png', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
// [file, headline, subline, theme, setup]
const SLIDES = [
  ['1-play', 'Slide every line out', 'In the right order. Three lives a level.', 'light', async (p) => { await lv(p, 60); await clear(p, 9); }],
  ['2-hint', 'Stuck? Ask for a hint', 'It shows a line that can move now.', 'dark', async (p) => { await lv(p, 34); await clear(p, 4); await p.click('#hint'); await p.waitForTimeout(350); }],
  ['3-shapes', 'Boards in every shape', 'Diamonds, hearts, waves and more.', 'light', async (p) => { await lv(p, 18); await p.evaluate(() => window.__arrowflow.setCell(1)); await p.waitForTimeout(300); }],
  ['4-daily', 'A new puzzle every day', 'Race the clock and climb the leaderboard.', 'dark', async (p) => { await lv(p, 120); await p.evaluate(() => document.getElementById('menuBtn').click()); await p.waitForTimeout(500); }],
  ['5-deep', '500 levels to master', 'From gentle to deep. 20 free to start.', 'light', async (p) => { await lv(p, 150); await clear(p, 14); }],
  ['6-calm', 'Calm by design', 'Soft music, light and dark, eight line colours.', 'dark', async (p) => { await lv(p, 12); await p.click('#gear'); await p.waitForTimeout(600); }],
];
async function lv(p, n) { await p.evaluate((n) => { localStorage.setItem('arrowflow-level', String(n)); localStorage.setItem('af-unlocked', String(n)); window.__arrowflow.load(n); }, n); await p.waitForTimeout(500); }
// Clears k lines that can move, the way a player would (keyboard Enter on the line).
async function clear(p, k) { for (let i = 0; i < k; i++) { await p.evaluate(() => { const A = window.__arrowflow, a = A.L.arrows.find((b) => !A.S.gone.includes(b.id) && !A.blocker(b).hit); document.querySelector(`g.arrow[data-id="${a.id}"]`).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }); await p.waitForTimeout(280); } await p.waitForTimeout(600); }
(async () => {
  const b = await chromium.launch(), port = srv.address().port, errors = [];
  for (const [file, h, sub, theme, setup] of SLIDES) {
    const c = await b.newContext({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, colorScheme: theme, reducedMotion: 'reduce' }), p = await c.newPage();
    p.on('pageerror', (e) => errors.push(e.message));
    await p.addInitScript(() => { localStorage.setItem('af-tipped', '1'); localStorage.setItem('af-dtip', '1'); });
    // Screenshots show the full game, so pretend it is owned
    await p.route('**/vendor/capacitor.js', (r) => r.fulfill({ contentType: 'text/javascript', body: MOCK.replace('purchases: []', "purchases: [{ productIdentifier: 'com.bg27studios.arrowflow.full' }]") }));
    await p.goto(`http://localhost:${port}/`); await p.waitForTimeout(1000);
    if (await p.isVisible('#mcGo')) { await p.click('#mcGo'); await p.waitForTimeout(400); }
    await setup(p);
    const shot = (await p.screenshot()).toString('base64'); await c.close();
    const dark = theme === 'dark', bg = dark ? '#0E0F12' : '#F1F0EA', ink = dark ? '#ECECEF' : '#15161A', mute = dark ? '#9A9CA5' : '#5E6068';
    const s = await (await b.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3 })).newPage();
    await s.setContent(`<body style="margin:0;width:440px;height:956px;background:${bg};font-family:Inter,sans-serif;display:flex;flex-direction:column;align-items:center;overflow:hidden">
      <div style="padding:52px 30px 24px;text-align:center"><div style="font:700 36px/1.05 'Inter Display',Inter,sans-serif;letter-spacing:-.03em;color:${ink}">${h}</div><div style="margin-top:12px;font:500 17px/1.35 Inter,sans-serif;color:${mute}">${sub}</div></div>
      <div style="width:356px;border-radius:52px;padding:10px;background:${dark ? '#2A2C33' : '#15161A'};box-shadow:0 30px 60px -30px rgba(0,0,0,.5)"><img src="data:image/png;base64,${shot}" style="display:block;width:336px;height:730px;object-fit:cover;object-position:top;border-radius:43px"></div></body>`);
    await s.screenshot({ path: path.join(out, file + '.png') }); await s.context().close();
    console.log('made', file);
  }
  await b.close(); srv.close(); if (errors.length) { console.error(errors); process.exitCode = 1; }
})();
