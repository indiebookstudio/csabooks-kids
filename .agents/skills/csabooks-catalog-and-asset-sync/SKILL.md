---
name: csabooks-catalog-and-asset-sync
description: >-
  Procedura obbligatoria, completa e infallibile per l'aggiunta di un nuovo libro,
  di una nuova lingua/traduzione (IT, EN, FR, DE, ES, ecc.) o per l'aggiornamento
  delle copertine e degli asset multimediali in CSA Books Kids. Include la checklist
  delle 7 aree critiche: banner di inizio pagina (hero campagna), pagine dedicate agli
  episodi, pagine bonus, email transazionali (Brevo), script di build manifest/runtime,
  dati centrali books.json e suite di test automatizzati.
---

# CSA Books Kids — Procedura e Checklist Sincronizzazione Libri, Traduzioni e Copertine

Questa skill documenta **la procedura obbligatoria, passo dopo passo** per evitare qualsiasi dimenticanza quando:
1. Si aggiornano le copertine o gli interni di libri esistenti (es. Raccolta Vol 1, Raccolta Vol 2, Einstein, ecc.).
2. Si aggiunge una nuova traduzione / edizione linguistica (es. edizione francese, inglese, tedesca, spagnola).
3. Si pubblica un nuovo volume o una nuova storia.

---

## ⚠️ I 7 Punti Critici Spesso Dimenticati (Regola del "Non Basta Copiare in `books/`")

Copiare un'immagine in `books/<id>/<lang>/cover.png` **NON È SUFFICIENTE**. Il sito possiede banner promozionali, pagine dedicate con fallback HTML statico, pagine bonus, template email API e file di configurazione che necessitano di sincronizzazione simultanea.

Ogni volta che si tocca una copertina o una lingua, bisogna verificare e aggiornare **tutti i 7 punti**:

```
[1] Asset Canonici (`books/`)
 └── [2] Banner di Inizio Pagina (Campagne & Hero)
      └── [3] Pagine Dedicate (Episodi / Serie)
           └── [4] Pagine Bonus da Colorare
                └── [5] Email API (`api/send-bonus.js`)
                     └── [6] Manifest & Runtime (`npm run build`)
                          └── [7] Suite di Test (`audit` & `verify`)
```

---

## Checklist Dettagliata per Punto

