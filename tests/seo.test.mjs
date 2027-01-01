import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {locales,paths,href,pageInfo} from '../src/site.mjs';
import {canIndex} from '../src/publication.mjs';
import {business} from '../src/content.mjs';
import {renderDocument,metadata} from '../src/document.mjs';

test('indexing requires explicit approval and a production build',()=>{
  const approved={SITE_PUBLICATION:'approved',NODE_ENV:'production'};
  for(const env of [{},{NODE_ENV:'production'},{...approved,NODE_ENV:'development'},
    {...approved,VERCEL_ENV:'preview'},{...approved,VERCEL_ENV:'development'},
    {...approved,VERCEL:'1'},{...approved,VERCEL_ENV:'staging'}]) assert.equal(canIndex(env),false);
  assert.equal(canIndex(approved),true);
  assert.equal(canIndex({...approved,VERCEL_ENV:'production'}),true);
});
test('36 distinct page titles and descriptions',()=>{
  const all=locales.flatMap(l=>paths.map(p=>metadata(l,p)));
  for(const key of ['title','description']) assert.equal(new Set(all.map(m=>m[key])).size,36);
});
for(const l of locales){
  test(l+' preview safety, canonical URLs and reciprocal alternates',()=>{
    for(const path of paths){
      const html=renderDocument(l,path);
      assert.match(html,/name="robots" content="noindex,nofollow"/);
      assert.match(renderDocument(l,path,{indexable:true}),/name="robots" content="index,follow"/);
      assert.ok(html.includes(`rel="canonical" href="${business.origin}${href(l,path)}"`));
      for(const code of ['gu','en','x-default']){
        assert.ok(html.includes(`hreflang="${code}" href="${business.origin}${href(code==='gu'?'gu':'en',path)}"`));
      }
    }
  });
  test(l+' social cards point to a localised 1200 × 630 PNG',()=>{
    const png=readFileSync(new URL('../public/share-'+l+'.png',import.meta.url));
    assert.equal(png.readUInt32BE(16),1200);
    assert.equal(png.readUInt32BE(20),630);
    for(const path of paths){
      const {og,twitter,url}=metadata(l,path);
      assert.equal(og.url,url);
      assert.equal(og.image,business.origin+'/share-'+l+'.png');
      assert.equal(twitter.image,og.image);
      assert.equal(twitter.card,'summary_large_image');
      assert.ok(og['image:alt']);
    }
  });
  test(l+' JSON-LD matches the business and visible services',()=>{
    for(const path of paths){
      const html=renderDocument(l,path);
      const data=JSON.parse(html.match(/application\/ld\+json">([^<]+)</)[1]);
      const [org,service]=data['@graph'];
      assert.equal(org.telephone,business.phone);
      assert.equal(org.email,business.email);
      assert.doesNotMatch(JSON.stringify(data),/"(offers|price|address|review|aggregateRating)":/);
      if(path.startsWith('services/')){
        assert.equal(service.name,pageInfo(l,path).title);
        assert.equal(service.provider['@id'],org['@id']);
      }else assert.equal(service,undefined);
    }
  });
  test(l+' heading hierarchy, error references and contact-only scripts',()=>{
    for(const path of paths){
      const html=renderDocument(l,path);
      const levels=[...html.matchAll(/<h([1-6])\b/g)].map(m=>Number(m[1]));
      assert.equal(levels[0],1);
      levels.slice(1).forEach((n,i)=>assert.ok(n<=levels[i]+1));
      assert.equal(html.includes('src="/site.js"'),path==='contact');
      for(const [,id] of html.matchAll(/aria-describedby="([^"]+)"/g)) assert.ok(html.includes('id="'+id+'"'));
    }
  });
}
test('preview-only build never accepts inherited approval',async()=>{
  const {execFileSync}=await import('node:child_process');
  const script="import {indexable} from './src/publication.mjs';import sitemap from './src/app/sitemap.js';import robots from './src/app/robots.js';console.log(JSON.stringify([indexable,sitemap().length,robots().rules.disallow]))";
  const env={...process.env,NODE_ENV:'production',VERCEL:'1',VERCEL_ENV:'preview',SITE_PUBLICATION:'approved'};
  const result=execFileSync(process.execPath,['--input-type=module','-e',script],{env});
  assert.deepEqual(JSON.parse(result),[false,0,'/']);
});
