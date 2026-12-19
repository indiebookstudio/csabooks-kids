const fs = require('fs');
const assert = require('assert/strict');
const path = require('path');
const vm = require('vm');
const config = require('../config/permanent-einstein-route.json');
for (const root of [config.internalSource, config.targetDirectory]) {
  const read = name => fs.readFileSync(path.join(root,name),'utf8');
  const html = read('index.html');
  assert(!html.includes('editorial.css') && !html.includes('editorial-reader'));
  const app = read('assets/js/app.js');
  assert(app.includes("sessionStorage.getItem('otto_unlocked')"));
  assert(app.includes('type="password" id="input-secret-key"'));
  for(const lang of ['it','en','fr','es']) {
    const {access} = JSON.parse(read('i18n/'+lang+'.json'));
    assert(access.path1Error && !/\bOTTO\b/i.test(access.path1Error));
    const location={protocol:'https:',pathname:`/${root}/bonus/${lang}/museo/index.html`,replace:url=>location.redirect=url};
    const document={documentElement:{style:{}}};
    const context={location,document,sessionStorage:{getItem:()=>null},window:{addEventListener(){}}};
    vm.runInNewContext(read('assets/js/bonus-access.js'),context);
    assert.equal(location.redirect,`/${root}/?lang=${lang}&pagina=accesso`);
    assert.equal(document.documentElement.style.visibility,'hidden');
    delete location.redirect; context.sessionStorage.getItem=()=> 'true';
    vm.runInNewContext(read('assets/js/bonus-access.js'),context);
    assert.equal(location.redirect,undefined);
  }
  function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(p.endsWith('.html')){const s=fs.readFileSync(p,'utf8');const m=s.match(/<script src="([^"]*bonus-access\.js)"><\/script>/);assert(m,`${p}: no key guard`);assert(fs.existsSync(path.resolve(path.dirname(p),m[1])),`${p}: missing guard script`);}}}
  walk(path.join(root,'bonus'));
}
console.log('Otto: isolated theme, password, session, four languages and all bonus page guards OK');
