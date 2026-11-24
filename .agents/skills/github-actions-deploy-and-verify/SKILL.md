---
name: github-actions-deploy-and-verify
description: >-
  Procedura obbligatoria e protocollo di verifica post-push per la messa online
  e il deployment automatico su GitHub Actions e Vercel in CSA Books Kids.
  Include il monitoraggio reattivo del workflow run, la prevenzione dei fallimenti
  di race condition tra upload e deploy di GitHub Pages, e la diagnosi immediata
  degli errori via annotazioni e job step logs.
---

# GitHub Actions Deploy & Verification — Procedura e Salvaguardia CI/CD

Questa skill documenta **la procedura tassativa ed esclusiva** che ogni agente deve seguire ogni volta che l'utente chiede di:
- «mettere online»
- «fare il deploy»
- «pubblicare le modifiche»
- «fare push» sul repository.

---

## 🚨 REGOLA ZERO: "Non dire mai che è online prima del verde su GitHub Actions"

È severamente vietato chiudere un task o rispondere all'utente dicendo *"le modifiche sono online"* subito dopo il comando `git push`.
Un push su `main` avvia i runner di GitHub Actions: se il deployment fallisce in cloud, l'utente riceverà un'email di errore dal server (*"All jobs have failed"*) e il sito rimarrà disallineato o rotto.

L'agente **DEVE sempre monitorare il workflow** fino al completamento e verificare che l'esito sia `conclusion: success`.

---

## ⚙️ Architettura Obbligatoria del Workflow (`.github/workflows/deploy.yml`)

Nei repository con grandi asset statici, l'esecuzione di `upload-pages-artifact` e `deploy-pages` **nello stesso job** genera una race condition interna all'API di GitHub:
`Error: No artifacts named "github-pages" were found for this workflow run`.

Il workflow **deve essere sempre strutturato in due job distinti**:
1. **Job `build`**:
   - `Checkout repository`
   - `Setup Node.js`
   - `Setup Pages` (`actions/configure-pages@v5`)
   - Script di generazione (`generate-banners.js`, `sync-einstein-route.js`)
   - Test di integrità (`npm test`)
   - `Upload artifact` (`actions/upload-pages-artifact@v3`)
2. **Job `deploy`**:
   - `needs: build`
   - `environment: github-pages`
   - `Deploy to GitHub Pages` (`actions/deploy-pages@v4` con `timeout: 600000`)

---

## 📋 Checklist Operativa in 5 Passi

```
[1] Test Locali (`npm run build` & `npm test`)
 └── [2] Git Commit & Push su origin/main
      └── [3] Monitoraggio Reattivo (`node scripts/poll_deploy.js <sha>`)
           └── [4] Gestione Automatica Eventuali Errori (Dettagli & Annotazioni)
                └── [5] Conferma all'utente con link al Run e al Sito
```

### 1. Test Locali Preventivi
Prima di inviare qualsiasi commit:
```bash
npm.cmd run build
npm.cmd test
```
Tutti i test devono terminare con codice 0. Non effettuare il push se un test fallisce localmente.

### 2. Git Commit & Push
```bash
& "$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe" add .
& "$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe" commit -m "..."
& "$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe" push origin main
```
Recuperare l'hash del commit appena inviato (i primi 7 caratteri, es. `bfaccfc`).

### 3. Monitoraggio Attivo Obbligatorio
Eseguire lo script di polling passando l'hash del commit (o senza argomenti per l'ultimo run):
```bash
node scripts/poll_deploy.js <commit-sha>
```
Lo script interroga le API pubbliche di GitHub:
- Monitora lo stato ogni 12 secondi.
- Restituisce `exit code 0` se `conclusion === 'success'`.
- Restituisce `exit code 1` ed estrae **tutte le annotazioni e i passaggi falliti** se il run fallisce.

### 4. Diagnosi in caso di Fallimento
Se lo script segnala un fallimento:
1. Leggi le annotazioni di errore stampate dallo script.
2. Identifica se il problema riguarda i test, i timeout o i permessi.
3. Risolvi il problema nel codice o nel workflow.
4. Esegui un nuovo commit, push e ripeti il monitoraggio da Step 1.

### 5. Comunicazione Finale all'Utente
Solo dopo che `scripts/poll_deploy.js` ha restituito:
`🎉 DEPLOY COMPLETATO CON SUCCESSO!`
fornisci la risposta all'utente includendo:
- ID del run GitHub Actions e link diretto (`https://github.com/indiebookstudio/csabooks-kids/actions/runs/...`).
- Esito dei job (`build: success`, `deploy: success`).
- Link al sito live [csabookskids.com](https://csabookskids.com/).
