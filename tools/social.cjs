// Makes the "out now" social images from the iPhone app's own boards. Run `npm run build` in app/ first.
// Usage: OUT=folder node tools/social.cjs   (default: social/). Sizes: Instagram 1080x1350, X 1600x900, Story 1080x1920.
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(root, 'app', 'www'), out = path.resolve(process.env.OUT || 'social'); fs.mkdirSync(out, { recursive: true });
const MOCK = `const plugins = { NativePurchases: { getPurchases: async () => ({ purchases: [{ productIdentifier: 'com.bg27studios.arrowflow.full' }] }), getProducts: async () => ({ products: [] }), addListener: () => ({}) }, Preferences: { get: async () => ({ value: null }), set: async () => {} }, Haptics: {} }; export const registerPlugin = (n) => plugins[n];`;
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/vendor/capacitor.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(MOCK); } const f = path.join(www, u === '/' ? 'index.html' : u); if (!f.startsWith(www) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.js': 'text/javascript', '.html': 'text/html', '.png': 'image/png', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const SIZES = { instagram: [1080, 1350], x: [1600, 900], story: [1080, 1920] };
const icon = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'icons', 'icon-1024.png')).toString('base64');
const DARK = { bg: '#0E0F12', ink: '#F2F2F4', mute: '#9A9CA5', pop: '#3FD08A' }, LIGHT = { bg: '#F1F0EA', ink: '#15161A', mute: '#5E6068', pop: '#11895A' };
// [file, theme, headline, subline, footer note, board: [level, lines to clear, line colour], sizes]
const POSTS = [
  ['1-out-now', DARK, 'Slide every<br>line out.', 'A calm arrow puzzle with no ads. 500 levels and a new puzzle every day.', 'Out now on iPhone', [60, 9, 'def'], ['instagram', 'x', 'story']],
  ['2-shapes', LIGHT, 'Boards in<br>every shape.', 'Diamonds, hearts, waves and more. No ads, ever.', 'On the App Store', [43, 0, 'def'], ['instagram', 'x']],
  ['3-free', DARK, 'No ads.<br>Just puzzles.', '20 levels free. One payment unlocks the other 480. No subscription, no account.', 'Out now on iPhone', [150, 14, 'green'], ['instagram', 'x']],
  ['4-daily', LIGHT, 'A new puzzle<br>every day.', 'Free, forever, and no ads. Beat your best time and keep your streak.', 'On the App Store', [110, 0, 'blue'], ['instagram', 'story']],
];
async function board(b, level, k, lc, dark) {
  const c = await b.newContext({ viewport: { width: 760, height: 1300 }, deviceScaleFactor: 3, colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' }), p = await c.newPage();
  await p.addInitScript((lc) => { localStorage.setItem('af-tipped', '1'); localStorage.setItem('af-lc', lc); }, lc);
  await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(900);
  if (await p.isVisible('#mcGo')) { await p.click('#mcGo'); await p.waitForTimeout(300); }
  await p.evaluate((n) => { localStorage.setItem('af-unlocked', String(n)); window.__arrowflow.load(n); }, level); await p.waitForTimeout(500);
  for (let i = 0; i < k; i++) { await p.evaluate(() => { const A = window.__arrowflow, a = A.L.arrows.find((x) => !A.S.gone.includes(x.id) && !A.blocker(x).hit); document.querySelector(`g.arrow[data-id="${a.id}"]`).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }); await p.waitForTimeout(260); }
  await p.waitForTimeout(700);
  await p.addStyleTag({ content: 'html,body,.stage{background:transparent!important} .dot{opacity:.55}' });
  // Crop to the lines themselves (the board element has empty space around them)
  const box = await p.evaluate(() => { let l = 1e9, t = 1e9, r = -1e9, btm = -1e9; document.querySelectorAll('#board g.arrow, #board .dot').forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width && !q.height) return; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); btm = Math.max(btm, q.bottom); }); return { x: l - 6, y: t - 6, width: r - l + 12, height: btm - t + 12 }; });
  const png = await p.screenshot({ omitBackground: true, clip: box }); await c.close(); return 'data:image/png;base64,' + png.toString('base64');
}
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [file, T, h, sub, note, [lv, k, lc], sizes] of POSTS) {
    const img = await board(b, lv, k, lc, T === DARK);
    for (const s of sizes) {
      const [W, H] = SIZES[s], x = s === 'x', st = s === 'story';
      const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
      const head = `<div class="txt"><h1>${h}</h1><p>${sub}</p></div>`, art = `<div class="art"><img src="${img}"></div>`;
      await p.setContent(`<style>
        *{box-sizing:border-box}body{margin:0;width:${W}px;height:${H}px;background:${T.bg};color:${T.ink};font-family:Inter,sans-serif;position:relative;overflow:hidden}
        h1{margin:0;font:700 ${x ? 96 : st ? 128 : 112}px/1 'Inter Display',Inter,sans-serif;letter-spacing:-.04em}
        p{margin:${x ? 26 : 30}px 0 0;font:500 ${x ? 34 : 38}px/1.3 Inter,sans-serif;color:${T.mute};max-width:${x ? 640 : 900}px}
        .txt{position:absolute;${x ? 'left:84px;top:110px;width:760px' : `left:80px;right:80px;top:${st ? 250 : 96}px`}}
        .art{position:absolute;display:flex;align-items:center;justify-content:center;${x ? 'left:900px;right:70px;top:70px;bottom:70px' : st ? 'left:60px;right:60px;top:700px;bottom:440px' : 'left:70px;right:70px;top:480px;bottom:240px'}}
        .art img{max-width:100%;max-height:100%;display:block}
        footer{position:absolute;left:${x ? 84 : 80}px;right:${x ? 84 : 80}px;bottom:${st ? 230 : x ? 90 : 80}px;display:flex;align-items:center;gap:24px}
        footer img{width:${st ? 120 : 96}px;height:${st ? 120 : 96}px;border-radius:22%;${T === LIGHT ? '' : 'box-shadow:0 0 0 2px #ffffff22'}}
        footer b{display:block;font:700 ${st ? 54 : 46}px/1 'Inter Display',Inter,sans-serif;letter-spacing:-.03em}
        footer .na{margin-left:auto;padding:${st ? 18 : 14}px ${st ? 34 : 28}px;border-radius:999px;border:3px solid ${T.pop};color:${T.pop};font:700 ${st ? 40 : 34}px/1 Inter,sans-serif;letter-spacing:-.01em;white-space:nowrap}
        footer span{display:block;margin-top:8px;font:600 ${st ? 34 : 30}px/1.2 Inter,sans-serif;color:${T.pop}}
        ${x ? 'footer{right:auto;width:700px}' : ''}
      </style><body>${head}${art}<footer><img src="${icon}"><div><b>Pointivo</b><span>${note}</span></div><em class="na" style="font-style:normal">No ads</em></footer></body>`);
      await p.evaluate(() => document.fonts.ready);
      const over = await p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(), t = r('.txt'), a = r('.art img'), f = r('footer .na'); const hit = (m, n) => m.left < n.right && n.left < m.right && m.top < n.bottom && n.top < m.bottom; return [hit(t, a) && 'text/board', hit(f, a) && 'footer/board', hit(t, f) && 'text/footer', (t.bottom > innerHeight || f.bottom > innerHeight) && 'off edge'].filter(Boolean); });
      if (over.length) { bad++; console.log(file, s, over); }
      await p.screenshot({ path: path.join(out, `${file}-${s}.png`) }); await p.context().close();
    }
    console.log('made', file);
  }
  await b.close(); srv.close(); console.log(bad ? bad + ' to fix' : 'ok');
})();
