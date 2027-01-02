/**
 * tests/test-christmas-hero.js
 * 
 * Comprehensive Verification Suite for CSA Books Kids — Hero Natale 2026
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('🎄 ESECUZIONE VERIFICA COMPLETA — HERO NATALE 2026...\n');

let errors = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error(`❌ FAILED: ${msg}`);
    errors++;
  } else {
    console.log(`  ✓ ${msg}`);
  }
}

// 1. Verifica esistenza file e asset
console.log('--- 1. Verifica Presenza Asset Copiati nel Progetto ---');
const campaignDir = path.join(__dirname, '..', 'assets', 'campaigns', 'christmas-2026');
assert(fs.existsSync(campaignDir), 'Directory assets/campaigns/christmas-2026 presente');

const bgDir = path.join(campaignDir, 'backgrounds');
const coversDir = path.join(campaignDir, 'covers');
assert(fs.existsSync(bgDir), 'Cartella backgrounds presente');
assert(fs.existsSync(coversDir), 'Cartella covers presente');

const expectedBgs = [
  '01-raccolte-desktop.png', '01-raccolte-mobile.png',
  '02-einstein-desktop.png', '02-einstein-mobile.png',
  '03-collana-desktop.png', '03-collana-mobile.png',
  '04-fano-desktop.png', '04-fano-mobile.png'
];
expectedBgs.forEach(bg => {
  assert(fs.existsSync(path.join(bgDir, bg)), `Sfondo ${bg} presente (${fs.statSync(path.join(bgDir, bg)).size} B)`);
});

const coverCount = fs.readdirSync(coversDir).length;
assert(coverCount >= 26, `Copertine originali presenti: ${coverCount} (minimo 26)`);

// 2. Caricamento configurazione campagna
console.log('\n--- 2. Caricamento e Validazione Configurazione Campagna ---');
const configPath = path.join(__dirname, '..', 'config', 'campaign-christmas-2026.js');
assert(fs.existsSync(configPath), 'File config/campaign-christmas-2026.js presente');

const configCode = fs.readFileSync(configPath, 'utf8');
const sandbox = { module: {}, console };
vm.createContext(sandbox);
vm.runInContext(configCode, sandbox);
const config = sandbox.CSA_CHRISTMAS_CAMPAIGN || sandbox.module.exports;

assert(Boolean(config), 'Configurazione CSA_CHRISTMAS_CAMPAIGN caricata');
assert(config.id === 'natale-2026', 'Identificativo campagna: natale-2026');
assert(config.enabled === true, 'Interruttore campagna: enabled = true');
assert(typeof config.isCampaignActive === 'function' && config.isCampaignActive() === true, 'Metodo isCampaignActive() operativo');

// 3. Regole linguistiche vincolanti
console.log('\n--- 3. Regole di Selezione Slide per Tutte le 9 Lingue ---');

// ITALIANO: 6 slide (sos-natale come prima slide)
const itSlides = config.getSlidesForLanguage('it');
assert(itSlides.length === 6, `Italiano: 6 slide previste (trovate: ${itSlides.length})`);
assert(itSlides[0].id === 'sos-natale', 'IT Slide 1: sos-natale');
assert(itSlides[0].covers.length === 1 && itSlides[0].covers[0].src.endsWith('/sos-natale-it.webp'), 'IT Slide 1: copertina SOS Natale');
assert(itSlides[0].title === 'SOS Natale!', 'IT Slide 1: Titolo "SOS Natale!"');
assert(itSlides[0].eyebrow === 'NOVITÀ DI NATALE', 'IT Slide 1: Eyebrow "NOVITÀ DI NATALE"');
assert(itSlides[0].badge === 'DAI 2 ANNI', 'IT Slide 1: Badge "DAI 2 ANNI"');
assert(itSlides[0].actions.length === 1 && itSlides[0].actions[0].text === 'Scopri il libro', 'IT Slide 1: Pulsante "Scopri il libro" presente');
assert(itSlides[0].actions[0].href === 'catalogo.html#book-csa-10-leo-bruno-natale', 'IT Slide 1: Link corretto a catalogo.html#book-csa-10-leo-bruno-natale');

const bussola = itSlides[1];
assert(bussola.id === '05-bussola', 'IT Slide 2: La bussola misteriosa');
assert(bussola.covers[0].src.endsWith('/bussola-it.webp'), 'IT Slide 2: copertina della Bussola');
assert(bussola.actions.length === 1 && bussola.actions[0].href ===
  'scuola.html?lang=it#book-la-bussola-misteriosa-matematica-2', 'IT Slide 2: pulsante apre la scheda della Bussola');

assert(itSlides[2].id === '01-raccolte', 'IT Slide 3: 01-raccolte');
assert(itSlides[2].covers.length === 2, 'IT Slide 3: 2 copertine (Raccolta Vol 1 e Vol 2)');
assert(itSlides[2].actions.length === 1 && itSlides[2].actions[0].text === 'Scopri', 'IT Slide 3: Singolo pulsante "Scopri" presente');

assert(itSlides[3].id === '02-einstein', 'IT Slide 4: 02-einstein');
assert(itSlides[3].covers.length === 1 && itSlides[3].covers[0].src.includes('einstein-it.png'), 'IT Slide 4: Copertina Einstein IT');
assert(itSlides[3].actions.length === 1 && itSlides[3].actions[0].text === 'Scopri', 'IT Slide 4: Singolo pulsante "Scopri" presente');

assert(itSlides[4].id === '03-collana', 'IT Slide 5: 03-collana');
assert(itSlides[4].covers.length === 3, `IT Slide 5: prime 3 copertine ordinate (trovate: ${itSlides[4].covers.length})`);
assert(itSlides[4].totalCount === 9, 'IT Slide 5: Conteggio totale dichiarato 9 episodi');
assert(itSlides[4].body.includes('9'), 'IT Slide 5: Testo cita 9 episodi');

assert(itSlides[5].id === '04-fano', 'IT Slide 6: 04-fano');
assert(itSlides[5].covers.length === 1 && itSlides[5].covers[0].src.includes('fano-it.png'), 'IT Slide 6: Copertina Fano IT');

// INGLESE: 4 slide (sos-natale, 01-raccolte, 02-einstein, 03-collana)
const enSlides = config.getSlidesForLanguage('en');
assert(enSlides.length === 4, `Inglese: 4 slide previste (trovate: ${enSlides.length})`);
assert(enSlides[0].id === 'sos-natale', 'EN Slide 1: sos-natale');
assert(enSlides[0].covers.length === 1 && enSlides[0].covers[0].src.endsWith('/sos-natale-en.webp'), 'EN Slide 1: copertina SOS Natale');
assert(enSlides[0].title === 'Save Santa!', 'EN Slide 1: Titolo "Save Santa!"');
assert(enSlides[0].eyebrow === 'CHRISTMAS NEW RELEASE', 'EN Slide 1: Eyebrow "CHRISTMAS NEW RELEASE"');
assert(enSlides[0].badge === 'AGES 2-5', 'EN Slide 1: Badge "AGES 2-5"');
assert(enSlides[0].actions.length === 1 && enSlides[0].actions[0].text === 'Discover the book', 'EN Slide 1: Pulsante "Discover the book" presente');
assert(enSlides[0].actions[0].href === 'catalogo.html?lang=en#book-csa-10-leo-bruno-natale', 'EN Slide 1: Link corretto a catalogo.html?lang=en#book-csa-10-leo-bruno-natale');

assert(enSlides[1].id === '01-raccolte', 'EN Slide 2: 01-raccolte');
assert(enSlides[1].covers.length === 2, 'EN Slide 2: 2 copertine (Raccolta Vol 1 e Vol 2 EN)');
assert(enSlides[1].covers[0].src.includes('csa-volume-1-en.png'), 'EN Slide 2: Copertina Raccolta Vol 1 EN');
assert(enSlides[1].covers[1].src.includes('csa-volume-2-en.png'), 'EN Slide 2: Copertina Raccolta Vol 2 EN');
assert(enSlides[1].actions.length === 1 && enSlides[1].actions[0].text === 'Discover', 'EN Slide 2: Singolo pulsante "Discover" presente');

assert(enSlides[2].id === '02-einstein', 'EN Slide 3: 02-einstein');
assert(enSlides[2].covers[0].src.includes('einstein-en.jpg'), 'EN Slide 3: Copertina Einstein EN');
assert(enSlides[3].id === '03-collana', 'EN Slide 4: 03-collana');
assert(enSlides[3].covers.length === 3, `EN Slide 4: prime 3 copertine ordinate (trovate: ${enSlides[3].covers.length})`);
assert(enSlides[3].totalCount === 8, 'EN Slide 4: Conteggio totale dichiarato 8 episodi');
assert(enSlides[3].body.includes('8'), 'EN Slide 4: Testo cita 8 storie');

// FRANCESE: 3 slide (01-raccolte, 02-einstein, 03-collana)
const frSlides = config.getSlidesForLanguage('fr');
assert(frSlides.length === 3, `Francese: 3 slide previste (trovate: ${frSlides.length})`);
assert(frSlides[0].id === '01-raccolte', 'FR Slide 1: 01-raccolte');
assert(frSlides[0].covers.length === 2, 'FR Slide 1: 2 copertine (Recueil Vol 1 e Vol 2 FR)');
assert(frSlides[0].covers[0].src.includes('csa-volume-1-fr.png'), 'FR Slide 1: Copertina Recueil Vol 1 FR');
assert(frSlides[0].covers[1].src.includes('csa-volume-2-fr.png'), 'FR Slide 1: Copertina Recueil Vol 2 FR');
assert(frSlides[1].id === '02-einstein', 'FR Slide 2: 02-einstein');
assert(frSlides[1].covers[0].src.includes('einstein-fr.png'), 'FR Slide 2: Copertina Einstein FR');
assert(frSlides[2].id === '03-collana', 'FR Slide 3: 03-collana');
assert(frSlides[2].covers.length === 3, 'FR Slide 3: esattamente 3 copertine francesi');
assert(frSlides[2].totalCount === 3, 'FR Slide 3: Conteggio totale dichiarato 3 episodi');
assert(frSlides[2].body.includes('3'), 'FR Slide 3: Testo cita 3 storie');

// SPAGNOLO: 3 slide (01-raccolte, 02-einstein, 03-collana)
const esSlides = config.getSlidesForLanguage('es');
assert(esSlides.length === 3, `Spagnolo: 3 slide previste (trovate: ${esSlides.length})`);
assert(esSlides[0].id === '01-raccolte', 'ES Slide 1: 01-raccolte');
assert(esSlides[0].covers.length === 2 && esSlides[0].covers.every((cover, index) =>
  cover.src.endsWith(`csa-volume-${index + 1}-es.png`)), 'ES Slide 1: copertine Vol. 1 e Vol. 2 in spagnolo');
assert(esSlides[0].actions.length === 1 && esSlides[0].actions[0].text === 'Descubrir', 'ES Slide 1: Pulsante "Descubrir" presente');
assert(esSlides[1].id === '02-einstein', 'ES Slide 2: 02-einstein');
assert(esSlides[2].id === '03-collana', 'ES Slide 3: 03-collana');

// TEDESCO, OLANDESE, POLACCO, SVEDESE, GIAPPONESE
const nonEnLangs = ['de', 'nl', 'pl', 'se', 'jp'];
nonEnLangs.forEach(lang => {
  const slides = config.getSlidesForLanguage(lang);
  assert(slides.length === 2, `[${lang.toUpperCase()}] Esattamente 2 slide`);
  assert(slides[0].id === '02-einstein', `[${lang.toUpperCase()}] Slide 1: Einstein`);
  assert(slides[0].covers[0].src.includes('einstein-en.jpg'), `[${lang.toUpperCase()}] Einstein usa copertina inglese`);
  assert(Boolean(slides[0].badge), `[${lang.toUpperCase()}] Einstein ha etichetta visibile: "${slides[0].badge}"`);
  assert(slides[0].isEnglishProduct === true, `[${lang.toUpperCase()}] Einstein contrassegnato isEnglishProduct`);

  assert(slides[1].id === '03-collana', `[${lang.toUpperCase()}] Slide 2: Collana Cantiere`);
  assert(slides[1].covers.length === 3 && slides[1].covers[0].src.includes('csa-en-'), `[${lang.toUpperCase()}] Cantiere usa copertine inglesi`);
  assert(slides[1].totalCount === 8, `[${lang.toUpperCase()}] Cantiere conteggio 8 episodi`);
  assert(Boolean(slides[1].badge), `[${lang.toUpperCase()}] Cantiere ha etichetta visibile: "${slides[1].badge}"`);
  assert(slides[1].isEnglishProduct === true, `[${lang.toUpperCase()}] Cantiere contrassegnato isEnglishProduct`);
});

// 4. Verifica Esclusioni Vincolanti
console.log('\n--- 4. Verifica Esclusioni e Vincoli Prodotti ---');
// sos-natale deve essere presente esclusivamente in lingua italiana e inglese
const otherLangsWithSos = nonEnLangs.concat(['fr']).filter(lang => 
  config.getSlidesForLanguage(lang).some(s => s.id === 'sos-natale')
);
assert(otherLangsWithSos.length === 0, 'sos-natale presente esclusivamente in lingua italiana e inglese');
const homeLanguages = Object.keys(config.slidesData).filter(lang => lang !== 'it');
assert(homeLanguages.every(lang => config.getSlidesForLanguage(lang).every(s => s.id !== bussola.id)),
  'La Bussola compare solo nella campagna italiana');

// The historical campaign data remains available to its standalone preview.
const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const cantiereHtml = fs.readFileSync(path.join(__dirname, '..', 'cantiere.html'), 'utf8');
const editorialJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'editorial.js'), 'utf8');
assert(!indexHtml.includes('id="editorial-seasonal"') && !indexHtml.includes('config/campaign-christmas-2026.js'), 'The home does not load the Christmas campaign');
assert(indexHtml.includes('data-character="reader"'), 'Home has its own character');
const yard = cantiereHtml.match(/<section class="yard"[\s\S]*?<\/section>/)?.[0] || '';
assert(!indexHtml.includes('cantiere-3d') && !indexHtml.includes('class="yard"'), 'Home stays independent of the Cantiere hero');
assert(yard && !cantiereHtml.includes('data-gallery'), 'Interactive Cantiere hero replaces the old gallery');
assert((cantiereHtml.match(/<h1\b/g) || []).length === 1 && yard.includes('id="cantiere-title"'), 'Single accessible title in the hero');
assert(!yard.includes('yard-link') && !yard.includes('yard-sign') && !yard.includes('<a '), 'The scene is free of a visible wordmark and CTA');
assert(cantiereHtml.includes('id="raccolte"') && cantiereHtml.includes('id="cantiere-raccolte"'), 'Existing links still lead to the volume collection');
const yardJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'cantiere-3d.js'), 'utf8');
assert(cantiereHtml.includes('css/cantiere-3d.css') && cantiereHtml.includes('js/cantiere-3d.js') &&
  yardJs.includes('prefers-reduced-motion'), 'Cantiere loads the interactive scene with reduced motion support');
assert((yard.match(/aria-pressed="false"/g) || []).length === 6 && yardJs.includes('Escape'), 'All six characters support selection and keyboard dismissal');
assert(yard.includes('yard-backdrop') && !yard.includes('valle') && !yard.includes('cono.webp'), 'Abstract backdrop without the landscape and props');
const yardAssets = path.join(__dirname, '..', 'assets', 'cantiere-3d');
const hasArt = name => fs.existsSync(path.join(yardAssets, name + '.webp'));
for (const name of ['benny', 'bruno', 'leo', 'nina', 'rino', 'rudy']) {
  assert(yard.includes('data-name="' + name + '"') && ['', '-motion', '-eyes', '-ao', '-focus'].every(suffix => hasArt(name + suffix)),
    'Cantiere character, motion and close-up artwork present for ' + name);
}
const yardLanguages = Object.values(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'i18n.json'), 'utf8')));
assert(yardLanguages.every(lang => lang.worlds.cantiereTitle && ['benny', 'bruno', 'leo', 'nina', 'rino', 'rudy']
  .every(name => lang.cantierePage[name + 'Title'])), 'Localized accessible names for the scene and characters');
for (const html of [indexHtml, cantiereHtml]) {
  assert(!html.includes('id="hero-carousel"') && !html.includes('<video'), 'Opening has no legacy campaign carousel or eager video');
  assert(html.includes('fetchpriority="high"'), 'Opening artwork is prioritized');
}
assert(indexHtml.includes('srcset='), 'Home keeps responsive illustrations');
assert((yard.match(/class="yard-body" fetchpriority="high"/g) || []).length === 6, 'The six figures load before on-demand portraits');
assert(editorialJs.includes('prefers-reduced-motion'), 'Character movement respects reduced motion');

console.log('----------------------------------------------------');
if (errors > 0) {
  console.error(`❌ VERIFICA NATALE 2026 FALLITA CON ${errors} ERRORI`);
  process.exit(1);
} else {
  console.log('🎉 TUTTE LE VERIFICHE DELL\'HERO NATALE 2026 SONO STATE SUPERATE CON SUCCESSO!');
  process.exit(0);
}
