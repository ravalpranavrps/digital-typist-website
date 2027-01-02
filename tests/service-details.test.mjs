import test from 'node:test';
import assert from 'node:assert/strict';
import {copy, services} from '../src/content.mjs';
import {details} from '../src/service-details.mjs';
import {renderSite, escapeHTML, locales} from '../src/site.mjs';

test('service details match exactly the published catalogue',()=>{
  assert.deepEqual(Object.keys(details).sort(),services.map(s=>s.slug).sort());
});
for(const service of services){
  test(service.slug+' has distinct bilingual guidance and the correct enquiry link',()=>{
    const entry=details[service.slug];
    for(const lang of locales){
      const html=renderSite(lang,'services/'+service.slug);
      for(const text of service[lang]) assert.ok(html.replace(/<[^>]+>/g,"").includes(escapeHTML(text)));
      for(const key of ['provide','delivery','cost','limits']){
        const text=entry[key][lang];
        assert.ok(text.trim() && copy[lang][key]);
        assert.equal(/[\u0a80-\u0aff]/.test(text),lang==='gu');
        assert.equal(Object.values(details).filter(d=>d[key][lang]===text).length,1);
        assert.ok(html.includes('<h2>'+escapeHTML(copy[lang][key])+'</h2><p>'+escapeHTML(text)+'</p>'));
      }
      assert.ok(html.includes('href="/'+lang+'/contact?service='+service.slug+'"'));
    }
  });
}
