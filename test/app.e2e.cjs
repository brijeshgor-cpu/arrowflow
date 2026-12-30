// Runs the iPhone app's files (app/www, from `npm run build` in app/) in Chromium with fake Apple plugins.
// Checks: levels 1-20 free, level 21 shows the unlock, buying opens 21+, restore after reinstall, daily stays free.
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const www = path.join(__dirname, '..', 'app', 'www');
const MOCK = `
const S = globalThis.__mock = globalThis.__mock || { owned: JSON.parse(localStorage.getItem('mock-apple') || '[]'), buys: 0, prefs: {} };
const save = () => localStorage.setItem('mock-apple', JSON.stringify(S.owned));
const plugins = {
  NativePurchases: {
    getPurchases: async () => ({ purchases: S.owned.map((productIdentifier) => ({ productIdentifier })) }),
    getProducts: async () => ({ products: [{ identifier: 'com.bg27studios.arrowflow.full', priceString: '£3.99' }] }),
    purchaseProduct: async ({ productIdentifier }) => { S.buys++; if (S.cancel) throw new Error('User cancelled'); S.owned.push(productIdentifier); save(); return {}; },
    restorePurchases: async () => ({}), addListener: () => ({ remove() {} }),
  },
  Preferences: { get: async ({ key }) => ({ value: S.prefs[key] ?? null }), set: async ({ key, value }) => { S.prefs[key] = value; } },
  Haptics: { impact: async () => { S.haptics = (S.haptics || 0) + 1; }, notification: async () => { S.haptics = (S.haptics || 0) + 1; } },
};
export const registerPlugin = (n) => plugins[n];`;
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/vendor/capacitor.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(MOCK); }
  const f = path.join(www, u === '/' ? 'index.html' : u);
  if (!f.startsWith(www) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': { '.js': 'text/javascript', '.html': 'text/html', '.png': 'image/png', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const ok = (c, m) => { if (!c) { console.error('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
(async () => {
  const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['iPhone 15 Pro'] }); const p = await ctx.newPage();
  const errs = [], net = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('request', (q) => { if (/workers\.dev/.test(q.url())) net.push(q.url()); });
  await p.addInitScript(() => { localStorage.setItem('af-tipped', '1'); localStorage.setItem('af-dtip', '1'); });
  const st = () => p.evaluate(() => ({ menu: !document.getElementById('menu').hidden, sheets: [...document.querySelectorAll('.sheet.on')].map((e) => e.id).join(','), lvl: window.__arrowflow.S?.level, go: document.getElementById('mcGo').textContent }));
  await p.goto(url + '?level=200'); await p.waitForTimeout(1200);
  let s = await st(); ok(s.go === 'Play level 1' && s.lvl === 1, `fresh start, test runs off in the app: ${s.go}`);
  // Jump progress to level 20 cleared
  await p.evaluate(() => { localStorage.setItem('arrowflow-level', '21'); localStorage.setItem('af-unlocked', '21'); }); await p.reload(); await p.waitForTimeout(1200);
  s = await st(); ok(s.go === 'Unlock level 21' && s.lvl === 20, `after 20 levels the menu offers the unlock (${s.go}, board ${s.lvl})`);
  await p.click('#mcGo'); await p.waitForTimeout(500); s = await st();
  ok(s.sheets === 'buy' && !s.menu, 'tapping it opens the unlock sheet');
  ok((await p.textContent('#buyB')).includes('£3.99'), 'price from Apple on the button: ' + await p.textContent('#buyB'));
  await p.click('#buyX'); await p.waitForTimeout(400);
  await p.evaluate(() => window.__arrowflow.load(21)); await p.waitForTimeout(400); s = await st();
  ok(s.sheets === 'buy' && s.lvl === 20, 'loading level 21 any other way also shows the sheet and keeps level 20');
  await p.click('#buyX'); await p.waitForTimeout(300);
  await p.click('#gear'); await p.waitForTimeout(500);
  ok(await p.isVisible('#setBuy') && await p.isVisible('#setRestore'), 'Settings shows Unlock and Restore');
  await p.click('#setDone'); await p.waitForTimeout(300);
  // Daily stays free
  await p.evaluate(() => document.getElementById('menuBtn').click()); await p.waitForTimeout(400);
  await p.click('#mdGo'); await p.waitForTimeout(800); s = await st();
  ok(!s.sheets && !s.menu && s.lvl === 0, 'daily puzzle plays without paying');
  ok(!(await p.isVisible('#lbBtn')), 'no leaderboard button on the daily board in the app');
  await p.evaluate(() => { const h = { [Math.floor(Date.now() / 864e5) - 1]: { s: 95, w: 1, t: 105 } }; localStorage.setItem('af-dhist', JSON.stringify(h)); document.getElementById('lbBtn').click(); }); await p.waitForTimeout(400);
  ok(await p.isVisible('#lb') && !(await p.isVisible('#lbList')) && !(await p.isVisible('#lbForm')) && !(await p.isVisible('#lbDay')), 'the daily sheet shows only your own result: ' + await p.textContent('#lbSub'));
  ok((await p.textContent('#lbSub')).includes('best 1:45'), 'it gives your best time');
  await p.click('#lbDone'); await p.waitForTimeout(300);
  await p.evaluate(() => document.getElementById('menuBtn').click()); await p.waitForTimeout(400);
  ok(!(await p.isVisible('#mdLb')) && (await p.textContent('#mdLbTxt')).includes('best time'), 'menu: no Leaderboard link, text about your best time');
  await p.evaluate(() => document.getElementById('menuBtn').click()); await p.waitForTimeout(300);
  await p.evaluate(() => { document.getElementById('menu').hidden || document.getElementById('mdGo').click(); }); await p.waitForTimeout(400);
  // Cancel, then buy
  await p.evaluate(() => { __mock.cancel = true; document.getElementById('menuBtn').click(); }); await p.waitForTimeout(400);
  await p.click('#mcGo'); await p.waitForTimeout(400); await p.click('#buyB'); await p.waitForTimeout(500); s = await st();
  ok(s.sheets === 'buy', 'cancelling at Apple keeps the sheet open');
  await p.evaluate(() => { __mock.cancel = false; }); await p.click('#buyB'); await p.waitForTimeout(800); s = await st();
  ok(!s.sheets, 'buying closes the sheet');
  await p.evaluate(() => document.getElementById('menuBtn').click()); await p.waitForTimeout(400); s = await st();
  ok(s.go === 'Play level 21', 'menu now plays level 21: ' + s.go);
  await p.click('#mcGo'); await p.waitForTimeout(600); s = await st(); ok(s.lvl === 21 && !s.sheets, 'level 21 loads');
  await p.click('#gear'); await p.waitForTimeout(400); ok(!(await p.isVisible('#setBuy')), 'Settings hides Unlock once bought'); await p.click('#setDone');
  // "Reinstall": app storage wiped, purchase still with Apple
  await p.evaluate(() => { const a = localStorage.getItem('mock-apple'); localStorage.clear(); localStorage.setItem('mock-apple', a); localStorage.setItem('af-tipped', '1'); localStorage.setItem('arrowflow-level', '30'); });
  await p.reload(); await p.waitForTimeout(1500); s = await st();
  ok(s.go.startsWith('Play level 30') || s.go.startsWith('Continue level 30'), 'after reinstall Apple still reports the purchase: ' + s.go);
  await p.evaluate(() => { localStorage.setItem('mock-apple', '[]'); }); await p.reload(); await p.waitForTimeout(1500);
  s = await st(); ok(s.go === 'Unlock level 30', 'without a purchase on record it locks again: ' + s.go);
  await p.evaluate(() => { localStorage.setItem('mock-apple', '["com.bg27studios.arrowflow.full"]'); __mock.owned = ['com.bg27studios.arrowflow.full']; });
  await p.click('#mcGo'); await p.waitForTimeout(400); await p.click('#buyR'); await p.waitForTimeout(800); s = await st();
  ok(!s.sheets && s.lvl === 30, 'Restore purchase unlocks and moves on: level ' + s.lvl);
  ok(await p.evaluate(async () => { await AF_NATIVE.haptic('win'); return __mock.haptics > 0; }), 'haptics reach the native plugin');
  ok(!net.length, 'the app never contacts the leaderboard server ' + net.join(' '));
  ok(!errs.length, 'no page errors ' + errs.join(' | '));
  await b.close(); srv.close();
})();
