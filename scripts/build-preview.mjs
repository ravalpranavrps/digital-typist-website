import {cp,mkdir,writeFile,copyFile,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {renderDocument} from '../src/document.mjs';
import {paths,locales} from '../src/site.mjs';
const root=fileURLToPath(new URL('..',import.meta.url)),out=join(root,'preview-site');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
await cp(join(root,'public/fonts'),join(out,'fonts'),{recursive:true});
for(const asset of ['motion.js','site.css','site.js','favicon.svg','digital-typist.svg','share-en.png','share-gu.png'])await copyFile(join(root,'public',asset),join(out,asset));
for(const lang of locales)for(const path of paths){
  const directory=join(out,lang,...path.split('/').filter(Boolean));
  await mkdir(directory,{recursive:true});
  const html=renderDocument(lang,path);
  await writeFile(join(directory,'index.html'),html,'utf8');
}
await writeFile(join(out,'index.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0; url=/en"><title>Digital Typist preview</title></head><body><a href="/en">English</a> <a href="/gu">Gujarati</a></body></html>');
await writeFile(join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
console.log(`Generated ${locales.length*paths.length} content pages in preview-site/.`);
