/**
 * scripts/poll_deploy.js
 * 
 * Monitora dinamicamente l'avanzamento del workflow di GitHub Actions per il repository.
 * Uso:
 *   node scripts/poll_deploy.js [commit-sha-o-run-id]
 * Se non fornito, controlla automaticamente l'ultimo workflow run sul branch main.
 */

const https = require('https');
const { execSync } = require('child_process');

const REPO = 'indiebookstudio/csabooks-kids';
const targetCommit = process.argv[2] || null;

let authToken = process.env.GITHUB_TOKEN || '';
if (!authToken) {
  try {
    const gitPath = 'C:\\Users\\Marco\\AppData\\Local\\GitHubDesktop\\app-3.6.10\\resources\\app\\git\\cmd\\git.exe';
    const input = 'protocol=https\nhost=github.com\n\n';
    const cred = execSync(`"${gitPath}" credential fill`, { input, encoding: 'utf8' });
    const match = cred.match(/^password=(.+)$/m);
    if (match) {
      authToken = match[1].trim();
    }
  } catch (e) {}
}

function requestJson(url) {
  return new Promise((resolve, reject) => {
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Antigravity-Monitor'
    };
    if (authToken) {
      headers['Authorization'] = `token ${authToken}`;
    }
    const opts = { headers };
    https.get(url, opts, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({ status: res.statusCode, data: json });
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function findTargetRun() {
  const url = `https://api.github.com/repos/${REPO}/actions/runs?branch=main&per_page=5`;
  const res = await requestJson(url);
  if (!res.data.workflow_runs || res.data.workflow_runs.length === 0) {
    return null;
  }
  if (targetCommit) {
    const run = res.data.workflow_runs.find(r => r.head_sha.startsWith(targetCommit) || String(r.id) === targetCommit);
    return run || null;
  }
  return res.data.workflow_runs[0];
}

async function printFailureDetails(runId) {
  try {
    const jobsUrl = `https://api.github.com/repos/${REPO}/actions/runs/${runId}/jobs`;
    const res = await requestJson(jobsUrl);
    if (!res.data.jobs) return;
    
    console.error('\n🔍 DETTAGLIO FALLIMENTO JOB:');
    for (const job of res.data.jobs) {
      console.error(`\nJob: ${job.name} (Status: ${job.status}, Conclusion: ${job.conclusion})`);
      if (job.steps) {
        job.steps.forEach(step => {
          const icon = step.conclusion === 'success' ? '✅' : (step.conclusion === 'failure' ? '❌' : '⚪');
          console.error(`  ${icon} Step ${step.number}: ${step.name} -> ${step.conclusion || step.status}`);
        });
      }
      if (job.check_run_url) {
        try {
          const annRes = await requestJson(`${job.check_run_url}/annotations`);
          if (Array.isArray(annRes.data) && annRes.data.length > 0) {
            console.error('\n⚠️ ANNOTAZIONI DI ERRORE:');
            annRes.data.forEach(ann => {
              console.error(`  [${ann.annotation_level.toUpperCase()}] ${ann.message}`);
            });
          }
        } catch (err) {}
      }
    }
  } catch (e) {
    console.error('Impossibile recuperare i dettagli del job:', e.message);
  }
}

async function monitor() {
  console.log(`📡 Connessione a GitHub Actions per ${REPO}${authToken ? ' (Autenticato)' : ''}...`);
  let run = null;
  let attempts = 0;

  while (!run && attempts < 15) {
    attempts++;
    run = await findTargetRun();
    if (!run) {
      console.log(`In attesa che GitHub registri il run (tentativo ${attempts}/15)...`);
      await new Promise(r => setTimeout(r, 4000));
    }
  }

  if (!run) {
    console.error('❌ Nessun workflow run individuato per il commit specificato.');
    process.exit(1);
  }

  console.log(`🚀 Monitoraggio Run #${run.id}: "${run.name}"`);
  console.log(`   Commit: ${run.head_sha.slice(0, 7)} — "${run.head_commit ? run.head_commit.message.split('\n')[0] : ''}"`);
  console.log(`   URL: ${run.html_url}`);

  const startTime = Date.now();
  while (true) {
    const runRes = await requestJson(`https://api.github.com/repos/${REPO}/actions/runs/${run.id}`);
    const current = runRes.data;
    const elapsedSec = Math.round((Date.now() - startTime) / 1000);
    const timeStr = `${Math.floor(elapsedSec / 60)}m ${elapsedSec % 60}s`;

    console.log(`[${new Date().toLocaleTimeString()}] (${timeStr}) Status: ${current.status} | Conclusion: ${current.conclusion || 'in corso...'}`);

    if (current.status === 'completed') {
      if (current.conclusion === 'success') {
        console.log(`\n🎉 DEPLOY COMPLETATO CON SUCCESSO!`);
        console.log(`   Sito aggiornato e online su GitHub Pages e Vercel.`);
        process.exit(0);
      } else {
        console.error(`\n❌ WORKFLOW FALLITO CON STATO: ${current.conclusion}`);
        await printFailureDetails(run.id);
        process.exit(1);
      }
    }

    await new Promise(r => setTimeout(r, 12000));
  }
}

monitor().catch(err => {
  console.error('Errore durante il monitoraggio:', err);
  process.exit(1);
});
