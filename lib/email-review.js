import catalog from '../data/books.json' with { type: 'json' };

const COPY = {
  it: {
    'csa-vol1': 'Com’è andata con Benny e Rudy?',
    'csa-vol2': 'Com’è andata con Nina e Rino?',
    einstein: 'Che ne pensate delle scoperte di Otto?',
    stories: 'Se ti va, racconta su Amazon quali storie avete riletto e quali vi hanno coinvolto meno. Aiuterai altre famiglie a scegliere.',
    science: 'Se ti va, racconta su Amazon quali pagine del libro vi hanno incuriosito e cosa avremmo potuto spiegare meglio. Aiuterai altre famiglie a scegliere.',
    label: 'Lascia una recensione su Amazon',
    help: 'Se il pulsante non si apre, copia questo indirizzo nel browser.'
  },
  en: {
    'csa-vol1': 'How was story time with Benny and Rudy?',
    'csa-vol2': 'How was story time with Nina and Rino?',
    einstein: 'What did your family think of Otto’s discoveries?',
    stories: 'If you’d like, tell other families on Amazon which stories your child wanted to hear again and which ones you skipped.',
    science: 'Which pages sparked your child’s curiosity? What could the book have explained more clearly? If you’d like, share your thoughts on Amazon to help other families choose.',
    label: 'Write a review on Amazon',
    help: 'If the button doesn’t work, copy this address into your browser.'
  },
  fr: {
    'csa-vol1': 'Comment s’est passée la lecture avec Benny et Rudy ?',
    'csa-vol2': 'Comment s’est passée la lecture avec Nina et Rino ?',
    einstein: 'Qu’avez-vous pensé des découvertes d’Otto ?',
    stories: 'Quelles histoires votre enfant a-t-il réclamées à nouveau ? Lesquelles l’ont moins captivé ? Si vous le souhaitez, partagez votre avis sur Amazon pour aider d’autres familles à choisir.',
    science: 'Si vous le souhaitez, racontez sur Amazon quelles pages du livre ont éveillé la curiosité de votre enfant et ce qui mériterait plus d’explications. Votre avis aidera d’autres familles à choisir.',
    label: 'Donner mon avis sur Amazon',
    help: 'Si le bouton ne fonctionne pas, copiez cette adresse dans votre navigateur.'
  },
  es: {
    'csa-vol1': '¿Qué os han parecido Benny y Rudy?',
    'csa-vol2': '¿Qué os han parecido Nina y Rino?',
    einstein: '¿Qué os han parecido los descubrimientos de Otto?',
    stories: 'Si te apetece, cuenta en Amazon qué cuentos habéis vuelto a leer y cuáles os han interesado menos. Ayudarás a otras familias a elegir.',
    science: 'Si te apetece, cuenta en Amazon qué páginas del libro han despertado la curiosidad de tu peque y qué se podría explicar mejor. Ayudarás a otras familias a elegir.',
    label: 'Escribir una reseña en Amazon',
    help: 'Si el botón no funciona, copia esta dirección en tu navegador.'
  }
};

// The edition determines the paperback. Only use a regional English store
// when the catalog lists that same ASIN there.
function reviewUrl(bookId, lang, headers) {
  const edition = catalog.books.find(book => book.id === bookId)?.editions[lang];
  if (!edition?.available || edition.comingSoon || !/^[A-Z0-9]{10}$/.test(edition.asin)) return '';

  const country = (headers.get('x-vercel-ip-country') || headers.get('cf-ipcountry') || '').toUpperCase();
  const regional = { GB: 'uk', CA: 'ca', AU: 'au', IE: 'ie' }[country];
  const markets = lang === 'en' ? [regional, 'com'] : [lang];
  for (const market of markets) {
    if (!market) continue;
    const domain = { uk: 'co.uk', au: 'com.au' }[market] || market;
    const origin = `https://www.amazon.${domain}`;
    if (edition.amazon?.[market] === `${origin}/dp/${edition.asin}`) {
      return `${origin}/review/create-review?asin=${edition.asin}`;
    }
  }
  return '';
}

export function reviewInvitation(bookId, lang, headers) {
  const copy = COPY[lang];
  const url = copy && reviewUrl(bookId, lang, headers);
  if (!url || !copy[bookId]) return { html: '', text: '' };
  const prompt = copy[bookId];
  const note = bookId === 'einstein' ? copy.science : copy.stories;
  return {
    text: `${prompt}\n${note}\n\n${copy.label}\n${url}`,
    html: `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;margin:18px 0;border-radius:14px">
        <tr><td bgcolor="#edf5f2" style="padding:20px 16px;border-radius:14px;text-align:left;color:#163b3e;font:16px/1.5 Arial,sans-serif">
          <h2 style="font:bold 22px/1.25 Georgia,serif;color:#093e44;margin:0">${prompt}</h2>
          <p style="margin:10px 0 16px">${note}</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr><td align="center" bgcolor="#ff981c" style="border-radius:10px;border-bottom:3px solid #c86108;mso-padding-alt:16px 18px">
              <a href="${url}" target="_blank" rel="noopener noreferrer" style="display:block;padding:16px 14px;font:bold 19px/1.35 Arial,sans-serif;background-color:#ff981c;color:#231708;text-decoration:none;border-radius:10px">${copy.label}</a>
            </td></tr>
          </table>
          <p style="font:14px/1.45 Arial,sans-serif;color:#355659;margin:16px 0 4px">${copy.help}</p>
          <div dir="ltr" style="font:14px/1.45 Arial,sans-serif;color:#093e44;overflow-wrap:anywhere;word-break:break-all">${url}</div>
        </td></tr>
      </table>`
  };
}