### 1. Asset Canonici (`books/`)
- Directory: `books/<book-id>/<lang>/`
- File richiesti:
  - `cover.png` (copertina ad alta risoluzione)
  - `back.png` (retro di copertina)
  - `interiors/01.png` ... `interiors/XX.png` (pagine sfogliabili dell'anteprima)
- Verifica che i percorsi delle nuove immagini abbiano estensioni corrette e che non ci siano file corrotti.

---

### 2. Banner di Inizio Pagina (Hero e Campagne Attive)
I banner in cima alla Home (`index.html`) e alla pagina franchise (`cantiere.html`) NON leggono sempre direttamente da `books/`:
- **Campagna Natale / Promozionale (`assets/campaigns/<campaign>/covers/`)**:
  - Se è attiva una campagna (es. `christmas-2026`), le copertine usate dalle slide sono fisicamente in `assets/campaigns/<campaign>/covers/`.
  - **Azione obbligatoria**: Aggiornare o copiare la nuova copertina per **tutte le lingue supportate** (`csa-volume-1-it.png`, `csa-volume-1-en.png`, `csa-volume-1-fr.png`, `csa-volume-2-it.png`, `csa-volume-2-en.png`, `csa-volume-2-fr.png`).
- **File di Configurazione Campagna (`config/campaign-*.js` e `manifest.json`)**:
  - Verificare l'array delle slide per ogni lingua (`it`, `en`, `fr`, ecc.).
  - Controllare che la slide della raccolta (`01-raccolte`) o del libro sia presente per **tutte le lingue attive** (non tralasciare il francese o l'inglese!).
  - Verificare che i testi (`eyebrow`, `title`, `body`, `badge`, `cta`) siano tradotti in modo appropriato.
- **Hero di `cantiere.html` (o `scienza.html`)**:
  - Controllare i tag `#csa-cantiere-hero-img1` e `#csa-cantiere-hero-img2`.
  - In `js/script.js`, verificare che la funzione di cambio lingua aggiorni i percorsi di questi elementi per tutte le lingue supportate.

---

### 3. Pagine Dedicate agli Episodi (`csa-vol*-ep*.html`)
Ogni volume raccoglie 4 storie con relative pagine dedicate ai contenuti multimediali (es. `csa-vol1-ep1-ita-...html` o `csa-vol2-ep1-ita-...html`).
- **Fallback HTML Statico**:
  - Verificare che il tag `<img id="episode-book-cover-img" src="...">` statico nel sorgente HTML punti a un file esistente (es. `books/csa-vol2/it/cover.png`) e **MAI** a percorsi vecchi o cancellati (come vecchi `assets/.../Front.Cover.png`).
  - Verificare il tag `<img id="episode-story-cover-img" src="...">`.
- **Logica Dinamica Multilingua in `js/script.js` (`updateEpisodePage`)**:
  - Verificare che al cambio lingua (`lang === 'it'`, `'fr'`, `'en'`/altre) l'elemento `#episode-book-cover-img` carichi la copertina localizzata:
    - Vol 1: `books/csa-vol1/<lang>/cover.png`
    - Vol 2: `books/csa-vol2/<lang>/cover.png`
  - Verificare che i file audio (`.Audio.wav`), video (`.Video.mp4`) e poster (`.Cover.png`) siano presenti nella rispettiva cartella `Bundle.Volume.*/<LANG>/Bonus/`.

---

### 4. Pagine Bonus da Colorare (`csa-vol*-bonus-*.html`)
- **Fallback HTML Statico**:
  - Verificare che `<img id="bonus-cover-img" src="...">` punti al percorso valido `books/csa-vol*/it/cover.png`.
- **Logica Dinamica Multilingua in `js/script.js`**:
  - Controllare il blocco `bonusMainEl`:
    ```javascript
    if (bonusCoverImg) {
      if (isVol2) {
        bonusCoverImg.src = (lang === 'it')
          ? 'books/csa-vol2/it/cover.png'
          : ((lang === 'fr') ? 'books/csa-vol2/fr/cover.png' : 'books/csa-vol2/en/cover.png');
      } else {
        bonusCoverImg.src = (lang === 'it')
          ? 'books/csa-vol1/it/cover.png'
          : ((lang === 'fr') ? 'books/csa-vol1/fr/cover.png' : 'books/csa-vol1/en/cover.png');
      }
    }
    ```
  - Verificare che i placeholder del form, i testi dei pulsanti e i badge siano allineati per la lingua.

---

### 5. Template Email Transazionali (`api/send-bonus.js`)
Quando un utente richiede il PDF bonus via email, la funzione Edge `/api/send-bonus` invia l'email tramite Brevo con allegato PDF e immagine di copertina:
- **Funzione `getVolumeAssets(volNum, lang)`**:
  - Mappatura obbligatoria per Vol 1 e Vol 2 in tutte le lingue (IT, EN, FR, ecc.):
    ```javascript
    coverUrl: `https://csabookskids.com/books/csa-vol${volNum}/${lang}/cover.png`
    pdfUrl: `https://csabookskids.com/assets/construction-site-adventures/Bundle.Volume.${volNum}/${LANG}/Bonus/Bonus.CSA.Vol.${volNum}.pdf`
    attachmentName: `Bonus-CSA-Volume${volNum}-...pdf`
    ```
- **Oggetto e Corpo Email (`EMAIL_I18N`)**:
  - Verificare che per Vol 2 il testo intro citi i personaggi corretti (Nina la betoniera, Rino il rullo, Benny, Leo) nella lingua del destinatario.
  - Verificare il tag `<img src="${volAssets.coverUrl}" ...>` nel template HTML dell'email.

---

### 6. File Dati Centrali & Compilazione Runtime
- **`data/books.json`**:
  - Inserire/aggiornare l'edizione in `books[x].editions.<lang>` con:
    - `title` localizzato
    - `available: true` (oppure `comingSoon: true` se in preparazione)
    - `asin`: ASIN Amazon paperback verificato (MAI Kindle)
    - `amazon.<marketplace>`: URL diretti allo store Amazon corrispondente
- **Rigenerazione Manifest e Runtime**:
  - Eseguire sempre:
    ```bash
    node scripts/generate-books-manifest.js
    node scripts/compile-runtime.js
    ```
  - Questo aggiorna:
    - `data/books-manifest.json`
    - `data/books-manifest.js`
    - `data/runtime-data.js`

---

### 7. Esecuzione Test di Salvaguardia Obbligatori
Prima di considerare concluso qualsiasi intervento su libri o traduzioni, eseguire l'intera suite:
```bash
# 1. Audit strutturali specifici CSA
node scripts/audit-csa-vol1.js
node scripts/audit-csa-vol2.js

# 2. Test del banner di inizio pagina (Campagna Natale)
node tests/test-christmas-hero.js

# 3. Test internazionalizzazione episodi e catalogo
node tests/test-csa-episodes-i18n.js
node tests/test-all-catalog-amazon.js
node tests/test-multilingual-catalog-rules.js

# 4. Test rotte QR code immutabili
node tests/test-qr-routes.js

# 5. Suite di verifica globale
node scripts/verify-all-tests.js
```
Tutti i test **devono terminare con 0 errori**. Se un test fallisce, significa che una lingua, una slide o un asset è rimasto disallineato.

---

## Schema Riepilogativo Rapido delle Corrispondenze

| Elemento / Punto | Italiano (`it`) | Inglese (`en`) | Francese (`fr`) |
| :--- | :--- | :--- | :--- |
| **Copertina Vol 1** | `books/csa-vol1/it/cover.png` | `books/csa-vol1/en/cover.png` | `books/csa-vol1/fr/cover.png` |
| **Copertina Vol 2** | `books/csa-vol2/it/cover.png` | `books/csa-vol2/en/cover.png` | `books/csa-vol2/fr/cover.png` |
| **Banner Natale Vol 1** | `csa-volume-1-it.png` | `csa-volume-1-en.png` | `csa-volume-1-fr.png` |
| **Banner Natale Vol 2** | `csa-volume-2-it.png` | `csa-volume-2-en.png` | `csa-volume-2-fr.png` |
| **PDF Bonus Vol 1** | `Bundle.Volume.1/IT/Bonus/...` | `Bundle.Volume.1/EN/Bonus/...` | `Bundle.Volume.1/FR/Bonus/...` |
| **PDF Bonus Vol 2** | `Bundle.Volume.2/IT/Bonus/...` | `Bundle.Volume.2/EN/Bonus/...` | `Bundle.Volume.2/FR/Bonus/...` |
| **ASIN Amazon Vol 1** | `B0HN4QMLV1` | `B0HR9DZ64D` | `B0HSC66326` |
| **ASIN Amazon Vol 2** | `B0HRYHGF5K` | `B0HRYHGF5K` | Coming Soon / Previsto |
