/**
 * CSA Books Kids 2.0 - Core Application Script
 * Robust multi-language UI (9 languages), centralized paperback Amazon links,
 * Look Inside interior page flip-through viewer, and accessible responsive interactions.
 */

(function() {
  'use strict';

  // Supported languages & aliases
  const SUPPORTED_LANGS = ['it', 'en', 'de', 'fr', 'es', 'nl', 'pl', 'se', 'jp', 'sv', 'ja'];
  const DEFAULT_LANG = 'it';

  function normalizeLang(lang) {
    if (!lang) return DEFAULT_LANG;
    const l = lang.toLowerCase();
    if (l === 'sv') return 'se';
    if (l === 'ja') return 'jp';
    return l;
  }

  // Market aliases used by the catalog and locale detection.
  const MARKET_DOMAINS = {
    us: 'com',
    com: 'com',
    uk: 'co.uk',
    ca: 'ca',
    au: 'com.au',
    de: 'de',
    fr: 'fr',
    es: 'es',
    it: 'it',
    nl: 'nl',
    pl: 'pl',
    se: 'se',
    be: 'com.be',
    ie: 'ie',
    jp: 'co.jp',
    mx: 'com.mx'
  };

  const LANG_MARKET_MAP = {
    it: 'it',
    fr: 'fr',
    de: 'de',
    es: 'es',
    nl: 'nl',
    pl: 'pl',
    se: 'se',
    jp: 'jp',
    en: 'com'
  };

  // Client-side detection of Amazon marketplace based on active navigation language and location
  function detectUserMarketplace(contextLang = currentLang) {
    const lang = normalizeLang(contextLang || currentLang || DEFAULT_LANG);
    const locale = (navigator.language || '').toLowerCase();

    // If navigation is in a language with its own primary Amazon store,
    // the marketplace of navigation MUST correspond to that country/store!
    if (lang === 'it') return 'it';
    if (lang === 'fr') {
      if (locale === 'fr-ca') return 'ca';
      if (locale === 'fr-be') return 'be';
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        if (tz.includes('Montreal') || tz.includes('Canada')) return 'ca';
        if (tz.includes('Brussels')) return 'be';
      } catch(e) {}
      return 'fr';
    }
    if (lang === 'de') return 'de';
    if (lang === 'es') {
      if (locale === 'es-mx') return 'mx';
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        if (tz.includes('Mexico') || tz.includes('America/Mexico_City')) return 'mx';
      } catch(e) {}
      return 'es';
    }
    if (lang === 'nl') return locale === 'nl-be' ? 'be' : 'nl';
    if (lang === 'pl') return 'pl';
    if (lang === 'se') return 'se';
    if (lang === 'jp') return 'jp';

    // English / international: check if visitor is from UK, Canada, Australia or US
    try {
      const region = new Intl.Locale(locale).region?.toLowerCase();
      const market = region === 'gb' ? 'uk' : region;
      if (market && MARKET_DOMAINS[market]) return market;
    } catch (error) {}
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const navLangs = (navigator.languages && navigator.languages.length) ? Array.from(navigator.languages) : [navigator.language || ''];
      const langsLower = navLangs.map(l => (l || '').toLowerCase());

      if (tz.includes('London') || langsLower.some(l => /-gb\b/.test(l))) return 'uk';
      if (tz.includes('Dublin') || langsLower.some(l => /-ie\b/.test(l))) return 'ie';
      if (tz.includes('Australia') || tz.includes('Sydney') || tz.includes('Melbourne') || langsLower.some(l => /-au\b/.test(l))) return 'au';
      if (tz.includes('Canada') || tz.includes('Toronto') || tz.includes('Vancouver') || langsLower.some(l => /-ca\b/.test(l))) return 'ca';
      if (tz === 'Europe/Stockholm') return 'se';
    } catch(e) {}

    return 'com';
  }
  window.detectUserMarketplace = detectUserMarketplace;

  // State
  let currentLang = DEFAULT_LANG;
  let selectedSchoolPrint = 'colori';
  let activeModalState = null;
  let modalOpener = null;

  // Initialize language from URL, localStorage or browser
  function initLanguage() {
    let paramLang = null;
    try {
      const params = new URLSearchParams(window.location.search);
      paramLang = params.get('lang');
    } catch(e) {}

    let saved = null;
    try {
      saved = localStorage.getItem('csa_language') || localStorage.getItem('csa_lang');
    } catch(e) {}

    if (paramLang && SUPPORTED_LANGS.includes(paramLang.toLowerCase())) {
      currentLang = normalizeLang(paramLang);
    } else if (saved && SUPPORTED_LANGS.includes(saved.toLowerCase())) {
      currentLang = normalizeLang(saved);
    } else {
      const browserLang = (navigator.language || navigator.userLanguage || '').slice(0, 2).toLowerCase();
      if (SUPPORTED_LANGS.includes(browserLang)) {
        currentLang = normalizeLang(browserLang);
      } else {
        currentLang = 'en';
      }
    }
    applyLanguage(currentLang, false);
  }

  // Set language globally
  function setLanguage(lang) {
    const norm = normalizeLang(lang);
    if (!['it', 'en', 'de', 'fr', 'es', 'nl', 'pl', 'se', 'jp'].includes(norm)) return;
    currentLang = norm;
    try {
      localStorage.setItem('csa_language', norm);
      localStorage.setItem('csa_lang', norm);
      const m = LANG_MARKET_MAP[norm] || 'com';
      localStorage.setItem('csa_marketplace', m);
    } catch(e) {}
    applyLanguage(norm, true);

    // Chiudi dropdown lingua mobile dopo la selezione
    const dropdown = document.getElementById("lang-mobile-dropdown");
    const select = document.getElementById("lang-mobile-select");
    const trigger = document.getElementById("lang-mobile-trigger");
    if (dropdown) dropdown.classList.remove("show");
    if (select) select.classList.remove("open");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  }
  window.setLanguage = setLanguage;
  // Mobile Language Dropdown Toggle
  window.toggleMobileLangDropdown = function(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const dropdown = document.getElementById('lang-mobile-dropdown');
    const select = document.getElementById('lang-mobile-select');
    if (dropdown && select) {
      const isOpen = dropdown.classList.contains('show');
      dropdown.classList.toggle('show', !isOpen);
      select.classList.toggle('open', !isOpen);
      const trigger = document.getElementById('lang-mobile-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', String(!isOpen));
    }
  };

  document.addEventListener('click', function(e) {
    const select = document.getElementById('lang-mobile-select');
    const dropdown = document.getElementById('lang-mobile-dropdown');
    if (dropdown && select && !select.contains(e.target)) {
      dropdown.classList.remove('show');
      select.classList.remove('open');
      const trigger = document.getElementById('lang-mobile-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
      const select = document.getElementById("lang-mobile-select");
      const dropdown = document.getElementById("lang-mobile-dropdown");
      if (dropdown) dropdown.classList.remove("show");
      if (select) select.classList.remove("open");
      const trigger = document.getElementById("lang-mobile-trigger");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    }
  });

  // Retrieve translation key
  function t(keyPath, lang = currentLang) {
    const dict = (window.SITE_I18N && window.SITE_I18N[lang]) || (window.SITE_I18N && window.SITE_I18N[DEFAULT_LANG]);
    if (!dict) return keyPath;
    const parts = keyPath.split('.');
    let cur = dict;
    for (const p of parts) {
      if (!cur || typeof cur !== 'object') return keyPath;
      cur = cur[p];
    }
    return (cur !== undefined && cur !== null) ? cur : keyPath;
  }
  window.csaT = t;

  // Apply language across DOM
  function applyLanguage(lang, triggerEvents = true) {
    document.documentElement.lang = (lang === 'se' ? 'sv' : (lang === 'jp' ? 'ja' : lang));

    // Update Topbar buttons state
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const bLang = normalizeLang(btn.getAttribute('data-lang'));
      const isSelected = (bLang === lang);
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    // Update mobile select
    const mobileSelect = document.getElementById('mobile-lang-select');
    if (mobileSelect && mobileSelect.value !== lang) {
      mobileSelect.value = lang;
    }

    // Update custom mobile trigger flag and code
    const flagMap = {
      it: 'https://flagcdn.com/24x18/it.png',
      en: 'https://flagcdn.com/24x18/gb.png',
      de: 'https://flagcdn.com/24x18/de.png',
      fr: 'https://flagcdn.com/24x18/fr.png',
      es: 'https://flagcdn.com/24x18/es.png',
      nl: 'https://flagcdn.com/24x18/nl.png',
      pl: 'https://flagcdn.com/24x18/pl.png',
      se: 'https://flagcdn.com/24x18/se.png',
      jp: 'https://flagcdn.com/24x18/jp.png'
    };
    const mobileFlag = document.getElementById('lang-mobile-flag');
    const mobileCode = document.getElementById('lang-mobile-code');
    if (mobileFlag && flagMap[lang]) mobileFlag.src = flagMap[lang];
    if (mobileCode) mobileCode.textContent = lang.toUpperCase();

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = t(key, lang);
      if (text && text !== key) {
        if (el.getAttribute('data-i18n-attr')) {
          const attr = el.getAttribute('data-i18n-attr');
          el.setAttribute(attr, text);
        } else if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'search')) {
          el.placeholder = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // Update dynamic sections if present
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!/^(index|catalogo|cantiere|scienza|scuola|colorare|about)\.html(?:[?#]|$)/.test(href)) return;
      const url = new URL(href, location.href);
      url.searchParams.set('lang', lang);
      link.setAttribute('href', href.split(/[?#]/)[0] + url.search + url.hash);
    });
    renderHomeCovers();
    renderFeaturedSection();
    renderCatalogSection();
    renderCantiereSection();
    renderBookHero('einstein');
    renderSchoolBook();
    renderBookHero('fano');
    renderReviewCards();

    // If modal is open, re-render modal with new language
    if (activeModalState) {
      updateModalContent();
    }

    if (triggerEvents) {
      window.dispatchEvent(new CustomEvent('csa-language-changed', { detail: { lang } }));
    }
  }

  function getEffectiveBookLang(lang = currentLang) {
    const normalized = normalizeLang(lang);
    return ['it', 'fr', 'es'].includes(normalized) ? normalized : 'en';
  }
  window.getEffectiveBookLang = getEffectiveBookLang;

  function selectBookLanguage(book, lang = currentLang) {
    const editions = book?.editions || {};
    return [getEffectiveBookLang(lang), 'en', 'it'].find(key => editions[key]?.available) ||
      Object.keys(editions).find(key => editions[key]?.available);
  }

  let selectedAmazonMarket = '';
  try {
    selectedAmazonMarket = localStorage.getItem('csa_amazon_domain') || '';
  } catch (error) {}

  const amazonMarketplaces = Object.entries(MARKET_DOMAINS)
    .filter(([market]) => market !== 'com')
    .map(([market, suffix]) => ({ domain: 'amazon.' + suffix, flag: market === 'uk' ? 'gb' : market }));
  const amazonMarketFlags = new Map(amazonMarketplaces.map(({ domain, flag }) => [domain, flag]));
  const marketPickerUpdates = new WeakMap();

  function defaultAmazonDomain() {
    return amazonMarketFlags.has(selectedAmazonMarket) ? selectedAmazonMarket :
      'amazon.' + MARKET_DOMAINS[detectUserMarketplace()];
  }

  function amazonUrlForEdition(edition, domain = defaultAmazonDomain()) {
    if (!edition || !amazonMarketFlags.has(domain)) return null;
    const values = [edition.asin, ...Object.values(edition.amazon || {})];
    const asin = values.filter(value => typeof value === 'string').map(value =>
      value.match(/^(?:https:\/\/(?:www\.)?amazon\.[a-z.]+\/dp\/)?([a-z0-9]{10})(?:[/?#]|$)/i)?.[1]
    ).find(Boolean);
    return asin ? `https://www.${domain}/dp/${asin}` : null;
  }

  function getAmazonPaperbackUrl(book, lang = currentLang) {
    return amazonUrlForEdition(book?.editions?.[selectBookLanguage(book, lang)]);
  }
  window.getAmazonPaperbackUrl = getAmazonPaperbackUrl;

  const amazonIcon = `<svg class="csa-amazon-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <text x="12" y="16" text-anchor="middle" fill="currentColor" font-family="Georgia, serif" font-size="21" font-weight="bold">a</text>
    <path d="M4.5 18.5c4.2 2.8 9.5 3.2 14 .3m-2.2-.5 2.6.1-.6 2.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  function configureAmazonButton(button, book, edition) {
    if (!button || !book || !amazonUrlForEdition(edition)) return;

    let controls = button.parentElement;
    if (!controls.classList.contains('csa-amazon-controls')) {
      controls = document.createElement('div');
      controls.className = 'csa-amazon-controls';
      button.before(controls);
      controls.append(button);
    }
    controls.querySelector('.csa-amazon-market')?.remove();

    button.innerHTML = amazonIcon + '<span></span>';
    const label = button.querySelector('span');
    const applyOffer = (domain) => {
      button.href = amazonUrlForEdition(edition, domain);
      const displayDomain = domain.replace(/^amazon/, 'Amazon');
      label.textContent = t('featured.buyAmazon').replace(/amazon/i, displayDomain);
      button.onclick = () => trackAmazonClick(book.id, button.href);
    };
    const market = document.createElement('div');
    market.className = 'csa-amazon-market';
    const pickerLabel = t('featured.amazonMarketplace');
    const flag = document.createElement('img');
    flag.width = 20;
    flag.height = 15;
    flag.loading = 'lazy';
    flag.alt = '';
    const select = document.createElement('select');
    select.setAttribute('aria-label', pickerLabel);
    const showFlag = () => {
      const code = amazonMarketFlags.get(select.value);
      flag.hidden = !code;
      if (code) flag.src = 'https://flagcdn.com/24x18/' + code + '.png';
    };
    for (const { domain } of amazonMarketplaces) {
      const option = document.createElement('option');
      option.value = domain;
      option.textContent = domain.replace(/^amazon/, 'Amazon');
      select.append(option);
    }
    const updateMarket = domain => {
      select.value = domain;
      applyOffer(domain);
      showFlag();
    };
    marketPickerUpdates.set(select, updateMarket);
    updateMarket(defaultAmazonDomain());
    select.addEventListener('change', () => {
      selectedAmazonMarket = select.value;
      try {
        localStorage.setItem('csa_amazon_domain', selectedAmazonMarket);
      } catch (error) {}
      document.querySelectorAll('.csa-amazon-market select').forEach(picker =>
        marketPickerUpdates.get(picker)?.(selectedAmazonMarket));
    });
    market.append(flag, select);
    controls.prepend(market);
  }

  function configureCardAmazonButtons(grid) {
    if (!grid.querySelectorAll) return;
    const { books } = window.CSA_BOOKS_DATA;
    for (const card of grid.querySelectorAll('[data-book-id]')) {
      const book = books.find(item => item.id === card.dataset.bookId);
      const choice = card.querySelector('[data-card-edition][aria-pressed="true"]');
      const edition = book?.editions[choice?.dataset.cardEdition || selectBookLanguage(book)];
      configureAmazonButton(card.querySelector('.csa-btn-amazon'), book, edition);
    }
  }

  // Language Badges Renderer for Cards
  function renderCardLanguageBadges(book, targetLang = currentLang) {
    if (!book || !book.editions) return '';
    const printOptions = book.editions.it?.printVariants ? renderPrintSelector('colori', 'switchCardPrint') : '';
    const avail = Object.keys(book.editions).filter(k => book.editions[k]?.available);
    if (avail.length === 0) return '';

    const flagCodeMap = { it: 'it', en: 'gb', fr: 'fr', de: 'de', es: 'es', nl: 'nl', pl: 'pl', se: 'se', jp: 'jp' };
    const selected = selectBookLanguage(book, targetLang);

    const labelText = t('catalog.availableEditions') || 'Disponibile in:';
    const pillsHtml = avail.map(k => {
      const flagCode = flagCodeMap[k] || k;
      const codeLabel = k.toUpperCase();
      const languageName = book.editions[k].languageName || codeLabel;
      return `
        <button type="button" class="csa-lang-pill" data-card-edition="${k}" aria-pressed="${k === selected}"
          aria-label="${languageName}" title="${languageName}" onclick="window.selectCardEdition(this)">
          <img src="https://flagcdn.com/24x18/${flagCode}.png" srcset="https://flagcdn.com/48x36/${flagCode}.png 2x" width="15" height="11" alt="" class="csa-pill-flag">
          <span>${codeLabel}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="csa-card-language-slot">
        ${printOptions}
        <div class="csa-card-languages">
          <span class="csa-lang-label">${labelText}</span>
          <div class="csa-card-language-options">${pillsHtml}</div>
        </div>
      </div>
    `;
  }
  window.renderCardLanguageBadges = renderCardLanguageBadges;

  window.selectCardEdition = function(button) {
    const card = button.closest('[data-book-id]');
    const book = window.CSA_BOOKS_DATA.books.find(item => item.id === card.dataset.bookId);
    const lang = button.dataset.cardEdition;
    const edition = book?.editions?.[lang];
    if (!edition?.available) return;

    for (const option of card.querySelectorAll('[data-card-edition]')) {
      option.setAttribute('aria-pressed', String(option === button));
    }

    const title = edition.title || book.title[lang] || book.title.it;
    const cover = card.querySelector('.csa-card-cover-img');
    cover.src = getBookCover(book.id, lang);
    cover.alt = title;
    card.querySelector('.csa-card-title').textContent = title;

    for (const field of ['subtitle', 'pitch']) {
      const element = card.querySelector(`.csa-card-${field}`);
      if (element && book[field]?.[lang]) element.textContent = book[field][lang];
    }

    const amazon = card.querySelector('.csa-btn-amazon');
    const print = card.querySelector('[data-print][aria-pressed="true"]')?.dataset.print;
    configureAmazonButton(amazon, book, getPrintEdition(edition, print));
  };

  window.openCardPreview = function(control) {
    const card = control.closest('[data-book-id]');
    const selected = card.querySelector('[data-card-edition][aria-pressed="true"]');
    const variant = card.querySelector('[data-print][aria-pressed="true"]')?.dataset.print;
    openBookModal(card.dataset.bookId, selected?.dataset.cardEdition, variant);
  };

  // Outbound tracking helper
  function trackAmazonClick(bookId, url) {
    try {
      if (window.gtag) {
        window.gtag('event', 'amazon_paperback_click', {
          event_category: 'ecommerce',
          event_label: bookId,
          outbound_url: url
        });
      }
    } catch(e) {}
  }
  window.trackAmazonClick = trackAmazonClick;

  // Book Language Availability Checker
  function isBookAvailableInLang(book, lang = currentLang) {
    if (!book || !book.editions) return false;
    const effLang = getEffectiveBookLang(lang);
    const ed = book.editions[effLang];
    return Boolean(ed && ed.available);
  }
  window.isBookAvailableInLang = isBookAvailableInLang;

  // Robust Age Badge Formatter across all 9 languages
  function formatAgeBadge(ageStr, lang = currentLang) {
    if (!ageStr) return '';
    const clean = String(ageStr).replace(/–/g, '-').trim();
    if (clean === '2-5' || clean === '2+') return t('ages.age2to5', lang);
    if (clean === '5-10' || clean === '5+') return t('ages.age5to10', lang);
    if (clean === '7-12' || clean === '7+') return t('ages.age7to12', lang);

    const yearsUnitMap = {
      it: 'anni',
      en: 'years',
      de: 'Jahre',
      fr: 'ans',
      es: 'años',
      nl: 'jaar',
      pl: 'lat',
      se: 'år',
      jp: '歳'
    };
    const unit = yearsUnitMap[lang] || yearsUnitMap.it;
    if (lang === 'en') return `Ages ${clean}`;
    return `${clean} ${unit}`;
  }
  window.formatAgeBadge = formatAgeBadge;

  // Look Inside / Read Sample Modal
  function openBookModal(bookId, requestedLang = currentLang, printVariant = 'colori') {
    const data = window.CSA_BOOKS_DATA;
    if (!data || !data.books) return;
    const book = data.books.find(b => b.id === bookId);
    if (!book) return;

    // Determine available edition
    const availKeys = Object.keys(book.editions || {}).filter(k => book.editions[k]?.available || book.editions[k]?.comingSoon);
    let editionKey = requestedLang;
    if (!book.editions || !book.editions[editionKey] || (!book.editions[editionKey].available && !book.editions[editionKey].comingSoon)) {
      if (['nl', 'pl', 'se', 'jp'].includes(requestedLang) && book.editions?.en?.available) {
        editionKey = 'en';
      } else if (book.editions?.en?.available) {
        editionKey = 'en';
      } else if (book.editions?.it?.available) {
        editionKey = 'it';
      } else {
        editionKey = availKeys[0] || 'it';
      }
    }

    if (!activeModalState) modalOpener = document.activeElement;
    activeModalState = {
      bookId,
      editionKey,
      printVariant,
      currentPage: 0,
      pages: []
    };

    updateModalPagesList();

    let modal = document.getElementById('csa-book-modal');
    if (!modal) {
      modal = createModalDOM();
      document.body.appendChild(modal);
    }

    updateModalContent();
    modal.classList.add('active');
    document.body.classList.add('csa-modal-open');
    modal.focus();
  }
  window.openBookModal = openBookModal;

  function closeBookModal() {
    const modal = document.getElementById('csa-book-modal');
    if (modal) {
      modal.classList.remove('active');
    }
    document.body.classList.remove('csa-modal-open');
    activeModalState = null;
    if (modalOpener?.isConnected) modalOpener.focus();
    modalOpener = null;
  }
  window.closeBookModal = closeBookModal;

  function updateModalPagesList() {
    if (!activeModalState) return;
    const { bookId, editionKey, printVariant } = activeModalState;
    const manifest = window.BOOKS_MANIFEST;
    const pages = [];

    if (manifest && manifest[bookId] && manifest[bookId][editionKey]) {
      const edition = manifest[bookId][editionKey];
      const info = edition.printVariants?.[printVariant] || edition;
      if (info.cover) pages.push(info.cover);
      if (Array.isArray(info.interiors)) {
        info.interiors.forEach(p => pages.push(p));
      }
      if (info.back) pages.push(info.back);
    } else {
      // Conventional fallback
      pages.push(`books/${bookId}/${editionKey}/cover.png`);
      for (let i = 1; i <= 10; i++) {
        pages.push(`books/${bookId}/${editionKey}/interiors/${String(i).padStart(2, '0')}.png`);
      }
    }

    activeModalState.pages = pages;
    if (activeModalState.currentPage >= pages.length) {
      activeModalState.currentPage = 0;
    }
  }

  function createModalDOM() {
    const modal = document.createElement('div');
    modal.id = 'csa-book-modal';
    modal.className = 'csa-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'csa-modal-title');
    modal.setAttribute('tabindex', '-1');

    modal.innerHTML = `
      <div class="csa-modal-container">
        <button type="button" class="csa-modal-close-btn" aria-label="${t('modal.close')}" onclick="closeBookModal()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div class="csa-modal-body" id="csa-modal-body">
          <!-- Dynamic content inserted by updateModalContent() -->
        </div>
      </div>
    `;

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeBookModal();
    });

    document.addEventListener('keydown', (e) => {
      if (!activeModalState) return;
      if (e.key === 'Escape') closeBookModal();
      if (e.key === 'ArrowLeft') modalPrevPage();
      if (e.key === 'ArrowRight') modalNextPage();
      if (e.key !== 'Tab') return;
      const controls = [...modal.querySelectorAll('button:not(:disabled), a[href], select, [tabindex="0"]')]
        .filter(control => control.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      if (first && e.shiftKey && (document.activeElement === first || document.activeElement === modal)) {
        e.preventDefault();
        last.focus();
      } else if (first && !e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    return modal;
  }

  function updateModalContent() {
    if (!activeModalState) return;
    const { bookId, editionKey, printVariant, currentPage, pages } = activeModalState;
    const data = window.CSA_BOOKS_DATA;
    const book = data.books.find(b => b.id === bookId);
    if (!book) return;

    const body = document.getElementById('csa-modal-body');
    if (!body) return;

    const effLang = getEffectiveBookLang(currentLang);
    const bookTitle = (book.title && (book.title[editionKey] || book.title[effLang] || book.title[currentLang] || book.title.it)) || '';
    const copyLang = editionKey === 'es' && book.storiesIncludedEs ? 'es' : effLang;
    const bookPitch = (book.pitch && (book.pitch[copyLang] || book.pitch[currentLang] || book.pitch.it)) || '';
    const benefits = (book.benefits && (book.benefits[copyLang] || book.benefits[currentLang] || book.benefits.it)) || [];
    const isEditionAvailable = Boolean(book.editions && book.editions[editionKey] && book.editions[editionKey].available);
    const edition = book.editions?.[editionKey];
    const hasPrintVariants = Boolean(edition?.printVariants);
    const amazonUrl = hasPrintVariants
      ? amazonUrlForEdition(getPrintEdition(edition, printVariant))
      : isEditionAvailable ? getAmazonPaperbackUrl(book, editionKey) : null;
    const availableEditions = Object.keys(book.editions || {}).filter(k => book.editions[k].available || book.editions[k].comingSoon);
    const hasEditions = availableEditions.length > 1;

    let editionsHtml = '';
    const flagCodeMap = { it: 'it', en: 'gb', fr: 'fr', de: 'de', es: 'es', nl: 'nl', pl: 'pl', se: 'se', jp: 'jp' };
    if (hasPrintVariants) {
      editionsHtml = renderPrintSelector(printVariant, 'switchModalPrintVariant') + renderItalianEdition();
    } else if (hasEditions) {
      editionsHtml = `
        <div class="csa-modal-edition-selector">
          <span class="csa-modal-edition-label">${t('modal.editionSelect')}</span>
          <div class="csa-modal-edition-pills">
            ${availableEditions.map(k => {
              const ed = book.editions[k];
              const isSelected = (k === editionKey);
              const flagCode = flagCodeMap[k] || k;
              const isComing = !ed.available && ed.comingSoon;
              const edLabel = ed.languageName || k.toUpperCase();
              return `
                <button type="button" class="csa-edition-pill ${isSelected ? 'active' : ''}" onclick="window.switchModalEdition('${k}')">
                  <img src="https://flagcdn.com/24x18/${flagCode}.png" srcset="https://flagcdn.com/48x36/${flagCode}.png 2x" width="16" height="12" alt="" class="csa-pill-flag">
                  <span>${edLabel}${isComing ? ` (${t('featured.comingSoon')})` : ''}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else if (availableEditions.length === 1) {
      const ed = book.editions[availableEditions[0]];
      const edName = ed.languageName || (availableEditions[0] === 'it' ? 'Italiano' : availableEditions[0].toUpperCase());
      const singleLang = availableEditions[0];
      const flagCode = flagCodeMap[singleLang] || singleLang;
      editionsHtml = `
        <div class="csa-modal-edition-selector single-edition">
          <span class="csa-modal-edition-label">${t('modal.editionSelect')}</span>
          <span class="csa-edition-badge single">
            <img src="https://flagcdn.com/24x18/${flagCode}.png" srcset="https://flagcdn.com/48x36/${flagCode}.png 2x" width="16" height="12" alt="" class="csa-pill-flag">
            <span>${edName}</span>
          </span>
        </div>
      `;
    }

    let storiesHtml = '';
    const stories = editionKey === 'es' && book.storiesIncludedEs ? book.storiesIncludedEs : book.storiesIncluded;
    if (Array.isArray(stories)) {
      storiesHtml = `
        <div class="csa-modal-stories-box">
          <h4 class="csa-modal-subheading">${t('modal.storiesTitle')}</h4>
          <ul class="csa-modal-stories-list">
            ${stories.map((s, idx) => {
              let extraTitle = '';
              if (currentLang !== 'it' && stories !== book.storiesIncludedEs) {
                const storyBookId = (book.id === 'csa-vol1')
                  ? ['csa-01-benny-collina', 'csa-02-rudy-spiaggia', 'csa-03-leo-montagna', 'csa-04-bruno-papere'][idx]
                  : ['csa-05-benny-roma', 'csa-06-nina-conigli', 'csa-07-rino-ladri', 'csa-08-leo-cinciallegra'][idx];
                if (storyBookId) {
                  const sb = data.books.find(b => b.id === storyBookId);
                  const offTitle = sb?.title?.[currentLang] || sb?.title?.en;
                  if (offTitle && offTitle !== s) {
                    extraTitle = ` <span class="csa-story-translated">(${offTitle})</span>`;
                  }
                }
              }
              return `<li><span class="csa-story-check">✓</span> <strong>${s}</strong>${extraTitle}</li>`;
            }).join('')}
          </ul>
        </div>
      `;
    }

    let benefitsHtml = '';
    if (benefits && benefits.length > 0) {
      benefitsHtml = `
        <div class="csa-modal-benefits-box">
          <h4 class="csa-modal-subheading">${t('modal.benefitsTitle')}</h4>
          <ul class="csa-modal-benefits-list">
            ${benefits.map(b => `<li><span class="csa-benefit-star">★</span> ${b}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    let micrositeHtml = '';

    const currentImgUrl = (pages && pages[currentPage]) ? pages[currentPage] : `books/${bookId}/${editionKey}/cover.png`;

    body.innerHTML = `
      <div class="csa-modal-grid">
        <!-- Colonna Sinistra: Visualizzatore Pagine Sfogliabili -->
        <div class="csa-modal-viewer-col">
          <div class="csa-viewer-frame" id="csa-viewer-frame" tabindex="0">
            <button type="button" class="csa-viewer-side-arrow prev" onclick="window.modalPrevPage()" aria-label="${t('modal.prevPage')}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <img 
              src="${currentImgUrl}" 
              alt="${bookTitle} - ${t('modal.page')} ${currentPage + 1}" 
              class="csa-viewer-img" 
              id="csa-viewer-current-img" 
              onerror="this.onerror=null; this.src='books/${bookId}/${editionKey}/cover.png';"
            />
            <button type="button" class="csa-viewer-side-arrow next" onclick="window.modalNextPage()" aria-label="${t('modal.nextPage')}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <div class="csa-viewer-nav">
              <button type="button" class="csa-viewer-arrow prev" onclick="window.modalPrevPage()" aria-label="${t('modal.prevPage')}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <div class="csa-viewer-counter">
                ${t('modal.page')} <span class="current" id="csa-modal-page-current">${currentPage + 1}</span> ${t('modal.of')} <span class="total">${pages.length}</span>
              </div>
              <button type="button" class="csa-viewer-arrow next" onclick="window.modalNextPage()" aria-label="${t('modal.nextPage')}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          </div>
          <div class="csa-viewer-thumbnails" id="csa-viewer-thumbnails" role="tablist" aria-label="Pagine disponibili">
            ${pages.map((_, idx) => `
              <button type="button" class="csa-thumb-btn ${idx === currentPage ? 'active' : ''}" data-idx="${idx}" onclick="window.modalGoToPage(${idx})" aria-label="${t('modal.page')} ${idx + 1}" role="tab" aria-selected="${idx === currentPage ? 'true' : 'false'}">
                <span aria-hidden="true">${idx + 1}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Colonna Destra: Scheda Editoriale & Acquisto Amazon -->
        <div class="csa-modal-info-col">
          <div class="csa-modal-badges">
            <span class="csa-badge csa-badge-age">${formatAgeBadge(book.age, currentLang)}</span>
          </div>
          
          <h2 class="csa-modal-title" id="csa-modal-title"${hasPrintVariants ? ' lang="it"' : ''}>${bookTitle}</h2>
          ${hasPrintVariants ? `<p lang="it">${book.subtitle.it}</p>` : ''}
          <p class="csa-modal-author">${t('modal.authorLabel')} <strong>${book.author}</strong></p>

          ${editionsHtml}

          <div class="csa-modal-pitch">
            <p>${bookPitch}</p>
          </div>

          ${storiesHtml}
          ${benefitsHtml}
          ${micrositeHtml}

          <!-- Pulsante Principale Amazon Paperback -->
          <div class="csa-modal-buy-box">
            ${amazonUrl ? `
              <a 
                href="${amazonUrl}" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="csa-btn csa-btn-amazon csa-btn-lg"
                onclick="window.trackAmazonClick('${bookId}', '${amazonUrl}')"
              >
                <span>${t('modal.buyAmazonPaperback')}</span>
              </a>
            ` : `
              <button type="button" class="csa-btn csa-btn-disabled csa-btn-lg" disabled>
                <span>${t('modal.buyAmazonDisabled')}</span>
              </button>
            `}
          </div>
        </div>
      </div>
    `;

    configureAmazonButton(body.querySelector('.csa-btn-amazon'), book, hasPrintVariants ? getPrintEdition(edition, printVariant) : edition);

    // Attach touch gestures for mobile swiping
    const frame = document.getElementById('csa-viewer-frame');
    if (frame) {
      let touchStartX = 0;
      frame.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      frame.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;
        if (diff > 45) {
          window.modalNextPage();
        } else if (diff < -45) {
          window.modalPrevPage();
        }
      }, { passive: true });
    }
  }

  function updateModalPageOnly() {
    if (!activeModalState || !activeModalState.pages) return;
    const { bookId, editionKey, currentPage, pages } = activeModalState;
    const imgEl = document.getElementById('csa-viewer-current-img');
    const counterEl = document.getElementById('csa-modal-page-current');
    if (!imgEl || !counterEl) {
      updateModalContent();
      return;
    }

    const currentImgUrl = (pages && pages[currentPage]) ? pages[currentPage] : `books/${bookId}/${editionKey}/cover.png`;
    imgEl.style.opacity = '0.35';
    imgEl.src = currentImgUrl;
    imgEl.onload = () => { imgEl.style.opacity = '1'; };
    setTimeout(() => { imgEl.style.opacity = '1'; }, 200);

    counterEl.textContent = String(currentPage + 1);

    const thumbs = document.querySelectorAll('.csa-thumb-btn');
    thumbs.forEach(t => {
      const idx = parseInt(t.getAttribute('data-idx'), 10);
      const isActive = idx === currentPage;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive && typeof t.scrollIntoView === 'function') {
        t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }

  window.switchModalEdition = function(newLang) {
    if (!activeModalState) return;
    activeModalState.editionKey = newLang;
    activeModalState.currentPage = 0;
    updateModalPagesList();
    updateModalContent();
  };

  window.modalPrevPage = function() {
    if (!activeModalState || !activeModalState.pages) return;
    if (activeModalState.currentPage > 0) {
      activeModalState.currentPage--;
    } else {
      activeModalState.currentPage = activeModalState.pages.length - 1;
    }
    updateModalPageOnly();
  };

  window.modalNextPage = function() {
    if (!activeModalState || !activeModalState.pages) return;
    if (activeModalState.currentPage < activeModalState.pages.length - 1) {
      activeModalState.currentPage++;
    } else {
      activeModalState.currentPage = 0;
    }
    updateModalPageOnly();
  };

  window.modalGoToPage = function(index) {
    if (!activeModalState || !activeModalState.pages) return;
    if (index >= 0 && index < activeModalState.pages.length) {
      activeModalState.currentPage = index;
      updateModalPageOnly();
    }
  };

  // Render Featured Books in Homepage
  function renderFeaturedSection() {
    const container = document.getElementById('csa-featured-books-grid') || document.getElementById('csa-featured-grid');
    if (!container) return;

    const data = window.CSA_BOOKS_DATA;
    if (!data || !data.books) return;

    const featuredIds = data.featuredBookIds || ['csa-vol1', 'csa-vol2', 'einstein'];
    const books = featuredIds
      .map(id => data.books.find(b => b.id === id))
      .filter(Boolean)
      .filter(book => !book.featuredLanguages || book.featuredLanguages.includes(currentLang))
      .filter(b => Object.values(b.editions || {}).some(ed => ed && ed.available));

    const sectionEl = document.getElementById('in-primo-piano');
    if (sectionEl) {
      sectionEl.style.display = books.length > 0 ? '' : 'none';
    }

    renderBookGrid(container, books);
  }

  function renderHomeCovers() {
    const shelf = document.getElementById('home-cover-shelf');
    if (!shelf || !window.CSA_BOOKS_DATA) return;
    const lang = getEffectiveBookLang();
    const volumes = ['csa-vol1', 'csa-vol2'];
    const ids = lang === 'it' ? ['csa-vol1', 'einstein', 'la-bussola-misteriosa-matematica-2', 'fano'] :
      lang === 'en' ? [...volumes, 'einstein'] : volumes;
    const sections = {
      'csa-vol1': 'cantiere.html#raccolte', 'csa-vol2': 'cantiere.html#raccolte',
      einstein: 'scienza.html', fano: 'colorare.html', 'la-bussola-misteriosa-matematica-2': 'scuola.html'
    };

    shelf.innerHTML = ids.map(id => {
      const book = window.CSA_BOOKS_DATA.books.find(item => item.id === id);
      if (!book?.editions[lang]?.available) return '';
      const url = new URL(sections[id], location.href);
      url.searchParams.set('lang', currentLang);
      return `<a href="${url.href}"><img src="${getBookCover(id, lang)}" alt="${book.title[lang]}" width="150" height="180" decoding="async"></a>`;
    }).join('');
  }

  function renderBookGrid(container, books) {
    if (!container) return;
    container.innerHTML = books.map(book => {
      const lang = selectBookLanguage(book);
      const title = book.title[lang] || book.title.it;
      const pitch = book.pitch?.[lang] || book.subtitle?.[lang] || '';
      const amazonUrl = getAmazonPaperbackUrl(book, lang);
      return `
        <article class="csa-book-card" id="book-${book.id}" data-book-id="${book.id}">
          <button type="button" class="csa-card-media" aria-label="${t('featured.viewDetails')}" onclick="window.openCardPreview(this)">
            <img src="${getBookCover(book.id, lang)}" alt="${title}" class="csa-card-cover-img" loading="lazy" decoding="async">
          </button>
          <div class="csa-card-content">
            <span class="csa-card-author">${book.author}</span>
            <h3 class="csa-card-title">${title}</h3>
            <p class="csa-card-pitch">${pitch}</p>
            ${renderCardLanguageBadges(book, lang)}
            <div class="csa-card-actions">
              ${amazonUrl ? `<a href="${amazonUrl}" target="_blank" rel="noopener noreferrer" class="csa-btn csa-btn-amazon csa-btn-block">
                ${t('featured.buyAmazon')}
              </a>` : `<button type="button" class="csa-btn csa-btn-disabled csa-btn-block" disabled>${t('featured.comingSoon')}</button>`}
              <button type="button" class="csa-btn csa-btn-secondary csa-btn-block" onclick="window.openCardPreview(this)">
                ${t('featured.viewDetails')}
              </button>
            </div>
          </div>
        </article>`;
    }).join('');
    configureCardAmazonButtons(container);
  }

  // Render Full Catalog Section
  let currentCatFilter = 'all';
  let currentAgeFilter = 'all';
  let currentSearchQuery = '';
  let showAllBookLanguages = false;
  window.setCatalogAllLanguages = show => {
    showAllBookLanguages = show;
    renderCatalogSection();
  };

  function renderCatalogSection() {
    const container = document.getElementById('csa-catalog-grid');
    if (!container) return;

    const data = window.CSA_BOOKS_DATA;
    if (!data || !data.books) return;

    let filtered = data.books.filter(book => {
      // Must have at least one published edition
      const availLangs = Object.keys(book.editions || {}).filter(k => book.editions[k]?.available);
      if (availLangs.length === 0 || (!showAllBookLanguages && !availLangs.includes(getEffectiveBookLang()))) return false;

      if (currentCatFilter !== 'all' && book.category !== currentCatFilter) return false;
      if (currentAgeFilter !== 'all') {
        const cleanAge = String(book.age || '').replace(/–/g, '-');
        if (currentAgeFilter === '2-5' && cleanAge !== '2-5') return false;
        if (currentAgeFilter === '5-10' && cleanAge !== '5-10') return false;
        if (currentAgeFilter === '7-12' && (cleanAge !== '7-12' && cleanAge !== '7-8')) return false;
      }
      if (currentSearchQuery.trim() !== '') {
        const q = currentSearchQuery.toLowerCase();
        const effLang = getEffectiveBookLang(currentLang);
        const tIt = (book.title.it || '').toLowerCase();
        const tCur = (book.title[currentLang] || '').toLowerCase();
        const tEff = (book.title[effLang] || '').toLowerCase();
        const aut = (book.author || '').toLowerCase();
        const pit = (book.pitch[currentLang] || book.pitch[effLang] || book.pitch.it || '').toLowerCase();
        if (!tIt.includes(q) && !tCur.includes(q) && !tEff.includes(q) && !aut.includes(q) && !pit.includes(q)) return false;
      }
      return true;
    });

    const countEl = document.getElementById('csa-catalog-count');
    if (countEl) {
      countEl.textContent = `${filtered.length} ${t('catalog.resultsCount')}`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="csa-catalog-empty">
          <p class="csa-empty-text">${t('catalog.noResults')}</p>
          <button type="button" class="csa-btn csa-btn-secondary" onclick="window.resetCatalogFilters()">
            ${t('catalog.resetFilters')}
          </button>
        </div>
      `;
      return;
    }

    renderBookGrid(container, filtered);
  }

  window.setCatalogCatFilter = function(cat) {
    currentCatFilter = cat;
    document.querySelectorAll('.csa-cat-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === cat);
    });
    renderCatalogSection();
  };

  window.setCatalogAgeFilter = function(age) {
    currentAgeFilter = age;
    document.querySelectorAll('.csa-age-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-age') === age);
    });
    renderCatalogSection();
  };

  window.resetCatalogFilters = function() {
    currentCatFilter = 'all';
    currentAgeFilter = 'all';
    currentSearchQuery = '';
    const searchInput = document.getElementById('csa-catalog-search-input');
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('.csa-cat-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === 'all');
    });
    document.querySelectorAll('.csa-age-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-age') === 'all');
    });
    renderCatalogSection();
  };

  function getCoverThumbnail(original) {
    const thumbnail = window.CSA_COVER_THUMBNAILS?.[original];
    return thumbnail ? 'assets/editorial/' + thumbnail : original;
  }

  // Helper: resolve book cover URL by language
  function getBookCover(bookId, lang = currentLang) {
    const data = window.CSA_BOOKS_DATA;
    if (!data || !data.books) return `books/${bookId}/it/cover.png`;
    const book = data.books.find(b => b.id === bookId);
    if (!book) return `books/${bookId}/it/cover.png`;
    const effLang = getEffectiveBookLang(lang);
    const hasLang = (book.editions && book.editions[effLang] && (book.editions[effLang].available || book.editions[effLang].comingSoon));
    const coverLang = hasLang ? effLang : 'it';
    return getCoverThumbnail(window.BOOKS_MANIFEST?.[bookId]?.[coverLang]?.cover || `books/${bookId}/${coverLang}/cover.png`);
  }
  window.getBookCover = getBookCover;

  // Specific renderers for universe pages if present
  function renderCantiereSection() {
    const data = window.CSA_BOOKS_DATA;
    if (!data) return;

    const collectionIds = ['csa-vol1', 'csa-vol2'];
    const collections = collectionIds.map(id => data.books.find(book => book.id === id)).filter(Boolean);
    renderBookGrid(document.getElementById('cantiere-collections-grid'), collections);
    const episodes = data.books.filter(book => book.category === 'cantiere' && !collectionIds.includes(book.id));
    const localEpisodes = episodes.filter(book => book.editions[getEffectiveBookLang()]?.available);
    renderBookGrid(document.getElementById('cantiere-episodes-grid'),
      localEpisodes.length ? localEpisodes : episodes.filter(book => book.editions.en?.available));
  }

  function getPrintEdition(edition, variant) {
    return edition.printVariants?.[variant] || edition;
  }

  function renderPrintSelector(selected, action) {
    return `
      <div class="csa-card-languages csa-print-options">
        <span class="csa-lang-label">${t('catalog.printFormat')}</span>
        <div class="csa-card-language-options">
          ${['colori', 'bn'].map(key => `
            <button type="button" class="csa-lang-pill" aria-pressed="${key === selected}"
              data-print="${key}" onclick="window.${action}('${key}', this)">
              <span class="csa-print-icon csa-print-${key}" aria-hidden="true"></span>
              ${t('modal.print.' + key)}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderItalianEdition() {
    return `<div class="csa-card-languages">
      <span class="csa-lang-label">${t('catalog.availableEditions')}</span>
      <span class="csa-edition-badge single"><img src="https://flagcdn.com/24x18/it.png" width="15" height="11" alt=""> Italiano</span>
    </div>`;
  }

  window.switchCardPrint = function(variant, control) {
    const card = control.closest('[data-book-id]');
    const book = window.CSA_BOOKS_DATA.books.find(item => item.id === card.dataset.bookId);
    if (!book?.editions.it?.printVariants) return;
    card.querySelectorAll('[data-print]').forEach(button => {
      button.setAttribute('aria-pressed', String(button === control));
    });
    const edition = getPrintEdition(book.editions.it, variant);
    const amazon = card.querySelector('.csa-btn-amazon');
    configureAmazonButton(amazon, book, edition);
  };

  function renderSchoolBook() {
    const card = document.getElementById('csa-school-book');
    if (!card) return;
    const book = window.CSA_BOOKS_DATA.books.find(book => book.id === card.dataset.bookId);
    if (!book) return;
    const edition = getPrintEdition(book.editions.it, selectedSchoolPrint);
    card.querySelector('[data-school-editions]').innerHTML =
      renderPrintSelector(selectedSchoolPrint, 'switchSchoolPrint') + renderItalianEdition();
    const button = card.querySelector('.csa-btn-amazon');
    configureAmazonButton(button, book, edition);
    document.querySelectorAll('[data-school-page]').forEach(page => {
      page.src = 'assets/editorial/bussola-' + selectedSchoolPrint + '-p' + page.dataset.schoolPage + '.webp';
    });
  }

  window.openSchoolSample = function() {
    const card = document.getElementById('csa-school-book');
    openBookModal(card.dataset.bookId, 'it', selectedSchoolPrint);
  };

  window.switchSchoolPrint = function(variant) {
    selectedSchoolPrint = variant;
    renderSchoolBook();
    document.querySelector(`#csa-school-book [data-print="${variant}"]`)?.focus();
  };

  window.switchModalPrintVariant = function(variant) {
    if (!activeModalState) return;
    selectedSchoolPrint = variant;
    activeModalState.printVariant = variant;
    activeModalState.currentPage = 0;
    updateModalPagesList();
    updateModalContent();
    renderSchoolBook();
    document.querySelector(`#csa-book-modal [data-print="${variant}"]`)?.focus();
  };

  function renderBookHero(id) {
    const hero = document.querySelector(`[data-book-hero="${id}"]`);
    const book = window.CSA_BOOKS_DATA?.books.find(item => item.id === id);
    if (!hero || !book) return;
    const lang = selectBookLanguage(book);
    const cover = hero.querySelector('.book-hero-cover');
    cover.src = getBookCover(id, lang);
    cover.alt = book.title[lang];
    hero.querySelector('[data-hero-title]').textContent = book.title[lang];
    hero.querySelector('[data-hero-preview]').onclick = () => openBookModal(id, lang);
    document.querySelectorAll('[data-hero-spread]').forEach((page, index) => {
      page.src = `assets/editorial/${id}-inside-${lang}-${index + 1}.webp`;
    });
    configureAmazonButton(hero.querySelector('.csa-btn-amazon'), book, book.editions[lang]);
  }

  // Reader reviews
  const reviewsSliderState = {
    currentIndex: 0,
    touchStartX: 0,
    touchEndX: 0,
    initialized: false
  };

  function getVisibleReviewCardsCount() {
    const width = window.innerWidth;
    if (width > 1024) return 3;
    if (width > 640) return 2;
    return 1;
  }

  function getMaxReviewIndex() {
    const reviews = window.CSA_AMAZON_REVIEWS || [];
    const visible = getVisibleReviewCardsCount();
    return Math.max(0, reviews.length - visible);
  }

  function renderReviewCards() {
    const track = document.getElementById('reviews-slider-track');
    if (!track) return;

    const reviews = window.CSA_AMAZON_REVIEWS || [];
    if (!reviews || reviews.length === 0) return;

    const ratingLabel = t('reviews.ratingLabel') || 'Valutazione: ';
    const amazonSource = t('reviews.amazonSource') || 'Recensione Amazon';

    track.innerHTML = reviews.map((review, idx) => {
      const initial = review.reviewer ? review.reviewer.charAt(0).toUpperCase() : '★';
      const textObj = review.text || {};
      const reviewText = textObj[currentLang] || textObj.it || textObj.en || (typeof review.text === 'string' ? review.text : '');

      return `
        <article class="review-card" data-review-index="${idx}">
          <div class="review-card-header">
            <div class="review-stars" aria-label="${ratingLabel} 5/5">
              <span class="review-rating-label">${ratingLabel}</span>
              <span class="review-stars-icons" aria-hidden="true">★★★★★</span>
            </div>
            <span class="review-quote-mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
            </span>
          </div>
          <div class="review-body">
            <p class="review-text">"${reviewText}"</p>
          </div>
          <div class="review-card-footer">
            <div class="reviewer-meta">
              <div class="reviewer-avatar" aria-hidden="true">${initial}</div>
              <h3 class="reviewer-name">${review.reviewer}</h3>
            </div>
            <div class="review-amazon-badge" title="Recensione autentica da Amazon">
              <img src="assets/amazon-logo.jpg" alt="Amazon" class="review-amazon-img" width="18" height="18" onerror="this.style.display='none'" />
              <span class="amazon-label-text">${amazonSource}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    updateReviewsSliderPosition();
    renderReviewIndicators();
  }

  function slideReviews(direction) {
    const maxIndex = getMaxReviewIndex();
    let nextIndex = reviewsSliderState.currentIndex + direction;
    if (nextIndex < 0) nextIndex = 0;
    if (nextIndex > maxIndex) nextIndex = maxIndex;

    reviewsSliderState.currentIndex = nextIndex;
    updateReviewsSliderPosition();
    updateReviewIndicators();
  }
  window.slideReviews = slideReviews;

  function goToReviewSlide(index) {
    const maxIndex = getMaxReviewIndex();
    reviewsSliderState.currentIndex = Math.min(Math.max(0, index), maxIndex);
    updateReviewsSliderPosition();
    updateReviewIndicators();
  }
  window.goToReviewSlide = goToReviewSlide;

  function updateReviewsSliderPosition() {
    const track = document.getElementById('reviews-slider-track');
    const prevBtn = document.getElementById('reviews-prev-btn');
    const nextBtn = document.getElementById('reviews-next-btn');
    if (!track) return;

    const firstCard = track.querySelector('.review-card');
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.gap) || 24;

    const offset = reviewsSliderState.currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;

    const maxIndex = getMaxReviewIndex();
    if (prevBtn) {
      prevBtn.disabled = (reviewsSliderState.currentIndex === 0);
    }
    if (nextBtn) {
      nextBtn.disabled = (reviewsSliderState.currentIndex >= maxIndex);
    }
  }

  function renderReviewIndicators() {
    const indicators = document.getElementById('reviews-indicators');
    if (!indicators) return;

    const maxIndex = getMaxReviewIndex();
    const totalDots = maxIndex + 1;

    if (totalDots <= 1) {
      indicators.style.display = 'none';
      return;
    }

    indicators.style.display = 'flex';
    let dotsHtml = '';
    for (let i = 0; i < totalDots; i++) {
      const isActive = i === reviewsSliderState.currentIndex;
      dotsHtml += `
        <button type="button" 
                class="reviews-dot ${isActive ? 'active' : ''}" 
                data-dot-index="${i}" 
                role="tab" 
                aria-selected="${isActive ? 'true' : 'false'}" 
                aria-label="${i + 1} / ${totalDots}"
                onclick="window.goToReviewSlide(${i})">
        </button>
      `;
    }
    indicators.innerHTML = dotsHtml;
  }

  function updateReviewIndicators() {
    const dots = document.querySelectorAll('.reviews-dot');
    dots.forEach((dot, idx) => {
      const isActive = idx === reviewsSliderState.currentIndex;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  function initReviewsSlider() {
    const track = document.getElementById('reviews-slider-track');
    const carousel = document.getElementById('reviews-carousel');
    const prevBtn = document.getElementById('reviews-prev-btn');
    const nextBtn = document.getElementById('reviews-next-btn');

    if (!track || !carousel) return;

    renderReviewCards();

    if (prevBtn) {
      prevBtn.onclick = (e) => {
        e.preventDefault();
        slideReviews(-1);
      };
    }

    if (nextBtn) {
      nextBtn.onclick = (e) => {
        e.preventDefault();
        slideReviews(1);
      };
    }

    if (!reviewsSliderState.initialized) {
      reviewsSliderState.initialized = true;

      carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          slideReviews(-1);
        } else if (e.key === 'ArrowRight') {
          slideReviews(1);
        }
      });

      carousel.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) {
          reviewsSliderState.touchStartX = e.touches[0].clientX;
        }
      }, { passive: true });

      carousel.addEventListener('touchend', (e) => {
        if (e.changedTouches && e.changedTouches.length === 1) {
          reviewsSliderState.touchEndX = e.changedTouches[0].clientX;
          const diff = reviewsSliderState.touchStartX - reviewsSliderState.touchEndX;
          if (Math.abs(diff) > 40) {
            if (diff > 0) slideReviews(1);
            else slideReviews(-1);
          }
        }
      }, { passive: true });

      window.addEventListener('resize', () => {
        const maxIdx = getMaxReviewIndex();
        if (reviewsSliderState.currentIndex > maxIdx) {
          reviewsSliderState.currentIndex = maxIdx;
        }
        updateReviewsSliderPosition();
        renderReviewIndicators();
      });
    }
  }

  // Mobile navigation drawer toggle
  function initNavigation() {
    const toggle = document.getElementById('csa-menu-toggle');
    const drawer = document.getElementById('csa-mobile-drawer');
    const closeBtn = document.getElementById('csa-drawer-close');

    if (toggle && drawer) {
      const closeDrawer = () => {
        drawer.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      };
      toggle.addEventListener('click', () => {
        if (drawer.classList.contains('open')) {
          closeDrawer();
          return;
        }
        drawer.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
        closeBtn?.focus();
      });
      closeBtn?.addEventListener('click', closeDrawer);
      drawer.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeDrawer();
      });
    }

    // Catalog search input listener
    const searchInput = document.getElementById('csa-catalog-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value;
        renderCatalogSection();
      });
    }

    // Mobile language select listener
    const mobileSelect = document.getElementById('mobile-lang-select');
    if (mobileSelect) {
      mobileSelect.addEventListener('change', (e) => {
        setLanguage(e.target.value);
      });
    }
  }

  // Handle URL hash direct deep links (e.g. #book-einstein)
  function handleHashDeepLinks() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#book-')) {
      const bookId = hash.replace('#book-', '');
      setTimeout(() => {
        openBookModal(bookId);
      }, 200);
    }
  }

  // DOM ready bootstrap
  document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initNavigation();
    initReviewsSlider();
    handleHashDeepLinks();
    window.addEventListener('hashchange', handleHashDeepLinks);
  });

})();
