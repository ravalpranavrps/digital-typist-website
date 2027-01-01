import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const script=readFileSync(new URL('../public/site.js',import.meta.url),'utf8');
function setup({locale='en',query='',valid=true}={}){
  const fields={};for(const key of ['name','service','language','length','deadline','message'])fields[key]={value:'',addEventListener(){},setCustomValidity(v){this.error=v;}};
  const switchLink={pathname:locale==='gu'?'/en/contact':'/gu/contact'};
  fields.service.addEventListener=(event,fn)=>{fields.service[event]=fn;};
  fields.consent={checked:true};
  fields.service.options=[{value:''},{value:'thesis-formatting'},{value:'proofreading'}];
  Object.defineProperty(fields.service,'selectedOptions',{get:()=>[{textContent:fields.service.value==='proofreading'?'Proofreading':'Thesis formatting'}]});
  fields.language.value='gu';Object.defineProperty(fields.language,'selectedOptions',{get:()=>[{textContent:fields.language.value==='en'?'English':'Gujarati'}]});
  const fieldset={disabled:true},handlers={},review={hidden:true,focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;}};
  const nodes={'enquiry-review':review,'enquiry-message':{textContent:''},'enquiry-whatsapp':{href:'',removeAttribute(key){this[key]='';}}};
  nodes['enquiry-form']={dataset:{locale,phone:'918849165907',dateError:'Date must not be in the past'},elements:{namedItem:n=>fields[n]},querySelector:()=>fieldset,addEventListener:(name,fn)=>handlers[name]=fn,reportValidity:()=>valid&&fields.consent.checked&&!fields.deadline.error&&Boolean(fields.service.value)};
  vm.runInNewContext(script,{document:{querySelector:()=>switchLink,getElementById:id=>nodes[id]},window:{addEventListener(){},location:{search:query},matchMedia:()=>({matches:true})},URLSearchParams,Date,encodeURIComponent});
  return {switchLink,fields,fieldset,nodes,handlers,submit(){let prevented=false;handlers.submit({preventDefault(){prevented=true;}});assert.ok(prevented);}};
}
test('no contact form is a safe no-op',()=>{vm.runInNewContext(script,{document:{getElementById:()=>null}});});
test('form enables only after installing its local handler',()=>{assert.equal(setup().fieldset.disabled,false);});
test('only known service prefill is accepted',()=>{assert.equal(setup({query:'?service=proofreading'}).fields.service.value,'proofreading');assert.equal(setup({query:'?service=%3Cscript%3E'}).fields.service.value,'');});
test('valid enquiry is textContent plus encoded WhatsApp text',()=>{const t=setup({query:'?service=thesis-formatting'});t.fields.name.value='<img src=x>&';t.fields.message.value='Tables & references?';t.fields.length.value='160';t.fields.deadline.value='2099-01-01';t.submit();assert.equal(t.nodes['enquiry-review'].hidden,false);assert.ok(t.nodes['enquiry-review'].focused);const url=new URL(t.nodes['enquiry-whatsapp'].href);assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/918849165907');assert.equal(url.searchParams.get('text'),t.nodes['enquiry-message'].textContent);assert.ok(url.searchParams.get('text').includes('<img src=x>&'));assert.ok(!t.nodes['enquiry-message'].innerHTML);});
test('invalid input cannot create a review or send link',()=>{const t=setup({valid:false,query:'?service=proofreading'});t.submit();assert.ok(t.nodes['enquiry-review'].hidden);assert.equal(t.nodes['enquiry-whatsapp'].href,'');});
test('past deadlines fail validation',()=>{const t=setup({query:'?service=proofreading'});t.fields.deadline.value='2000-01-01';t.submit();assert.ok(t.fields.deadline.error);assert.ok(t.nodes['enquiry-review'].hidden);});
test('Gujarati enquiries retain Gujarati labels',()=>{const t=setup({locale:'gu',query:'?service=proofreading'});t.fields.name.value='Researcher';t.submit();assert.match(t.nodes['enquiry-message'].textContent,/[\u0A80-\u0AFF]/);});
for(const event of ['input','change','reset']){
  test(event+' clears the prepared message and WhatsApp link',()=>{
    const t=setup({query:'?service=proofreading'});
    t.fields.message.value='original';
    t.submit();
    assert.ok(t.nodes['enquiry-whatsapp'].href);
    t.handlers[event]();
    assert.equal(t.nodes['enquiry-review'].hidden,true);
    assert.equal(t.nodes['enquiry-message'].textContent,'');
    assert.equal(t.nodes['enquiry-whatsapp'].href,'');
    t.fields.message.value='updated';
    t.submit();
    const text=new URL(t.nodes['enquiry-whatsapp'].href).searchParams.get('text');
    assert.match(text,/updated/);
    assert.doesNotMatch(text,/original/);
  });
}
for(const locale of ['en','gu']){
  test(locale+' requires fresh consent and valid details after a review',()=>{
    const t=setup({locale,query:'?service=proofreading'});
    const review=t.nodes['enquiry-review'];
    const link=t.nodes['enquiry-whatsapp'];
    t.submit();
    assert.equal(review.hidden,false);
    t.fields.consent.checked=false;
    t.handlers.change({target:t.fields.consent});
    assert.equal(review.hidden,true);
    assert.equal(link.href,'');
    assert.equal(t.nodes['enquiry-message'].textContent,'');
    t.submit();
    assert.equal(link.href,'');
    t.fields.consent.checked=true;
    t.handlers.change({target:t.fields.consent});
    assert.equal(link.href,'');
    t.fields.service.value='';
    t.submit();
    assert.equal(link.href,'');
    t.fields.service.value='thesis-formatting';
    t.submit();
    assert.match(new URL(link.href).searchParams.get('text'),/Thesis formatting/);
  });
}
for(const locale of ['en','gu']){
  test(locale+' language switch carries only the current known service',()=>{
    const target=locale==='gu'?'/en/contact':'/gu/contact';
    const t=setup({locale,query:'?service=proofreading&name=private'});
    assert.equal(t.switchLink.href,target+'?service=proofreading');
    t.fields.service.value='thesis-formatting';
    t.fields.service.change();
    assert.equal(t.switchLink.href,target+'?service=thesis-formatting');
    t.fields.service.value='';
    t.fields.service.input();
    assert.equal(t.switchLink.href,target);
    assert.equal(setup({locale,query:'?service=unknown'}).switchLink.href,target);
  });
}
