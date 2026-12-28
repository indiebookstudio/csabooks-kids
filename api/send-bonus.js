/**
 * ============================================================================
 * CSA BOOKS 4 KIDS - VERCEL EDGE SERVERLESS HANDLER
 * ============================================================================
 * 
 * Endpoint: POST /api/send-bonus
 * Ultra-fast Edge Function using standard Web Fetch API (Request / Response)
 * 
 * Security & Reliability:
 * - Edge runtime (instant boot, 0 cold start)
 * - Reads BREVO_API_KEY securely from environment variables
 * - Zero secrets exposed to browser or client
 * - Restrictive CORS
 * - Anti-spam honeypot detection
 * - In-memory rate limiting
 * - Server-side email and input validation
 * - Direct PDF attachment via CDN URL
 * - Automatic CC to csabooks.kids@gmail.com
 * - Full multilingual support (IT, EN, DE, FR, ES) with localized covers and copy
 */

import { reviewInvitation } from '../lib/email-review.js';
import ottoHandler from './send-otto-key.js';

export const config = {
  runtime: 'edge'
};

const CONFIG = {
  brandName: "CSA Books 4 Kids",
  senderEmail: "csabooks.kids@gmail.com",
  adminCcEmail: "csabooks.kids@gmail.com",
  siteUrl: "https://csabookskids.com/"
};

function getVolumeAssets(volNum, lang) {
  const normLang = (lang || 'it').toLowerCase();
  if (volNum === 2) {
    if (normLang === 'es') {
      return {
        coverUrl: "https://csabookskids.com/books/csa-vol2/es/cover.png",
        pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.2/ES/Bonus/Bonus.CSA.Vol.2.pdf",
        attachmentName: "Bonus-CSA-Volume2-Dibujos-para-Colorear.pdf"
      };
    }
    if (normLang === 'fr') {
      return {
        pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.2/FR/Bonus/Bonus.CSA.Vol.2.pdf",
        coverUrl: "https://csabookskids.com/books/csa-vol2/fr/cover.png",
        attachmentName: "Bonus-CSA-Volume2-Coloriages.pdf",
        volNum: 2
      };
    } else if (normLang === 'it') {
      return {
        pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.2/IT/Bonus/Bonus.CSA.Vol.2.pdf",
        coverUrl: "https://csabookskids.com/books/csa-vol2/it/cover.png",
        attachmentName: "Bonus-CSA-Volume2-Disegni-da-Colorare.pdf",
        volNum: 2
      };
    } else {
      return {
        pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.2/EN/Bonus/Bonus.CSA.Vol.2.pdf",
        coverUrl: "https://csabookskids.com/books/csa-vol2/en/cover.png",
        attachmentName: "Bonus-CSA-Volume2-Coloring-Pages.pdf",
        volNum: 2
      };
    }
  }
  // Volume 1
  if (normLang === 'fr') {
    return {
      pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.1/FR/Bonus/Bonus.CSA.Vol.1.pdf",
      coverUrl: "https://csabookskids.com/books/csa-vol1/fr/cover.png",
      attachmentName: "Bonus-CSA-Volume1-Coloriages.pdf",
      volNum: 1
    };
  } else if (normLang === 'it') {
    return {
      pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.1/IT/Bonus/Bonus.CSA.Vol.1.pdf",
      coverUrl: "https://csabookskids.com/books/csa-vol1/it/cover.png",
      attachmentName: "Bonus-CSA-Volume1-Disegni-da-Colorare.pdf",
      volNum: 1
    };
  } else if (normLang === 'es') {
    return {
      pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.1/ES/Bonus/Bonus.CSA.Vol.1.pdf",
      coverUrl: "https://csabookskids.com/books/csa-vol1/es/cover.png",
      attachmentName: "Bonus-CSA-Volume1-Dibujos-para-Colorear.pdf",
      volNum: 1
    };
  } else {
    return {
      pdfUrl: "https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.1/EN/Bonus/Bonus.CSA.Vol.1.pdf",
      coverUrl: "https://csabookskids.com/books/csa-vol1/en/cover.png",
      attachmentName: "Bonus-CSA-Volume1-Coloring-Pages.pdf",
      volNum: 1
    };
  }
}

