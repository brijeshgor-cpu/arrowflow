// Runs first in the iPhone app. Connects the game to Apple's purchases, haptics and storage, then starts it.
import { registerPlugin } from './vendor/capacitor.js';
const Store = registerPlugin('NativePurchases'), Prefs = registerPlugin('Preferences'), Haptics = registerPlugin('Haptics');
const FULL = 'com.bg27studios.arrowflow.full', PACK = 'com.bg27studios.arrowflow.pack1', SAVE = 'arrowflow.save', OWNED = 'arrowflow.owned', ids = [FULL, PACK];
const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
const read = async (key) => { try { return (await within(Prefs.get({ key }), 1500)).value; } catch { return null; } };

let owned = new Set(), prices = {};
const keepOwned = () => Prefs.set({ key: OWNED, value: JSON.stringify([...owned]) }).catch(() => {});
const changed = () => dispatchEvent(new Event('afshop'));
async function refresh() { // Apple's record of what this Apple Account owns now. Works offline; refunds drop out.
  const { purchases } = await Store.getPurchases({ onlyCurrentEntitlements: true });
  const now = new Set(purchases.filter((p) => !p.revocationDate).map((p) => p.productIdentifier).filter((i) => ids.includes(i)));
  const same = now.size === owned.size && [...now].every((i) => owned.has(i)); owned = now; keepOwned(); if (!same) changed();
}
async function loadPrices() { const { products } = await Store.getProducts({ productIdentifiers: ids, productType: 'inapp' }); for (const p of products) prices[p.identifier] = p.priceString; if (products.length) changed(); }
const shop = {
  owns: (id) => owned.has(id), price: (id) => prices[id] || null, loadPrices,
  async buy(id) { // 'bought' | 'cancelled' | 'pending' (Ask to Buy) | throws
    try { await Store.purchaseProduct({ productIdentifier: id, productType: 'inapp' }); }
    catch (e) { const m = String(e?.message || e); if (/cancel/i.test(m)) return 'cancelled'; if (/pending/i.test(m)) return 'pending'; throw e; }
    owned.add(id); keepOwned(); changed(); return 'bought';
  },
  async restore() { await Store.restorePurchases(); await refresh(); return owned.size > 0; },
};

// iOS may clear web storage when space is tight, so ArrowFlow's saved data is also copied to the app's own storage.
const KEYS = /^(af-|arrowflow-)/;
let timer;
const flush = () => { clearTimeout(timer); const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (KEYS.test(k)) o[k] = localStorage.getItem(k); } } catch {} Prefs.set({ key: SAVE, value: JSON.stringify(o) }).catch(() => {}); };
const backup = () => { clearTimeout(timer); timer = setTimeout(flush, 600); };
document.addEventListener('visibilitychange', () => (document.hidden ? flush() : refresh().catch(() => {}))); addEventListener('pagehide', flush);

const TAP = { tap: () => Haptics.impact({ style: 'LIGHT' }), bad: () => Haptics.notification({ type: 'WARNING' }), win: () => Haptics.notification({ type: 'SUCCESS' }) };
globalThis.AF_NATIVE = { shop, backup, haptic: (k) => TAP[k]?.().catch(() => {}) };

const [saved, had] = await Promise.all([read(SAVE), read(OWNED)]);
try { const o = JSON.parse(saved || '{}'); for (const k in o) if (KEYS.test(k) && localStorage.getItem(k) === null) localStorage.setItem(k, o[k]); } catch {}
try { owned = new Set(JSON.parse(had || '[]')); } catch {}
Store.addListener('transactionUpdated', () => refresh().catch(() => {}));
await within(refresh(), 1500).catch(() => {}); // a reinstalled app learns of the purchase before the first menu, if Apple answers quickly
const s = document.createElement('script'); s.src = 'game.js'; document.body.appendChild(s);
s.onload = () => { loadPrices().catch(() => {}); };
