const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');

const dataDir = path.join(__dirname, '..', 'data');

function compile() {
  const booksJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'books.json'), 'utf8'));
  const manifestJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'books-manifest.json'), 'utf8'));
  const i18nJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'i18n.json'), 'utf8'));
  const editorialDir = path.join(dataDir, '..', 'assets', 'editorial');
  const thumbnailSources = JSON.parse(fs.readFileSync(path.join(editorialDir, 'cover-thumbnails.json'), 'utf8'));
  const coverThumbnails = {};
  for (const [source, { filename, sha256 }] of Object.entries(thumbnailSources)) {
    const original = path.join(dataDir, '..', source);
    if (!fs.existsSync(original) || !fs.existsSync(path.join(editorialDir, filename))) continue;
    const sourceHash = createHash('sha256').update(fs.readFileSync(original)).digest('hex');
    // A changed cover uses the new canonical image until its derivative is regenerated.
    if (sourceHash === sha256) coverThumbnails[source] = filename;
  }
  let reviewsJson = [];
  try {
    reviewsJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'amazon-reviews.json'), 'utf8'));
  } catch (e) {}

  // Build combined payload
  const runtimeCode = `// CSA Books 4 Kids 2.0 - Core Runtime Data
(function() {
  window.CSA_BOOKS_DATA = ${JSON.stringify(booksJson, null, 2)};
  window.BOOKS_MANIFEST = ${JSON.stringify(manifestJson, null, 2)};
  window.SITE_I18N = ${JSON.stringify(i18nJson, null, 2)};
  window.CSA_COVER_THUMBNAILS = ${JSON.stringify(coverThumbnails)};
  window.CSA_AMAZON_REVIEWS = ${JSON.stringify(reviewsJson, null, 2)};
})();
`;

  fs.writeFileSync(path.join(dataDir, 'runtime-data.js'), runtimeCode, 'utf8');
  console.log('✅ data/runtime-data.js compilato con successo!');
}

if (require.main === module) {
  compile();
}

module.exports = { compile };