// Rate limiter: Map<ip, Array<timestamp>>
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 15;

function isRateLimited(ip) {
  if (!ip) return false;
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const recent = timestamps.filter(ts => now - ts < RATE_LIMIT_WINDOW_MS);
  
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  
  recent.push(now);
  rateLimitMap.set(ip, recent);
  
  if (rateLimitMap.size > 2000) {
    for (const [key, val] of rateLimitMap.entries()) {
      if (val.length === 0 || now - val[val.length - 1] > RATE_LIMIT_WINDOW_MS) {
        rateLimitMap.delete(key);
      }
    }
  }
  return false;
}

const EMAIL_I18N = {
  it: {
    langHtml: "it",
    subject: "I tuoi disegni da colorare — Le Avventure del Cantiere, Raccolta Vol. 1 🎨🚜",
    greeting: (f, l) => `Ciao ${f} ${l}!`.trim(),
    intro: "Grazie per aver scelto <strong>Le Avventure del Cantiere — Raccolta Vol. 1</strong>!<br>Nel <strong>PDF allegato</strong> trovi i disegni di Benny, Rudy, Leo e Bruno da stampare e colorare.",
    badge: "📎 File PDF allegato a questa email (Pronto per la stampa)",
    ctaTitle: "Ti piacciono le avventure del cantiere?",
    ctaBtn: "Scopri tutti i nostri libri",
    copyright: "Tutti i diritti riservati.",
    disclaimer: "Ricevi questa email perché hai richiesto il bonus disegni da colorare su csabookskids.com.",
    headerTagline: "Storie per bambini nate in famiglia &bull; Libri illustrati",
    question: "Hai domande o vuoi inviarci i disegni colorati dai tuoi bimbi?",
    defaultRecipientName: "Piccolo Artista",
    coverAlt: "Le Avventure del Cantiere - Raccolta Vol. "
  },
  en: {
    langHtml: "en",
    subject: "Your Coloring Pages from Construction Site Adventures — Collection Vol. 1! 🎨🚜",
    greeting: (f, l) => `Hello ${f} ${l}!`.trim(),
    intro: "Thank you for choosing our story collection <strong>Construction Site Adventures — Collection Vol. 1</strong>!<br>The <strong>attached PDF</strong> has coloring pages featuring Benny, Rudy, Leo and Bruno.",
    badge: "📎 PDF file attached to this email (Ready to print)",
    ctaTitle: "Loving the construction adventures?",
    ctaBtn: "Explore all our books",
    copyright: "All rights reserved.",
    disclaimer: "You are receiving this email because you requested the printable coloring bonus on csabookskids.com.",
    headerTagline: "Children's stories born in the family &bull; Illustrated books",
    question: "Have questions or want to share your children's colored drawings?",
    defaultRecipientName: "Young Artist",
    coverAlt: "Construction Site Adventures - Collection Vol. "
  },
  de: {
    langHtml: "de",
    subject: "Deine Ausmalbilder von Baustellen-Abenteuer — Sammelband Vol. 1! 🎨🚜",
    greeting: (f, l) => `Hallo ${f} ${l}!`.trim(),
    intro: "Vielen Dank, dass du dich für unseren Sammelband <strong>Baustellen-Abenteuer — Sammelband Vol. 1</strong> entschieden hast!<br>Im <strong>Anhang dieser E-Mail</strong> findest du das offizielle PDF mit den <strong>Ausmalbildern</strong> von Benny, Leo, Bruno und allen Baustellen-Freunden zum Ausdrucken und Ausmalen.",
    badge: "📎 PDF-Datei im E-Mail-Anhang (Bereit zum Ausdrucken)",
    ctaTitle: "Gefallen dir die Baustellen-Abenteuer?",
    ctaBtn: "Alle Bücher entdecken",
    copyright: "Alle Rechte vorbehalten.",
    disclaimer: "Du erhältst diese E-Mail, weil du die Malvorlagen auf csabookskids.com angefordert hast.",
    headerTagline: "Kindergeschichten, in der Familie entstanden &bull; Bilderbücher",
    question: "Hast du Fragen oder möchtest du uns die ausgemalten Bilder deiner Kinder schicken?",
    defaultRecipientName: "Kleiner Künstler",
    coverAlt: "Baustellen-Abenteuer - Sammelband Vol. "
  },
  fr: {
    langHtml: "fr",
    subject: "Vos coloriages des Aventures du Chantier — Recueil Vol. 1 ! 🎨🚜",
    greeting: (f, l) => `Bonjour ${f} ${l} !`.trim(),
    intro: "Merci d'avoir choisi notre recueil <strong>Les Aventures du Chantier — Recueil Vol. 1</strong> !<br>Le <strong>PDF en pièce jointe</strong> contient les coloriages de Benny, Rudy, Léo et Bruno.",
    badge: "📎 Fichier PDF en pièce jointe (Prêt à imprimer)",
    ctaTitle: "Vous aimez les aventures du chantier ?",
    ctaBtn: "Découvrir tous nos livres",
    copyright: "Tous droits réservés.",
    disclaimer: "Vous recevez cet e-mail suite à votre demande de coloriages sur csabookskids.com.",
    headerTagline: "Histoires pour enfants, nées en famille &bull; Livres illustrés",
    question: "Vous avez des questions ou souhaitez nous envoyer les dessins coloriés de vos enfants ?",
    defaultRecipientName: "Petit Artiste",
    coverAlt: "Les Aventures du Chantier - Recueil Vol. "
  },
  es: {
    langHtml: "es",
    subject: "¡Tus dibujos para colorear de Las Aventuras de la Obra — Colección Vol. 1! 🎨🚜",
    greeting: (f, l) => `¡Hola ${f} ${l}!`.trim(),
    intro: "¡Gracias por elegir <strong>Las Aventuras de la Obra — Colección Vol. 1</strong>!<br>En el <strong>PDF adjunto</strong> encontrarás dibujos de Benny, Rudy, Leo, Bruno y todos los simpáticos vehículos de la obra.",
    badge: "📎 Archivo PDF adjunto a este correo (Listo para imprimir)",
    ctaTitle: "¿Te encantan las aventuras de la obra?",
    ctaBtn: "Descubre todos nuestros libros",
    copyright: "Todos los derechos reservados.",
    disclaimer: "Recibes este correo porque solicitaste los dibujos para colorear en csabookskids.com.",
    headerTagline: "Cuentos infantiles, nacidos en familia &bull; Libros ilustrados",
    question: "¿Tienes preguntas o quieres enviarnos los dibujos coloreados de tus peques?",
    defaultRecipientName: "Pequeño Artista",
    coverAlt: "Las Aventuras de la Obra - Colección Vol. "
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmail({ firstName, lastName, lang: emailLangKey, volNum, volAssets, review }) {
  const et = EMAIL_I18N[emailLangKey];
  const currentYear = new Date().getFullYear();
  const safeFirst = escapeHtml(firstName || '');
  const safeLast = escapeHtml(lastName || '');
  const bookUrl = `${CONFIG.siteUrl}cantiere.html?lang=${emailLangKey}#book-csa-vol${volNum}`;
  const catalogUrl = `${CONFIG.siteUrl}catalogo.html?lang=${emailLangKey}`;
  const subjectText = volNum === 2 ? et.subject.replace(/Vol\.\s*1/g, 'Vol. 2') : et.subject;
  let introText = et.intro;
  if (volNum === 2) {
    if (emailLangKey === 'en') {
      introText = "Thank you for choosing our second story collection <strong>Construction Site Adventures — Collection Vol. 2</strong>!<br>The <strong>attached PDF</strong> has coloring pages featuring Nina, Benny, Rino, Leo and their friends.";
    } else if (emailLangKey === 'it') {
      introText = "Grazie per aver scelto <strong>Le Avventure del Cantiere — Raccolta Vol. 2</strong>!<br>Nel <strong>PDF allegato</strong> trovi i disegni di Nina, Benny, Rino, Leo e gli altri amici del cantiere da stampare e colorare.";
    } else if (emailLangKey === 'de') {
      introText = "Vielen Dank, dass du dich für unseren zweiten Sammelband <strong>Baustellen-Abenteuer — Sammelband Vol. 2</strong> entschieden hast!<br>Im <strong>Anhang dieser E-Mail</strong> findest du das offizielle PDF mit den <strong>Ausmalbildern</strong> von Nina, Benny, Rino, Leo und allen Baustellen-Freunden zum Ausdrucken und Ausmalen.";
    } else if (emailLangKey === 'fr') {
      introText = "Merci d'avoir choisi notre deuxième recueil <strong>Les Aventures du Chantier — Recueil Vol. 2</strong> !<br>Le <strong>PDF en pièce jointe</strong> contient les coloriages de Nina, Benny, Rino, Léo et leurs amis.";
    } else if (emailLangKey === 'es') {
      introText = "¡Gracias por elegir <strong>Las Aventuras de la Obra — Colección Vol. 2</strong>!<br>En el <strong>PDF adjunto</strong> encontrarás dibujos de Nina, Benny, Rino, Leo y todos los simpáticos vehículos de la obra.";
    } else {
      introText = et.intro.replace(/Vol\.\s*1/g, 'Vol. 2');
    }
  }

  const textContent = [
    et.greeting(firstName, lastName),
    introText.replace(/<br>/g, '\n').replace(/<\/?strong>/g, ''),
    et.badge,
    emailLangKey === 'es' && `Descargar el PDF con los dibujos para colorear\n${volAssets.pdfUrl}`,
    review.text,
    `${et.ctaTitle}\n${et.ctaBtn}\n${catalogUrl}`,
    `${et.question}\n${CONFIG.senderEmail}`,
    et.disclaimer
  ].filter(Boolean).join('\n\n');

  const htmlContent = `
<!DOCTYPE html>
<html lang="${et.langHtml || 'it'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subjectText)}</title>
</head>
<body style="margin: 0; padding: 24px 10px; background-color: #FAF7F2; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #151D2A;">
  <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; background-color: #FFFFFF; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(21, 29, 42, 0.08); border: 1px solid #EFEAE3;">
    <!-- Header -->
    <tr>
      <td align="center" bgcolor="#151D2A" style="background: linear-gradient(135deg, #151D2A 0%, #1E293B 100%); padding: 18px 16px;">
        <h1 style="color: #FFFFFF; font-size: 24px; font-weight: 800; margin: 0 0 6px 0; letter-spacing: 0.03em;">
          CSA Books <span style="color: #F05A28;">4 Kids</span>
        </h1>
        <p style="color: #FBBF24; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin: 0;">
          ${et.headerTagline}
        </p>
      </td>
    </tr>
    <!-- Contenuto Principale -->
    <tr>
      <td style="padding: 22px 18px; text-align: center;">
        <h2 style="font-size: 22px; font-weight: 800; color: #151D2A; margin: 0 0 14px 0;">
          ${et.greeting(safeFirst, safeLast)}
        </h2>
        
        <p style="font-size: 15px; line-height: 1.5; color: #4B5563; margin: 0 0 14px;">
          ${introText}
        </p>

        <!-- Copertina Libro -->
        <table align="center" border="0" cellpadding="0" cellspacing="0" style="margin: 14px auto; max-width: 134px;">
          <tr>
            <td align="center" style="border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(21, 29, 42, 0.18); border: 3px solid #FFFFFF;">
              <a href="${bookUrl}" target="_blank" style="display: block; text-decoration: none;">
                <img src="${volAssets.coverUrl}" alt="${et.coverAlt}${volNum}" width="134" style="width: 100%; max-width: 134px; height: auto; display: block; border: 0;" />
              </a>
            </td>
          </tr>
        </table>

        <!-- Badge Allegato PDF -->
        <div style="margin: 14px 0;">
          <span style="display: inline-block; background-color: #ECFDF5; border: 1.5px solid #A7F3D0; color: #065F46; font-size: 13px; font-weight: 700; padding: 8px 12px; border-radius: 50px;">
            ${et.badge}
          </span>
        </div>

        ${emailLangKey === 'es' ? `<p style="margin: 0 0 14px;">
          <a href="${volAssets.pdfUrl}" style="color: #9c3518; font-weight: 700;">Descargar el PDF con los dibujos para colorear</a>
        </p>` : ''}

        ${review.html}

        <p style="margin:22px 0 0;color:#4B5563;font-size:14px;line-height:1.55">
          ${et.ctaTitle}<br>
          <a href="${catalogUrl}" target="_blank" style="color:#9A3412;font-weight:700">${et.ctaBtn}</a>
        </p>

        <div style="margin-top: 28px; padding-top: 22px; border-top: 1px solid #F3EFE9;">
          <p style="font-size: 13px; color: #6B7280; margin: 0 0 6px 0;">
            ${et.question}
          </p>
          <a href="mailto:${CONFIG.senderEmail}" style="color: #F05A28; font-weight: 700; text-decoration: none; font-size: 14px;">
            ${CONFIG.senderEmail}
          </a>
        </div>
      </td>
    </tr>
    <!-- Footer -->
    <tr>
      <td style="background-color: #F8F5F0; padding: 22px 24px; text-align: center; border-top: 1px solid #EFEAE3;">
        <p style="font-size: 12px; color: #6B7280; margin: 0 0 6px 0;">
          &copy; ${currentYear} CSA Books 4 Kids. ${et.copyright}
        </p>
        <p style="font-size: 11px; color: #9CA3AF; margin: 0;">
          ${et.disclaimer}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
  return { subject: subjectText, htmlContent, textContent };
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status: status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept, X-Requested-With'
    }
  });
}

export default async function handler(req) {
  // 1. CORS Preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept, X-Requested-With',
        'Access-Control-Max-Age': '86400'
      }
    });
  }

  // 2. Health check
  if (req.method === 'GET') {
    return jsonResponse({
      status: 'ok',
      service: 'CSA Books 4 Kids - Bonus Dispatcher',
      version: '1.2.0'
    }, 200);
  }

  // 3. Only POST allowed
  if (req.method !== 'POST') {
    return jsonResponse({ success: false, error: 'Method not allowed' }, 405);
  }

  try {
    // 4. Client IP & Rate Limiting
    const clientIp = req.headers.get('x-forwarded-for') || req.headers.get('cf-connecting-ip') || 'unknown';
    if (isRateLimited(clientIp)) {
      return jsonResponse({ 
        success: false, 
        error: "Too many requests. Please try again in a few minutes." 
      }, 429);
    }

    // 5. Parse JSON Body
    let body;
    try {
      // Keep the original body readable for the Otto fallback below.
      body = await req.clone().json();
    } catch {
      return jsonResponse({ success: false, error: "Invalid JSON format." }, 400);
    }

    const { firstName: rawFirst, lastName: rawLast, email: rawEmail, website: honeypot, lang: rawLang, consent: rawConsent, volume: rawVolume, action: rawAction } = body || {};

    if (rawAction === 'otto-key') {
      return ottoHandler(req);
    }

    // 6. Anti-Spam Honeypot: Silent acceptance if filled by a bot
    if (honeypot && String(honeypot).trim().length > 0) {
      console.warn(`[Anti-Spam] Honeypot triggered by IP: ${clientIp}`);
      return jsonResponse({ success: true, message: "Bonus request processed." }, 200);
    }

    if (rawConsent !== undefined && (rawConsent === false || rawConsent === 'false')) {
      return jsonResponse({ success: false, error: "Consent is required." }, 400);
    }

    // 7. Input Validation & Sanitization
    const firstName = String(rawFirst || '').trim();
    const lastName = String(rawLast || '').trim();
    const email = String(rawEmail || '').trim().toLowerCase();
    const requestedLang = String(rawLang || 'it').trim().toLowerCase().split(/[-_]/)[0];
    const lang = Object.hasOwn(EMAIL_I18N, requestedLang) ? requestedLang : 'en';
    const volNum = (rawVolume === 2 || rawVolume === '2') ? 2 : 1;
    const volAssets = getVolumeAssets(volNum, lang);

    if (!firstName || firstName.length > 80) {
      return jsonResponse({ success: false, error: "First name is required." }, 400);
    }

    if (!lastName || lastName.length > 80) {
      return jsonResponse({ success: false, error: "Last name is required." }, 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email || !emailRegex.test(email) || email.length > 120) {
      return jsonResponse({ success: false, error: "A valid email address is required." }, 400);
    }

    // 8. Check BREVO_API_KEY from environment
    const brevoApiKey = (process.env.BREVO_API_KEY || '').trim();
    if (!brevoApiKey) {
      console.error("[Brevo Error] BREVO_API_KEY environment variable is not configured.");
      return jsonResponse({ 
        success: false, 
        error: "Email service is temporarily unavailable. Please try again later." 
      }, 500);
    }

    // 9. Generate both formats for the same edition and attachment.
    const review = reviewInvitation(`csa-vol${volNum}`, requestedLang, req.headers);
    const message = buildEmail({ firstName, lastName, lang, volNum, volAssets, review });

    // 10. Build Brevo API Payload
    const recipientName = `${firstName} ${lastName}`.trim() || EMAIL_I18N[lang].defaultRecipientName;
    const brevoPayload = {
      sender: {
        name: CONFIG.brandName,
        email: CONFIG.senderEmail
      },
      to: [
        { email: email, name: recipientName }
      ],
      ...message,
      attachment: [
        {
          name: volAssets.attachmentName,
          url: volAssets.pdfUrl
        }
      ]
    };

    // Automatic CC to admin email (if recipient isn't already the admin)
    if (email.toLowerCase() !== CONFIG.adminCcEmail.toLowerCase()) {
      brevoPayload.cc = [
        { email: CONFIG.adminCcEmail, name: "CSA Books 4 Kids Team" }
      ];
    }

    // 11. Send Email via Brevo REST API v3
    const brevoResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': brevoApiKey,
        'content-type': 'application/json'
      },
      body: JSON.stringify(brevoPayload)
    });

    if (brevoResponse.ok || brevoResponse.status === 201) {
      const resData = await brevoResponse.json().catch(() => ({}));
      console.log(`[Brevo] Bonus email sent successfully to ${email} (MessageId: ${resData.messageId || 'N/A'})`);
      return jsonResponse({ 
        success: true, 
        message: "Bonus coloring PDF sent successfully!" 
      }, 200);
    } else {
      const errData = await brevoResponse.json().catch(() => ({}));
      console.error('[Brevo API Error]:', brevoResponse.status, errData);
      return jsonResponse({ 
        success: false, 
        error: "Unable to send bonus email at this time. Please try again later." 
      }, 502);
    }
  } catch (err) {
    console.error('[Server Error]:', err);
    return jsonResponse({
      success: false,
      error: "Internal server error occurred."
    }, 500);
  }
}
