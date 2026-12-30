// Leaderboard nickname filter. Pasted into the Worker by build.py (at the NICK marker); also loaded by test/nickname.test.cjs.
// Catches swear words, slurs and sexual terms, including spaced-out, accented, repeated-letter and number-for-letter spellings
// ("f u c k", "fúck", "fuuuck", "fvck", "sh1t"). Short words that hide inside ordinary ones (cock in peacock, sex in Essex)
// only count as a whole word. Names reported to bg27studios@proton.me go in the KV key cfg:banned (see README).
const NICK_LEET = { 0: 'o', 1: 'i', 2: 'z', 3: 'e', 4: 'a', 5: 's', 6: 'g', 7: 't', 8: 'b', 9: 'g', '@': 'a', $: 's', '!': 'i', '|': 'i', '+': 't' };
// Matched anywhere, even inside a longer name
const NICK_ANY = ['fuck', 'fuk', 'fck', 'phuck', 'shit', 'cunt', 'kunt', 'nigg', 'nigga', 'nigr', 'faggot', 'fagot', 'retard', 'twat', 'wanker', 'wanking', 'bollock', 'bitch', 'biatch', 'whore', 'slut', 'pussy', 'porn', 'nazi', 'hitler', 'kike', 'tranny', 'jizz', 'penis', 'vagina', 'boob', 'asshole', 'ashole', 'arsehole', 'bastard', 'bellend', 'piss', 'dildo', 'blowjob', 'handjob', 'rimjob', 'cumshot', 'masturb', 'orgasm', 'clit', 'testicle', 'scrotum', 'sperm', 'motherf', 'paedo', 'molest', 'incest', 'bestial', 'kkk', 'jihad', 'terroris', 'suicide', 'killyourself', 'skank', 'tosser', 'minge', 'nonce', 'spunk', 'knobhead', 'dickhead', 'cocksuck', 'wetback', 'raghead', 'towelhead', 'sandnig', 'beaner', 'gyppo', 'pikey', 'golliwog'];
// Matched only as a whole word (or the whole name), because they hide inside ordinary words
const NICK_WORD = ['dick', 'dik', 'cock', 'cok', 'rape', 'raping', 'rapist', 'spic', 'chink', 'paki', 'coon', 'dyke', 'cum', 'anal', 'anus', 'sex', 'sexy', 'tit', 'tits', 'titty', 'arse', 'ass', 'asses', 'knob', 'prick', 'hoe', 'hoes', 'homo', 'fag', 'fags', 'jap', 'wop', 'nig', 'niger', 'negro', 'poon', 'puss', 'muff', 'turd', 'lesbo', 'tard', 'thot', 'milf', 'xxx', 'nude', 'nudes', 'naked', 'horny', 'wank', 'heil', 'sieg', 'isis', 'semen', 'shag', 'pedo', 'kys'];
// Names that could pass for us or for Apple
const NICK_RESERVED = ['admin', 'administrator', 'moderator', 'mod', 'arrowflow', 'bg27', 'bg27studios', 'bgstudios', 'official', 'apple', 'support', 'staff', 'system', 'developer', 'dev', 'owner'];
const nickLetters = (s) => String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[0-9@$!|+]/g, (c) => NICK_LEET[c] || c);
const nickSquash = (s) => s.replace(/[^a-z]/g, '');
const nickCollapse = (s) => s.replace(/([a-z])\1+/g, '$1');
const nickSafe = (x) => NICK_SAFE.reduce((a, w) => a.split(w).join('_'), x);
const nameOkOne = (l) => {
  const sq = nickSquash(l), co = nickCollapse(sq);
  if (!sq) return true;
  if (NICK_RESERVED.includes(sq) || NICK_RESERVED.includes(co)) return false;
  const sqs = nickSafe(sq), cos = nickSafe(co);
  for (const t of NICK_ANY) { if (sqs.includes(t)) return false; const c = nickCollapse(t); if (c.length >= 4 && cos.includes(c)) return false; }
  const parts = l.split(/[^a-z]+/).filter(Boolean), words = parts.slice(), cw = parts.map(nickCollapse);
  if (parts.length > 1 && parts.every((w) => w.length <= 2)) { words.push(sq); cw.push(co); } // spaced out: "f u c k", "s e x"
  for (const t of NICK_WORD) { const c = nickCollapse(t); if (sq === t || words.includes(t) || (c.length >= 3 && (co === c || cw.includes(c)))) return false; }
  // a whole-word term at the start or end of a run-together name ("bigdick", "cockmaster")
  for (const t of NICK_WORD) if (t.length >= 4 && (sqs.startsWith(t) || sqs.endsWith(t))) return false;
  return true;
};
const nameOk = (name) => {
  const raw = String(name).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (NICK_RESERVED.includes(raw)) return false; // "BG27" before digits turn into letters
  const l = nickLetters(name); return nameOkOne(l) && nameOkOne(l.replace(/v/g, 'u'));
};
// Ordinary words that start or end with a whole-word term, so they are not caught by the start/end rule
const NICK_SAFE = ['dickens', 'dickinson', 'dickson', 'benedick', 'cockney', 'cockpit', 'cocktail', 'cockatoo', 'cockerel', 'cockle', 'peacock', 'hancock', 'woodcock', 'shuttlecock', 'grape', 'drape', 'scrape', 'therapist', 'canal', 'banal', 'analys', 'analog', 'sussex', 'essex', 'wessex', 'middlesex', 'unisex', 'sextet', 'sexton', 'massive', 'classic', 'passion', 'assassin', 'bass', 'brass', 'grass', 'glass', 'class', 'knobbly', 'scunthorpe', 'montenegro', 'nigeria', 'torpedo', 'basement', 'crisis', 'sheila', 'siegfried', 'swanky', 'skyscraper', 'spicy', 'spice', 'pakistan', 'raccoon', 'cocoon', 'tycoon', 'custard', 'mustard', 'leotard', 'janus', 'uranus', 'parse', 'sparse', 'coarse', 'hoarse', 'muffin', 'homogen', 'spoon', 'harpoon', 'lampoon', 'penistone', 'peniston', 'shaggy', 'snigger', 'shitake', 'shiitake', 'dickie', 'cockburn', 'hitchcock'];
if (typeof module !== 'undefined') module.exports = { nameOk };
