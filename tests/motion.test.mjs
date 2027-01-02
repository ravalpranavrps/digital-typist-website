import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {locales,paths} from '../src/site.mjs';
import {renderDocument} from '../src/document.mjs';

const names=['संस्कृत','ગુજરાતી','हिन्दी','English'];
const codes=['sa','gu','hi','en'];
for(const lang of locales){
  test(lang+' native language order, stable values and locale default',()=>{
    const html=renderDocument(lang,'contact');
    const opts=[...html.matchAll(/<option lang="(.*?)" value="(.*?)"( selected)?>(.*?)<\/option>/g)];
    assert.deepEqual(opts.map(m=>m[1]),codes);
    assert.deepEqual(opts.map(m=>m[2]),codes);
    assert.deepEqual(opts.map(m=>m[4]),names);
    assert.deepEqual(opts.filter(m=>m[3]).map(m=>m[1]),[lang]);
    for(const path of ['', 'about','services/manuscript-digitisation']){
      const page=renderDocument(lang,path);
      const spans=names.map((name,i)=>page.indexOf('<span lang="'+codes[i]+'">'+name+'</span>'));
      assert.ok(spans.every((v,i)=>v>=0 && (!i || v>spans[i-1])));
    }
    assert.ok(renderDocument(lang,'').includes(names.join(' · ')));
  });
  test(lang+' accessible top link, local enhancements and structured language order',()=>{
    for(const path of paths){
      const page=renderDocument(lang,path);
      assert.ok(page.includes('href="#top"') && page.includes('id="top"'));
      assert.ok(page.includes('aria-label="'+(lang==='gu'?'પેજની શરૂઆત પર જાઓ':'Back to top')+'"'));
      assert.ok(page.includes('<script defer src="/motion.js">'));
      assert.equal(page.includes('as="font"'),lang==='gu');
      assert.deepEqual(JSON.parse(page.match(/application\/ld\+json">([^<]+)/)[1])['@graph'][0].knowsLanguage,names);
    }
  });
}
test('WOFF2 signatures and local OFL copies',()=>{
  const css=readFileSync('public/site.css','utf8');
  const files=[...css.matchAll(/url\("\/(fonts\/[^"]+\.woff2)"\)/g)];
  assert.equal(files.length,5);
  for(const [,file] of files){
    const bytes=readFileSync('public/'+file);
    assert.equal(bytes.toString('ascii',0,4),'wOF2');
    assert.equal(bytes.readUInt32BE(8),bytes.length);
    assert.match(readFileSync('public/'+file.split('-')[0]+'-OFL.txt','utf8'),/SIL Open Font License, Version 1.1/);
  }
});

test('reveal runs once per card, respects reduced motion and needs no startup layout read',()=>{
  const script=readFileSync('public/motion.js','utf8');
  const cards=[0,1,2].map(()=>({
    style:{},classList:new Set(),matches:s=>s==='.service-card',addEventListener(){}
  }));
  const observed=new Set();
  let notify;
  const context={
    document:{
      documentElement:{classList:new Set()},
      querySelector:()=>({}),querySelectorAll:()=>cards
    },
    window:{},addEventListener(){},matchMedia:()=>({matches:false})
  };
  runInNewContext(script,context);
  context.IntersectionObserver=context.window.IntersectionObserver=class {
    constructor(fn){notify=fn;}
    observe(card){observed.add(card);}
    unobserve(card){observed.delete(card);}
  };
  context.matchMedia=()=>({matches:true});
  runInNewContext(script,context);
  assert.equal(observed.size,0);
  context.matchMedia=()=>({matches:false});
  runInNewContext(script,context);
  assert.equal(observed.size,3);
  notify(cards.map((target,i)=>({target,isIntersecting:i===0})));
  assert.equal(observed.size,2);
  assert.ok(!cards[0].classList.has('arrive'));
  notify([...observed].map(target=>({target,isIntersecting:true})));
  assert.equal(observed.size,0);
  assert.ok(cards[1].classList.has('arrive'));
  assert.equal(cards[2].style.animationDelay,'75ms');
});

test('prioritise only Gujarati headline and body faces and avoid loading them for English',()=>{
  for (const lang of locales) for (const path of paths) {
    const preloads=[...renderDocument(lang,path).matchAll(/<link rel="preload" as="font" href="([^"]+)"/g)];
    assert.deepEqual(preloads.map(m=>m[1]),lang==='gu'?['/fonts/rasa-wght.woff2','/fonts/hind-400.woff2']:[]);
  }
  assert.doesNotMatch(readFileSync('public/site.css','utf8'),/\[lang=gu\]:not\(html\)/);
});

test('font cache lifetime is bounded and applies only to font files',async()=>{
  const {default:config}=await import('../next.config.mjs');
  const policies=(await config.headers()).filter(rule=>rule.headers.some(h=>h.key==='Cache-Control'));
  assert.deepEqual(policies.map(p=>p.source),['/fonts/:file.woff2']);
  assert.match(policies[0].headers.find(h=>h.key==='Cache-Control').value,/max-age=604800/);
});

test('native mobile progress avoids scroll work and pauses off-screen artwork',()=>{
  const listeners={},observers=[];
  const scene={classList:{toggle:(key,value)=>{scene[key]=value;}}};
  const hero={...scene,querySelector:()=>scene};
  const context={
    document:{documentElement:{classList:new Set()},querySelector:s=>s==='.hero'?hero:{},querySelectorAll:()=>[]},
    window:{CSS:{supports:()=>true}},addEventListener:(key,fn)=>{listeners[key]=fn;},
    matchMedia:()=>({matches:false}),requestAnimationFrame:()=>assert.fail('mobile scroll scheduled a frame')
  };
  context.IntersectionObserver=context.window.IntersectionObserver=class {
    constructor(fn){observers.push(fn);}
    observe(){}
  };
  runInNewContext(readFileSync('public/motion.js','utf8'),context);
  listeners.scroll();
  for(const visible of [true,false,true]){
    observers[0]([{target:scene,isIntersecting:visible}]);
    assert.equal(scene['in-view'],visible);
  }
});

test('native progress observes the 480px boundary without desktop scroll handlers',()=>{
  const events=new Map(), top={}, reduced={matches:false};
  let boundary,change,available=false,frames=0;
  const ctx={
    document:{
      body:{},documentElement:{classList:new Set()},
      getElementById:id=>id==='top'?top:null,querySelectorAll:()=>[],
      querySelector:s=>s==='.reading-progress'?{style:{removeProperty(){}}}:
        s==='.back-top'?{classList:{toggle:(key,state)=>{available=state;}}}:null
    },
    window:{CSS:{supports:()=>true}},
    addEventListener:(key,fn)=>events.set(key,fn),removeEventListener:key=>events.delete(key),
    requestAnimationFrame:()=>{frames++;},
    matchMedia:s=>s.includes('reduced-motion')?reduced:{matches:true}
  };
  reduced.addEventListener=(key,fn)=>{change=fn;};
  ctx.IntersectionObserver=ctx.window.IntersectionObserver=class {
    constructor(fn,opts){
      if(opts){assert.equal(opts.rootMargin,'480px 0px 0px');boundary=fn;}
    }
    observe(target){assert.equal(target,top);}
  };
  runInNewContext(readFileSync('public/motion.js','utf8'),ctx);
  assert.equal(events.has('scroll'),false);
  assert.equal(frames,0);
  boundary([{isIntersecting:false}]);assert.equal(available,true);
  boundary([{isIntersecting:true}]);assert.equal(available,false);
  reduced.matches=true;change();
  events.get('scroll')();events.get('scroll')();
  assert.equal(frames,1);
  reduced.matches=false;change();
  assert.equal(events.has('scroll'),false);
});
