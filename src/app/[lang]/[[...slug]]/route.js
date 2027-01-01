import {locales,paths} from '../../../site.mjs';
import {renderDocument} from '../../../document.mjs';
import {indexable} from '../../../publication.mjs';
import {missingPage} from '../../../missing.mjs';

// The site uses native HTML controls. Serve the same static HTML as the preview
// without sending React hydration code or a duplicate component payload.
export const dynamic='force-static';
export const dynamicParams=false;
export function generateStaticParams(){
  return locales.flatMap(lang=>paths.map(path=>({lang,slug:path?path.split('/'):[]})));
}

export async function GET(_request,{params}){
  const {lang,slug=[]}=await params;
  const path=slug.join('/');
  const known=locales.includes(lang)&&paths.includes(path);
  const body=known?renderDocument(lang,path,{indexable}):missingPage(lang);
  return new Response(body,{status:known?200:404,headers:{'Content-Type':'text/html; charset=utf-8'}});
}
