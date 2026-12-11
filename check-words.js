// Controleert dat elk 3-punten woord het 1-punt woord bevat, en dat er geen dubbele kaartjes zijn.
// Gebruik: node check-words.js
global.window = {};
require('./words.js');
const norm = s => s.toLowerCase().replace(/[^a-zà-ÿ]/g, '').replace(/(aa|ee|oo|uu)/g, m => m[0]);
let bad = 0;
for (const [lang, deck] of Object.entries(window.DECKS)) {
  const seen = new Set();
  for (const [easy, hard] of deck) {
    if (!norm(hard).includes(norm(easy))) { console.log(`${lang}: "${hard}" bevat "${easy}" niet`); bad++; }
    if (seen.has(easy)) { console.log(`${lang}: dubbel 1-punt woord "${easy}"`); bad++; }
    seen.add(easy);
  }
  console.log(`${lang}: ${deck.length} kaartjes`);
}
process.exit(bad ? 1 : 0);
