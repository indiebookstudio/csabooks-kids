/**
 * ============================================================================
 * CSA BOOKS 4 KIDS - TEST SUITE: /api/send-bonus
 * ============================================================================
 * Run: node test-endpoint.js
 */

import handler from '../api/send-bonus.js';
import ottoHandler from '../api/send-otto-key.js';
import catalog from '../data/books.json' with { type: 'json' };

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passed++;
  } else {
    console.error(`  ✗ ${message}`);
    failed++;
  }
}

async function runTests() {
  console.log('\n--- 1. Testing CORS Preflight (OPTIONS) ---');
  {
    const req = new Request('http://localhost/api/send-bonus', {
      method: 'OPTIONS',
      headers: {
        'Origin': 'https://csabookskids.com',
        'Access-Control-Request-Method': 'POST'
      }
    });
    const res = await handler(req);
    assert(res.status === 204, 'Status should be 204 No Content');
    assert(res.headers.get('Access-Control-Allow-Origin') === '*', 'Access-Control-Allow-Origin should be *');
    assert(res.headers.get('Access-Control-Allow-Methods').includes('POST'), 'Methods should include POST');
  }

  console.log('\n--- 2. Testing Health Check (GET) ---');
  {
    const req = new Request('http://localhost/api/send-bonus', {
      method: 'GET'
    });
    const res = await handler(req);
    assert(res.status === 200, 'Status should be 200 OK');
    const data = await res.json();
    assert(data.status === 'ok', 'Status property should be ok');
    assert(data.service.includes('CSA Books 4 Kids'), 'Service name should match brand');
  }

  console.log('\n--- 3. Testing Input Validation (Missing Fields) ---');
  {
    const req = new Request('http://localhost/api/send-bonus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName: '', lastName: '', email: '' })
    });
    const res = await handler(req);
    assert(res.status === 400, 'Empty fields should return 400 Bad Request');
  }

  console.log('\n--- 4. Testing Email Format Validation ---');
  {
    const req = new Request('http://localhost/api/send-bonus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName: 'Marco', lastName: 'Rossi', email: 'not-an-email' })
    });
    const res = await handler(req);
    assert(res.status === 400, 'Invalid email format should return 400 Bad Request');
  }

  console.log('\n--- 4b. Testing Consent Validation ---');
  {
    const req = new Request('http://localhost/api/send-bonus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName: 'Marco', lastName: 'Rossi', email: 'marco@example.com', consent: false })
    });
    const res = await handler(req);
    assert(res.status === 400, 'False consent should return 400 Bad Request');
  }

  console.log('\n--- 5. Testing Anti-Spam Honeypot ---');
  {
    const req = new Request('http://localhost/api/send-bonus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Bot',
        lastName: 'Spammer',
        email: 'bot@spam.com',
        website: 'http://spam-link.xyz'
      })
    });
    const res = await handler(req);
    assert(res.status === 200, 'Honeypot should trigger silent 200 OK without dispatching email');
    const data = await res.json();
    assert(data.success === true, 'Response should indicate success to trick bot');
  }

  console.log('\n--- 6. Testing Brevo Payload Construction & Dispatch ---');
  {
    process.env.BREVO_API_KEY = 'test-brevo-api-key';
    let interceptedUrl = null;
    let interceptedHeaders = null;
    let interceptedBody = null;

    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      interceptedUrl = url;
      interceptedHeaders = options.headers;
      interceptedBody = JSON.parse(options.body);
      return new Response(JSON.stringify({ messageId: '<test-msg-123@brevo.com>' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      });
    };

    try {
      const req = new Request('http://localhost/api/send-bonus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: 'Marco',
          lastName: 'Salucci',
          email: 'lettore@esempio.it',
          lang: 'it'
        })
      });

      const res = await handler(req);
      assert(res.status === 200, 'Status should be 200 OK');
      const data = await res.json();
      assert(data.success === true, 'Response success should be true');

      // Verify Brevo API Call Details
      assert(interceptedUrl === 'https://api.brevo.com/v3/smtp/email', 'Target should be Brevo v3 SMTP API');
      assert(interceptedHeaders['api-key'] === 'test-brevo-api-key', 'api-key header must match environment variable');
      assert(interceptedBody.sender.name === 'CSA Books 4 Kids', 'Sender name must be CSA Books 4 Kids');
      assert(interceptedBody.sender.email === 'csabooks.kids@gmail.com', 'Sender email must be csabooks.kids@gmail.com');
      assert(interceptedBody.to[0].email === 'lettore@esempio.it', 'Recipient email must match input');
      assert(interceptedBody.to[0].name === 'Marco Salucci', 'Recipient name must match input');
      assert(interceptedBody.cc[0].email === 'csabooks.kids@gmail.com', 'CC must be csabooks.kids@gmail.com');
      assert(interceptedBody.attachment && interceptedBody.attachment.length === 1, 'Attachment array must contain 1 item');
      assert(interceptedBody.attachment[0].url === 'https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.1/IT/Bonus/Bonus.CSA.Vol.1.pdf', 'Attachment URL must point to CDN PDF');
      assert(interceptedBody.attachment[0].name === 'Bonus-CSA-Volume1-Disegni-da-Colorare.pdf', 'Attachment name must be set');
      assert(interceptedBody.htmlContent.includes('CSA Books'), 'HTML must contain brand name');
      assert(interceptedBody.htmlContent.includes('Marco Salucci'), 'HTML must contain recipient name');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log('\n--- 6b. Testing French Volume 1 Brevo Payload Construction ---');
  {
    process.env.BREVO_API_KEY = 'test-brevo-api-key';
    let interceptedBody = null;

    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      interceptedBody = JSON.parse(options.body);
      return new Response(JSON.stringify({ messageId: '<test-msg-fr1@brevo.com>' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      });
    };

    try {
      const req = new Request('http://localhost/api/send-bonus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: 'Jean',
          lastName: 'Dupont',
          email: 'jean.dupont@exemple.fr',
          volume: 1,
          lang: 'fr'
        })
      });

      const res = await handler(req);
      assert(res.status === 200, 'Status should be 200 OK');
      const data = await res.json();
      assert(data.success === true, 'Response success should be true');

      assert(interceptedBody.subject.includes('Vos coloriages des Aventures du Chantier'), 'Subject must be in French');
      assert(interceptedBody.attachment[0].url === 'https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.1/FR/Bonus/Bonus.CSA.Vol.1.pdf', 'Attachment URL must point to French PDF');
      assert(interceptedBody.attachment[0].name === 'Bonus-CSA-Volume1-Coloriages.pdf', 'Attachment name must be in French');
      assert(interceptedBody.htmlContent.includes('Les Aventures du Chantier'), 'HTML must contain French series name');
      assert(interceptedBody.htmlContent.includes('Jean Dupont'), 'HTML must contain recipient name');
      assert(interceptedBody.htmlContent.includes('Rudy'), 'HTML must mention Rudy in French intro');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log('\n--- 6c. Testing Spanish Volume 1 Brevo Payload Construction ---');
  {
    process.env.BREVO_API_KEY = 'test-brevo-api-key';
    let interceptedBody = null;

    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      interceptedBody = JSON.parse(options.body);
      return new Response(JSON.stringify({ messageId: '<test-msg-es1@brevo.com>' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      });
    };

    try {
      const req = new Request('http://localhost/api/send-bonus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: 'Carlos',
          lastName: 'García',
          email: 'carlos@ejemplo.es',
          volume: 1,
          lang: 'es'
        })
      });

      const res = await handler(req);
      assert(res.status === 200, 'Status should be 200 OK');
      const data = await res.json();
      assert(data.success === true, 'Response success should be true');

      assert(interceptedBody.subject.includes('Las Aventuras de la Obra'), 'Subject must be in Spanish');
      assert(interceptedBody.attachment[0].url === 'https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.1/ES/Bonus/Bonus.CSA.Vol.1.pdf', 'Attachment URL must point to Spanish PDF');
      assert(interceptedBody.attachment[0].name === 'Bonus-CSA-Volume1-Dibujos-para-Colorear.pdf', 'Attachment name must be in Spanish');
      assert(interceptedBody.htmlContent.includes('https://csabookskids.com/books/csa-vol1/es/cover.png'), 'HTML must use Spanish cover image');
      assert(interceptedBody.htmlContent.includes('Carlos García'), 'HTML must contain recipient name');
      assert(interceptedBody.htmlContent.includes('Rudy'), 'HTML must mention Rudy in Spanish intro');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log('\n--- 7. Testing Volume 2 Brevo Payload Construction ---');
  {
    process.env.BREVO_API_KEY = 'test-brevo-api-key';
    let interceptedBody = null;

    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      interceptedBody = JSON.parse(options.body);
      return new Response(JSON.stringify({ messageId: '<test-msg-456@brevo.com>' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      });
    };

    try {
      const req = new Request('http://localhost/api/send-bonus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: 'Giulia',
          lastName: 'Bianchi',
          email: 'giulia@esempio.it',
          volume: 2,
          lang: 'it'
        })
      });

      const res = await handler(req);
      assert(res.status === 200, 'Volume 2 request status should be 200 OK');
      assert(interceptedBody.subject.includes('Vol. 2'), 'Subject must mention Vol. 2');
      assert(interceptedBody.attachment[0].url === 'https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.2/IT/Bonus/Bonus.CSA.Vol.2.pdf', 'Attachment URL must point to Volume 2 CDN PDF');
      assert(interceptedBody.attachment[0].name === 'Bonus-CSA-Volume2-Disegni-da-Colorare.pdf', 'Attachment name must match Volume 2');
      assert(interceptedBody.htmlContent.includes('Raccolta Vol. 2'), 'HTML content must mention Raccolta Vol. 2');
      assert(interceptedBody.htmlContent.includes('Giulia Bianchi'), 'HTML must contain recipient name');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log('\n--- 8. Testing Otto Key CORS Preflight (OPTIONS) ---');
  {
    const req = new Request('http://localhost/api/send-otto-key', {
      method: 'OPTIONS',
      headers: {
        'Origin': 'https://csabookskids.com',
        'Access-Control-Request-Method': 'POST'
      }
    });
    const res = await ottoHandler(req);
    assert(res.status === 204, 'Otto status should be 204 No Content');
    assert(res.headers.get('Access-Control-Allow-Origin') === '*', 'Access-Control-Allow-Origin should be *');
    assert(res.headers.get('Access-Control-Allow-Methods').includes('POST'), 'Methods should include POST');
  }

  console.log('\n--- 9. Testing Otto Key Health Check (GET) ---');
  {
    const req = new Request('http://localhost/api/send-otto-key', { method: 'GET' });
    const res = await ottoHandler(req);
    assert(res.status === 200, 'Otto GET should be 200 OK');
    const data = await res.json();
    assert(data.status === 'ok', 'Status property should be ok');
    assert(data.service.includes('Otto'), 'Service name should mention Otto');
  }

  console.log('\n--- 10. Testing Otto Input Validation (Missing & Invalid Email) ---');
  {
    const req1 = new Request('http://localhost/api/send-otto-key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: '' })
    });
    const res1 = await ottoHandler(req1);
    assert(res1.status === 400, 'Empty email should return 400 Bad Request');

    const req2 = new Request('http://localhost/api/send-otto-key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'non-un-email' })
    });
    const res2 = await ottoHandler(req2);
    assert(res2.status === 400, 'Malformed email should return 400 Bad Request');
  }

  console.log('\n--- 11. Testing Otto Anti-Spam Honeypot ---');
  {
    const req = new Request('http://localhost/api/send-otto-key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'spambot@example.com',
        website: 'http://spam-link.xyz'
      })
    });
    const res = await ottoHandler(req);
    assert(res.status === 200, 'Honeypot should trigger silent 200 OK without dispatching email');
    const data = await res.json();
    assert(data.success === true, 'Response should trick bot with success=true');
  }

  console.log('\n--- 12. Testing Otto Brevo Payload & Secret Key Content ---');
  {
    process.env.BREVO_API_KEY = 'test-otto-brevo-key';
    let interceptedUrl = null;
    let interceptedHeaders = null;
    let interceptedBody = null;

    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      interceptedUrl = url;
      interceptedHeaders = options.headers;
      interceptedBody = JSON.parse(options.body);
      return new Response(JSON.stringify({ messageId: '<otto-msg-789@brevo.com>' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      });
    };

    try {
      const req = new Request('http://localhost/api/send-otto-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'genitore@famiglia.it',
          marketingConsent: false,
          lang: 'it'
        })
      });

      const res = await ottoHandler(req);
      assert(res.status === 200, 'Status should be 200 OK');
      const data = await res.json();
      assert(data.success === true, 'Response success should be true');

      // Verify Brevo payload details
      assert(interceptedUrl === 'https://api.brevo.com/v3/smtp/email', 'Target should be Brevo v3 SMTP API');
      assert(interceptedHeaders['api-key'] === 'test-otto-brevo-key', 'api-key header must match environment variable');
      assert(interceptedBody.sender.name.includes('Otto'), 'Sender name must mention Otto');
      assert(interceptedBody.sender.email.includes('@'), 'Sender email must be valid');
      assert(interceptedBody.replyTo.email === 'csabooks.kids@gmail.com', 'Reply-To must point to csabooks.kids@gmail.com');
      assert(interceptedBody.to[0].email === 'genitore@famiglia.it', 'Recipient email must match input');
      assert(interceptedBody.subject === 'La chiave segreta di Otto è arrivata! 🔑', 'Subject must match official Italian copy');
      assert(interceptedBody.htmlContent.includes('OTTO'), 'HTML email must contain the universal key OTTO');
      assert(interceptedBody.htmlContent.includes('https://csabookskids.com/accesso/4dcbbaee2e69a278e4e59eab50430ccc/'), 'HTML email must contain permanent QR URL');
      assert(interceptedBody.htmlContent.includes('polpo_esploratore_con_chiave_dorata.png'), 'HTML must include Otto with golden key image');
      assert(interceptedBody.htmlContent.includes('mailto:csabooks.kids@gmail.com'), 'HTML email must contain assistance mailto link');
      assert(interceptedBody.htmlContent.includes('Non attiva'), 'HTML email must indicate marketing inactive when false');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log('\n--- 13. Testing Otto Marketing Consent Handling ---');
  {
    process.env.BREVO_API_KEY = 'test-otto-brevo-key';
    let contactRegistered = false;
    let contactBody = null;

    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      if (url.includes('/v3/contacts')) {
        contactRegistered = true;
        contactBody = JSON.parse(options.body);
        return new Response(JSON.stringify({ id: 12345 }), { status: 201 });
      }
      return new Response(JSON.stringify({ messageId: '<msg-consent@brevo.com>' }), { status: 201 });
    };

    try {
      const req = new Request('http://localhost/api/send-otto-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'iscritta@famiglia.it',
          marketingConsent: true,
          lang: 'it'
        })
      });

      const res = await ottoHandler(req);
      assert(res.status === 200, 'Status should be 200 OK');
      assert(contactRegistered === true, 'Brevo Contacts API should be called when marketingConsent is true');
      assert(contactBody.email === 'iscritta@famiglia.it', 'Contact email must match input');
      assert(contactBody.attributes.MARKETING_CONSENT === true, 'MARKETING_CONSENT attribute must be true');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log('\n--- 14. Testing Fallback Sender Retry ---');
  {
    process.env.BREVO_API_KEY = 'test-otto-brevo-key';
    let callCount = 0;
    let usedSenders = [];

    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      callCount++;
      const body = JSON.parse(options.body);
      usedSenders.push(body.sender.email);
      if (callCount === 1) {
        // First call fails with unauthorized sender
        return new Response(JSON.stringify({ code: 'unauthorized_sender', message: 'Sender is not authorized' }), { status: 400 });
      }
      // Second call succeeds with fallback
      return new Response(JSON.stringify({ messageId: '<fallback-msg@brevo.com>' }), { status: 201 });
    };

    try {
      const req = new Request('http://localhost/api/send-otto-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'prova@famiglia.it',
          marketingConsent: false
        })
      });

      const res = await ottoHandler(req);
      assert(res.status === 200, 'Status should be 200 OK after fallback retry');
      assert(callCount === 2, 'Should attempt 2 calls (initial + fallback)');
      assert(usedSenders[1] === 'csabooks.kids@gmail.com', 'Fallback sender must be csabooks.kids@gmail.com');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log('\n--- 15. Direct review links in localized Brevo messages ---');
  {
    const labels = {
      it: 'Lascia una recensione su Amazon',
      en: 'Write a review on Amazon',
      fr: 'Donner mon avis sur Amazon',
      es: 'Escribir una reseña en Amazon'
    };
    const originalFetch = globalThis.fetch;
    const calls = [];
    globalThis.fetch = async (url, options) => {
      calls.push({ url, body: JSON.parse(options.body) });
      return Response.json({ messageId: 'review-test' }, { status: 201 });
    };

    async function requestEmail(bookId, lang, country = '', fallback = false) {
      const isOtto = bookId === 'einstein';
      const directKey = isOtto && !fallback;
      const payload = {
        email: 'parent@example.org', lang,
        ...(isOtto ? { marketingConsent: false } : {
          firstName: 'Alex', lastName: 'Rossi', volume: bookId.slice(-1), consent: true
        }),
        ...(fallback && { action: 'otto-key' })
      };
      const req = new Request('http://localhost/api/' + (directKey ? 'send-otto-key' : 'send-bonus'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': '192.0.2.' + (calls.length + 1),
          'x-vercel-ip-country': country
        },
        body: JSON.stringify(payload)
      });
      const before = calls.length;
      const response = await (directKey ? ottoHandler : handler)(req);
      assert(response.status === 200 && calls.length === before + 1 &&
        calls[before].url === 'https://api.brevo.com/v3/smtp/email',
        `${bookId} ${lang} ${country} sends exactly one transactional message`);
      return calls[before].body;
    }

    try {
      for (const id of ['csa-vol1', 'csa-vol2', 'einstein']) {
        const editions = catalog.books.find(book => book.id === id).editions;
        for (const [lang, edition] of Object.entries(editions)) {
          if (!edition.available || edition.comingSoon) continue;
          const { htmlContent: html, textContent: text, attachment } = await requestEmail(id, lang);
          const url = `https://www.amazon.${lang === 'en' ? 'com' : lang}/review/create-review?asin=${edition.asin}`;
          const description = id + ' ' + lang;
          const buttons = [...html.matchAll(/<a href="([^"]*\/review\/create-review[^"]*)"[^>]*>([^<]*)<\/a>/g)];
          assert(buttons.length === 1 && buttons[0][1] === url && buttons[0][2] === labels[lang] &&
            buttons[0][0].includes('#ff981c'), description + ' has one localized orange paperback review button');
          assert(html.includes('>' + url + '</div>') && text.includes(labels[lang] + '\n' + url),
            description + ' has matching copyable and plain-text URLs');
          if (id === 'einstein') {
            const portal = `https://csabookskids.com/accesso/4dcbbaee2e69a278e4e59eab50430ccc/?lang=${lang}`;
            assert(!attachment && html.includes('href="' + portal + '"') && text.includes(portal) &&
              text.includes('OTTO') && text.indexOf(portal) < text.indexOf(url) &&
              html.lastIndexOf(portal) < html.indexOf(url), description + ' provides the key and portal before the review');
          } else {
            const volume = id.slice(-1);
            const cover = `/books/${id}/${lang}/cover.png`;
            assert(attachment.length === 1 && attachment[0].url.endsWith(
              `/Bundle.Volume.${volume}/${lang.toUpperCase()}/Bonus/Bonus.CSA.Vol.${volume}.pdf`) &&
              html.includes(cover) && html.indexOf(cover) < html.indexOf(url) && html.indexOf(url) < html.indexOf('catalogo.html'),
              description + ' keeps the correct PDF and places the review between cover and catalog');
          }
        }
      }

      const fallback = await requestEmail('einstein', 'en-GB', 'GB', true);
      assert(fallback.textContent.includes('OTTO') &&
        fallback.htmlContent.includes('https://www.amazon.co.uk/review/create-review?asin=B0HPG9WFSR'),
        'Otto fallback through send-bonus retains the key and regional English review link');
      const canada = await requestEmail('csa-vol2', 'en', 'CA');
      assert(canada.textContent.includes('https://www.amazon.ca/review/create-review?asin=B0HRYHGF5K'),
        'English volume 2 uses the Canadian store when listed');
      const italian = await requestEmail('csa-vol2', 'it', 'GB');
      assert(italian.textContent.includes('https://www.amazon.it/review/create-review?asin=B0HPB2L59F'),
        'A different visitor country cannot substitute the English ASIN for the Italian volume');
      const unavailable = await requestEmail('csa-vol1', 'de');
      assert(unavailable.attachment.length === 1 && !unavailable.htmlContent.includes('/review/') &&
        !unavailable.textContent.includes('/review/'), 'No review link for an unpublished edition');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }

  console.log(`\n========================================`);
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Test runner failure:', err);
  process.exit(1);
});
