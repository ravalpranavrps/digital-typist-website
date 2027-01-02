import {missingPage} from '../src/missing.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {business,services,copy} from '../src/content.mjs';
import {paths,locales,href,pageInfo,renderSite,escapeHTML} from '../src/site.mjs';
import config from '../next.config.mjs';
const internal=new Set(locales.flatMap(lang=>paths.map(path=>href(lang,path))));
test('36 addressable pages across two languages',()=>{assert.equal(paths.length,18);assert.equal(locales.length,2);assert.equal(internal.size,36);});
test('eight complete bilingual service definitions',()=>{assert.equal(services.length,8);assert.equal(new Set(services.map(s=>s.slug)).size,8);for(const s of services)for(const lang of locales){assert.equal(s[lang].length,5);s[lang].forEach(v=>assert.ok(v.length>3));}});
for(const lang of locales)for(const path of paths)test(`${href(lang,path)}: landmarks, links, IDs and metadata`,()=>{
  const html=renderSite(lang,path),info=pageInfo(lang,path);
  for(const tag of ['main','h1','header','footer'])assert.equal((html.match(new RegExp(`<${tag}\\b`,'g'))||[]).length,1);
  assert.ok(info.title.length>5&&info.description.length>20);assert.ok(html.includes('preview-strip'));
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,'Duplicate ID');
  for(const [,url] of html.matchAll(/\bhref="([^"]+)"/g)){
    if(url.startsWith('/'))assert.ok(internal.has(url.split('?')[0]),`Unknown route ${url}`);
    else if(url.startsWith('#'))assert.ok(ids.includes(url.slice(1)),`Missing fragment ${url}`);
    else assert.ok(url.startsWith('https://wa.me/')||url.startsWith('tel:')||url.startsWith('mailto:'),`Unexpected external URL ${url}`);
  }
  for(const [,id] of html.matchAll(/\bfor="([^"]+)"/g))assert.ok(ids.includes(id),`Missing labelled field ${id}`);
  assert.ok(html.includes(href(lang==='en'?'gu':'en',path)),'Language switch loses page');
  assert.ok(!html.includes('undefined')&&!html.includes('lorem ipsum'));
});
test('unknown paths and locales fail closed',()=>{assert.throws(()=>renderSite('xx',''),RangeError);assert.throws(()=>pageInfo('en','not-a-page'),RangeError);});
test('HTML escaping blocks injected markup',()=>{assert.equal(escapeHTML('<img src=x onerror="x">&\''),'&lt;img src=x onerror=&quot;x&quot;&gt;&amp;&#39;');});
test('preview banner requires an explicit render option to remove',()=>{assert.ok(!renderSite('en','',{preview:false}).includes('preview-strip'));});
test('published business contacts preserved',()=>{assert.equal(business.phone,'+918849165907');assert.equal(business.secondaryPhone,'+919924345007');assert.equal(business.email,'digitaltypistim@gmail.com');});
test('legacy URLs redirect to English equivalents',async()=>{const redirects=await config.redirects();for(const source of ['/','/services','/process','/about'])assert.ok(redirects.some(r=>r.source===source&&r.destination===(source==='/'?'/en':`/en${source}`)&&r.permanent));});
test('contact is prepare-and-review, not a fake send',()=>{for(const lang of locales){const html=renderSite(lang,'contact');for(const value of ['<fieldset disabled>','<noscript>','id="enquiry-review"','maxlength="1000"','id="consent" required'])assert.ok(html.includes(value));assert.ok(!html.includes('type="file"'));}});
test('policies are drafts and samples illustrative even when banner is removed',()=>{for(const lang of locales){for(const page of ['privacy','terms'])assert.ok(renderSite(lang,page,{preview:false}).includes(copy[lang].policyDraft));assert.ok(renderSite(lang,'samples').includes(copy[lang].sampleCaption));}});
test('browser code has no hidden transmission or external font loading',()=>{const js=readFileSync(new URL('../public/site.js',import.meta.url),'utf8');assert.ok(!/\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|document\.cookie|innerHTML\s*=/.test(js));const css=readFileSync(new URL('../public/site.css',import.meta.url),'utf8');assert.ok(!/@import|https?:\/\//.test(css));assert.ok(css.includes('prefers-reduced-motion'));assert.ok(css.includes(':focus-visible'));assert.ok(existsSync(new URL('../public/favicon.svg',import.meta.url)));});
test('buttons use a font-independent decorative arrow in both locales',()=>{
  for(const lang of locales){
    const home=renderSite(lang,'');
    assert.match(home,/<a class="button"[^>]*>[^<]+<svg aria-hidden="true"[^>]*stroke="currentColor"/);
    assert.ok(!home.includes('&#8599;'));
  }
});
test('localized 404 pages offer the matching home link and remain noindex',()=>{
  for(const lang of locales){
    const html=missingPage(lang);
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(html.includes(lang==='gu'?'પેજ મળ્યું નથી':'Page not found'));
    assert.ok(html.includes(`class="button" href="/${lang}"`));
    assert.ok(html.includes('noindex,nofollow'));
  }
});

for (const lang of locales) {
  const c = copy[lang];
  const gu = lang === 'gu';
  const terms = renderSite(lang, 'terms');
  const privacy = renderSite(lang, 'privacy');
  const integrity = renderSite(lang, 'integrity');
  test(lang + ' terms and FAQ agree on payment, corrections and cancellation', () => {
    const faq = renderSite(lang, 'faq');
    for (const rule of gu
      ? ['નિશ્ચિત ટકાવારી ફરજિયાત નથી', 'અંતિમ ડિલિવરીની તારીખથી ૧૫ દિવસમાં', 'નિઃશુલ્ક', '૧૫ દિવસ પછી', 'એડવાન્સની સંપૂર્ણ રકમ', 'થયેલા કામનો ખર્ચ બાદ']
      : ['No fixed advance percentage', 'within 15 days of the final delivery date', 'free of charge', 'After 15 days', 'refund the full advance', 'deduct the cost of work already done']) {
      assert.ok(terms.includes(rule) && faq.includes(rule), rule);
    }
    assert.ok(terms.includes(gu ? 'અધિકારો યથાવત્' : 'rights under applicable law'));
    assert.ok(terms.includes('Google Drive'));
  });
  test(lang + ' privacy separates future analytics and protects documents', () => {
    assert.ok(privacy.includes('mailto:' + business.email));
    assert.ok(privacy.includes(gu ? 'સેવા સક્રિય નથી' : 'does not currently run analytics'));
    assert.ok(privacy.includes(gu ? 'વેચતા નથી' : 'do not sell'));
    assert.ok(privacy.includes(gu ? 'જૂની ફાઇલો' : 'older files'));
    assert.doesNotMatch(JSON.stringify(c.privacy), /retention|how long|\d+ days|અવધિ|સાચવવાની સમય|કેટલો સમય/i);
  });
  test(lang + ' integrity keeps authorship and review with the customer', () => {
    assert.ok(integrity.includes(gu ? 'લેખકત્વ છુપાવતા નથી' : 'do not conceal authorship'));
    assert.ok(integrity.includes(gu ? 'અંતિમ શૈક્ષણિક સમીક્ષા' : 'final academic review'));
    assert.doesNotMatch(JSON.stringify([c.integrity,c.faqItems]), /similarity|plagiarism|detection|સમાનતા|ડિટેક્શન|[0૦]%/i);
  });
  test(lang + ' every footer links to all three local policies', () => {
    for (const path of paths) {
      const footer = renderSite(lang,path).split('<footer')[1];
      for (const policy of ['privacy','terms','integrity'])
        assert.ok(footer.includes('href="' + href(lang,policy) + '"'), path + '/' + policy);
    }
  });
}
