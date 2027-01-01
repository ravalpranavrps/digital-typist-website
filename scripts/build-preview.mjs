import {mkdir,writeFile,copyFile,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {business} from '../src/content.mjs';
import {paths,locales,href,pageInfo,renderSite,escapeHTML as e} from '../src/site.mjs';
const root=fileURLToPath(new URL('..',import.meta.url)),out=join(root,'preview-site');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const asset of ['site.css','site.js','favicon.svg','digital-typist.svg'])await copyFile(join(root,'public',asset),join(out,asset));
for(const lang of locales)for(const path of paths){
  const info=pageInfo(lang,path),directory=join(out,lang,...path.split('/').filter(Boolean));
  await mkdir(directory,{recursive:true});
  const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="${e(info.description)}"><title>${e(info.title)} | Digital Typist</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/site.css"><link rel="canonical" href="${business.origin}${href(lang,path)}"><link rel="alternate" hreflang="en" href="${business.origin}${href('en',path)}"><link rel="alternate" hreflang="gu" href="${business.origin}${href('gu',path)}"><script defer src="/site.js"></script></head><body>${renderSite(lang,path)}</body></html>`;
  await writeFile(join(directory,'index.html'),html,'utf8');
}
await writeFile(join(out,'index.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0; url=/en"><title>Digital Typist preview</title></head><body><a href="/en">English</a> <a href="/gu">Gujarati</a></body></html>');
await writeFile(join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
console.log(`Generated ${locales.length*paths.length} content pages in preview-site/.`);
