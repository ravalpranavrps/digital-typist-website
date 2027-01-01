import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderSite,locales,paths} from '../src/site.mjs';

const asset=name=>readFileSync(new URL('../public/'+name,import.meta.url),'utf8');
test('PDF logo retains 21 vector paths and has no font or remote resources',()=>{
  const svg=asset('digital-typist.svg');
  assert.match(svg,/viewBox="195 398 704 320"/);
  assert.equal(svg.match(/<path /g).length,21);
  assert.doesNotMatch(svg,/<(?:script|text|image|foreignObject)|href=|url\(/i);
});
test('the square favicon uses the original cursor path',()=>{
  const icon=asset('favicon.svg');
  assert.match(icon,/viewBox="0 0 128 128"/);
  assert.ok(asset('digital-typist.svg').includes(icon.match(/<path [^>]+>/)[0]));
});
for(const lang of locales){
  test(lang+' uses named logo links with reserved dimensions and a full About logo',()=>{
    const logo='<img src="/digital-typist.svg" alt="Digital Typist" width="704" height="320">';
    for(const path of paths){
      const html=renderSite(lang,path);
      for(const name of ['brand','footer-brand']){
        assert.ok(html.includes(`<a class="${name}" href="/${lang}">${logo}</a>`));
      }
      assert.equal(html.split(logo).length-1,path==='about'?3:2);
      assert.doesNotMatch(html,/>dt[.<]/);
    }
  });
}
