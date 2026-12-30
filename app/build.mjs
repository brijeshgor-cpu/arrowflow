// Copies the game into app/www for the iPhone app. The game itself (../index.html) is not changed.
// The game's inline script moves to game.js so boot.js can connect Apple's purchases first, then start it.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const here = new URL('./', import.meta.url), root = new URL('../', here), www = new URL('www/', here);
rmSync(www, { recursive: true, force: true }); mkdirSync(new URL('vendor/', www), { recursive: true });
cpSync(new URL('icons', root), new URL('icons', www), { recursive: true });
cpSync(new URL('web/boot.js', here), new URL('boot.js', www));
cpSync(new URL('node_modules/@capacitor/core/dist/index.js', here), new URL('vendor/capacitor.js', www));
let html = readFileSync(new URL('index.html', root), 'utf8');
const m = html.match(/\n<script>\n([\s\S]*)\n<\/script>\n<\/body>/);
if (!m) throw new Error('index.html: the game script block was not found');
// The App Store name is Arrowcalm (ArrowFlow was taken there); the web game keeps ArrowFlow.
const NAME = 'Arrowcalm', rename = (t) => t.replace(/ArrowFlow/g, NAME);
writeFileSync(new URL('game.js', www), rename(m[1]) + '\n');
html = html.replace(m[0], '\n<script type="module" src="boot.js"></script>\n</body>');
const swap = (re, b) => { if (!re.test(html)) throw new Error(`index.html no longer matches ${re}`); html = html.replace(re, b); };
swap(/<link rel="manifest"[^>]*>\n/, '');
html = html.replace(/<meta name="claude:search"[^>]*>\n/, '');
writeFileSync(new URL('index.html', www), rename(html));
// The App Store version follows the game's VERSION (v1.27 -> 1.27.0); every upload needs a new build number.
const v = (html.match(/VERSION = 'v([\d.]+)'/) || m[1].match(/VERSION = 'v([\d.]+)'/))[1], version = v.split('.').concat('0', '0').slice(0, 3).join('.');
const proj = new URL('ios/App/App.xcodeproj/project.pbxproj', here);
let project = readFileSync(proj, 'utf8').replace(/MARKETING_VERSION = [\d.]+;/g, `MARKETING_VERSION = ${version};`);
if (process.env.BUILD_NUMBER) project = project.replace(/CURRENT_PROJECT_VERSION = \d+;/g, `CURRENT_PROJECT_VERSION = ${+process.env.BUILD_NUMBER};`);
writeFileSync(proj, project);
console.log(`${NAME} ${version} copied to app/www`);
