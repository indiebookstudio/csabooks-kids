# Regole e Istruzioni Operative per Agenti AI in CSA Books Kids

Tutti gli agenti che operano su questo repository **DEVONO** seguire queste regole tassative.

---

## 🚨 REGOLA FONDAMENTALE: Sincronizzazione Libri, Traduzioni e Copertine (Le 7 Aree Critiche)

> **NON BASTA MAI modificare o inserire un file solo dentro `books/<id>/<lang>/`!**
> Ogni volta che si aggiunge un libro, si inserisce una nuova lingua/traduzione (es. IT, EN, FR, DE, ES) o si aggiorna una copertina, l'agente **DEVE** consultare ed eseguire la procedura descritta nella skill:
> [csabooks-catalog-and-asset-sync/SKILL.md](file:///c:/Users/Marco/Documents/GitHub/csabooks-kids/.agents/skills/csabooks-catalog-and-asset-sync/SKILL.md)

### Checklist Obbligatoria dei 7 Punti da Verificare Sempre:

1. **Asset Canonici in `books/`**:
   - `books/<id>/<lang>/cover.png`, `back.png`, `interiors/*.png`.
2. **Banner di Inizio Pagina (Hero & Campagne)**:
   - File copertine in `assets/campaigns/<campaign>/covers/` per TUTTE le lingue supportate (es. `csa-volume-1-fr.png`, `csa-volume-2-fr.png`).
   - Configurazione slide in `config/campaign-*.js` e `assets/campaigns/<campaign>/manifest.json` (verificare che tutte le lingue abbiano la slide della raccolta con copy e CTA tradotti).
   - Hero in `cantiere.html` e `js/script.js` (`#csa-cantiere-hero-img1`, `#csa-cantiere-hero-img2`).
3. **Pagine Dedicate agli Episodi (`csa-vol*-ep*.html`)**:
   - Fallback statico HTML: `<img id="episode-book-cover-img" src="...">` deve puntare ad un file valido esistente (es. `books/csa-vol2/it/cover.png`), MAI a vecchi asset deprecati.
   - Switch dinamico in `js/script.js` (`updateEpisodePage`): copertine e audio/video localizzati per ogni lingua (`it`, `en`, `fr`).
4. **Pagine Bonus da Colorare (`csa-vol*-bonus-*.html`)**:
   - Fallback statico HTML: `<img id="bonus-cover-img" src="...">` aggiornato.
   - Switch dinamico in `js/script.js`: copertina corretta caricata per tutte le lingue.
5. **Funzione Invio Email Transazionali (`api/send-bonus.js`)**:
   - Funzione `getVolumeAssets(volNum, lang)`: URL assoluto `coverUrl` e `pdfUrl` per ciascun volume e per ciascuna lingua (`it`, `en`, `fr`, ecc.).
   - Oggetto e corpo email (`EMAIL_I18N`) allineati con i personaggi del volume specifico.
6. **Catalogo Centrale e Compilazione Runtime**:
   - `data/books.json`: scheda libro ed edizioni linguistiche con ASIN paperback verificati (MAI Kindle).
   - Eseguire sempre `npm run build` (`node scripts/generate-books-manifest.js` e `node scripts/compile-runtime.js`).
7. **Esecuzione Test Automatizzati di Verifica**:
   - Eseguire e far superare con 0 errori:
     - `node scripts/audit-csa-vol1.js`
     - `node scripts/audit-csa-vol2.js`
     - `node tests/test-christmas-hero.js`
     - `node tests/test-csa-episodes-i18n.js`
     - `node tests/test-qr-routes.js`
     - `node scripts/verify-all-tests.js`

---

## 🚨 REGOLA FONDAMENTALE DI DEPLOY: Verifica Obbligatoria GitHub Actions prima di dire che è Online

> **NON DIRE MAI CHE È ONLINE DOPO IL SOLO `git push`!**
> Ogni volta che si effettua un push per mettere online modifiche, l'agente **DEVE** seguire la procedura descritta nella skill:
> [github-actions-deploy-and-verify/SKILL.md](file:///c:/Users/Marco/Documents/GitHub/csabooks-kids/.agents/skills/github-actions-deploy-and-verify/SKILL.md)
>
> 1. Verificare che `.github/workflows/deploy.yml` mantenga la separazione a 2 job (`build` e `deploy`).
> 2. Eseguire sempre `npm.cmd test` e `npm.cmd run build` prima di inviare il commit.
> 3. Dopo `git push origin main`, avviare il monitoraggio attivo del workflow eseguendo:
>    ```bash
>    node scripts/poll_deploy.js <commit-sha>
>    ```
> 4. Attendere fino al completamento e verificare che lo status finale sia `conclusion: success`.
> 5. Se il run fallisce, leggere le annotazioni di errore stampate dallo script, risolvere la causa del problema ed eseguire un nuovo push con nuovo monitoraggio.

---

## Altre Regole Operative del Repository

1. **Solo Copertina Flessibile (Paperback)**:
   - Non proporre né pubblicare link Kindle o copertina rigida. Solo paperback verificati. Se non verificato, `available: false` / `comingSoon: true`.
2. **Immutabilità delle Rotte QR**:
   - Non modificare mai gli slug delle pagine stampate sui libri cartacei (gestite in `404.html`, `vercel.json` e file HTML dedicati).
3. **Link Cliccabili**:
   - Riportare sempre nei messaggi link a file cliccabili in formato `file:///` con slash in avanti.
