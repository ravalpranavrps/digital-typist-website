import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const script=readFileSync(new URL('../public/site.js',import.meta.url),'utf8');
function setup({locale='en',query='',valid=true}={}){
  const fields={};for(const key of ['name','service','language','length','deadline','message'])fields[key]={value:'',addEventListener(){},setCustomValidity(v){this.error=v;}};
  fields.service.options=[{value:''},{value:'thesis-formatting'},{value:'proofreading'}];
  Object.defineProperty(fields.service,'selectedOptions',{get:()=>[{textContent:fields.service.value==='proofreading'?'Proofreading':'Thesis formatting'}]});
  fields.language.value='gu';Object.defineProperty(fields.language,'selectedOptions',{get:()=>[{textContent:fields.language.value==='en'?'English':'Gujarati'}]});
  const fieldset={disabled:true},handlers={},review={hidden:true,focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;}};
  const nodes={'enquiry-review':review,'enquiry-message':{textContent:''},'enquiry-whatsapp':{href:''}};
  nodes['enquiry-form']={dataset:{locale,phone:'918849165907',dateError:'Date must not be in the past'},elements:{namedItem:n=>fields[n]},querySelector:()=>fieldset,addEventListener:(name,fn)=>handlers[name]=fn,reportValidity:()=>valid&&!fields.deadline.error&&Boolean(fields.service.value)};
  vm.runInNewContext(script,{document:{getElementById:id=>nodes[id]},window:{location:{search:query},matchMedia:()=>({matches:true})},URLSearchParams,Date,encodeURIComponent});
  return {fields,fieldset,nodes,submit(){let prevented=false;handlers.submit({preventDefault(){prevented=true;}});assert.ok(prevented);}};
}
test('no contact form is a safe no-op',()=>{vm.runInNewContext(script,{document:{getElementById:()=>null}});});
test('form enables only after installing its local handler',()=>{assert.equal(setup().fieldset.disabled,false);});
test('only known service prefill is accepted',()=>{assert.equal(setup({query:'?service=proofreading'}).fields.service.value,'proofreading');assert.equal(setup({query:'?service=%3Cscript%3E'}).fields.service.value,'');});
test('valid enquiry is textContent plus encoded WhatsApp text',()=>{const t=setup({query:'?service=thesis-formatting'});t.fields.name.value='<img src=x>&';t.fields.message.value='Tables & references?';t.fields.length.value='160';t.fields.deadline.value='2099-01-01';t.submit();assert.equal(t.nodes['enquiry-review'].hidden,false);assert.ok(t.nodes['enquiry-review'].focused);const url=new URL(t.nodes['enquiry-whatsapp'].href);assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/918849165907');assert.equal(url.searchParams.get('text'),t.nodes['enquiry-message'].textContent);assert.ok(url.searchParams.get('text').includes('<img src=x>&'));assert.ok(!t.nodes['enquiry-message'].innerHTML);});
test('invalid input cannot create a review or send link',()=>{const t=setup({valid:false,query:'?service=proofreading'});t.submit();assert.ok(t.nodes['enquiry-review'].hidden);assert.equal(t.nodes['enquiry-whatsapp'].href,'');});
test('past deadlines fail validation',()=>{const t=setup({query:'?service=proofreading'});t.fields.deadline.value='2000-01-01';t.submit();assert.ok(t.fields.deadline.error);assert.ok(t.nodes['enquiry-review'].hidden);});
test('Gujarati enquiries retain Gujarati labels',()=>{const t=setup({locale:'gu',query:'?service=proofreading'});t.fields.name.value='Researcher';t.submit();assert.match(t.nodes['enquiry-message'].textContent,/[\u0A80-\u0AFF]/);});
