const {spawn}=require('child_process');
const fs=require('fs');const os=require('os');const path=require('path');const assert=require('assert/strict');
const root=path.resolve(__dirname,'..');
const chrome=process.env.CHROME_PATH || 'C:\\Users\\Marco\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'otto-browser-'));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const port=18765, debug=18766;
const base=`http://127.0.0.1:${port}/accesso/4dcbbaee2e69a278e4e59eab50430ccc/`;
const server=spawn(process.execPath,['serve.js'],{cwd:root,env:{...process.env,CSA_PREVIEW_PORT:String(port)},stdio:'ignore'});
const browser=spawn(chrome,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check',`--user-data-dir=${profile}`,`--remote-debugging-port=${debug}`,'about:blank'],{stdio:'ignore',windowsHide:true});
let ws;async function retry(fn){for(let i=0;i<80;i++){try{const v=await fn();if(v)return v;}catch{}await wait(250);}throw Error('Timeout waiting for browser state');}
(async()=>{
 const tabs=await retry(async()=>{let r=await fetch(`http://127.0.0.1:${debug}/json/list`);return r.json()});
 ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let seq=0,pending=new Map();ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){let [r,j]=pending.get(m.id);pending.delete(m.id);m.error?j(Error(m.error.message)):r(m.result);}};
 const cdp=(method,params={})=>new Promise((r,j)=>{let id=++seq;pending.set(id,[r,j]);ws.send(JSON.stringify({id,method,params}));});
 const ev=async expression=>(await cdp('Runtime.evaluate',{expression,returnByValue:true})).result.value;
 const navigate=async (url,selector)=>{await cdp('Page.navigate',{url});await retry(()=>ev(`document.readyState!=='loading' && !!document.querySelector(${JSON.stringify(selector)})`));};
 await cdp('Page.enable');
 for(const lang of ['it','en','fr','es']){
  await navigate(base+`?lang=${lang}`,'#input-secret-key');
  await retry(()=>ev(`document.documentElement.lang === '${lang}'`));
  assert.equal(await ev('document.querySelector("#input-secret-key").type'),'password');
  assert.equal(await ev('document.querySelector("#chk-marketing").checked'),false);
  assert.equal(await ev('getComputedStyle(document.body).backgroundColor'),'rgb(7, 19, 37)');
  assert.equal(await ev('getComputedStyle(document.querySelector(".access-title")).color'),'rgb(255, 244, 219)');
  await ev(`document.querySelector('#input-secret-key').value='wrong';document.querySelector('#form-enter-key').requestSubmit()`);
  assert.equal(await ev('document.querySelector("#key-feedback").classList.contains("error")'),true);
  assert.equal(await ev('document.querySelector("#key-feedback").textContent.includes("OTTO")'),false);
  await ev(`document.querySelector('#input-secret-key').value='otto';document.querySelector('#form-enter-key').requestSubmit()`);
  await retry(()=>ev('!!document.querySelector(".hero-copy")'));
  assert.equal(await ev('getComputedStyle(document.querySelector(".hero-copy h1")).color'),'rgb(247, 249, 251)');
  for(const [suffix,selector] of [['museo/index.html','#main'],['carte/index.html','body'],['animazioni/index.html','body'],['animazioni/06.Ginocchio.Bionico/index.html','#canvas-wrap'],['animazioni/07.Buco.Nero/index.html','#canvas-wrap']]){
   await navigate(base+`bonus/${lang}/${suffix}`,selector);
   await retry(()=>ev(`location.pathname.includes('/bonus/${lang}/') && !!document.querySelector(${JSON.stringify(selector)})`));
  }
  await navigate(base+`?lang=${lang}&pagina=accesso`,'#btn-relock');
  await ev('document.querySelector("#btn-relock").click()');
  assert.equal(await ev('sessionStorage.getItem("otto_unlocked")'),null);
  await navigate(base+`bonus/${lang}/museo/index.html`,'#input-secret-key');
  console.log(`${lang}: key, wrong key, unlock, home colors, bonus pages, relock & direct-entry protection OK`);
 }
 await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await navigate(base+'?lang=it','#input-secret-key');
 assert.equal(await ev('document.documentElement.scrollWidth <= innerWidth'),true);
 const shot=await cdp('Page.captureScreenshot',{format:'png'});const output=path.join(os.tmpdir(),'otto-mobile-review.png');fs.writeFileSync(output,Buffer.from(shot.data,'base64'));console.log('Mobile screenshot: '+output);
 await cdp('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
 const shot2=await cdp('Page.captureScreenshot',{format:'png'});const output2=path.join(os.tmpdir(),'otto-desktop-review.png');fs.writeFileSync(output2,Buffer.from(shot2.data,'base64'));console.log('Desktop screenshot: '+output2);
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{if(ws)ws.close();browser.kill();server.kill();});
