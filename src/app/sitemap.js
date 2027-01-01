import {business} from '../content.mjs';
import {paths,locales,href} from '../site.mjs';
import {indexable} from '../publication.mjs';
export const dynamic='force-static';
export default function sitemap(){return indexable?locales.flatMap(lang=>paths.map(path=>({url:`${business.origin}${href(lang,path)}`,alternates:{languages:{"x-default":`${business.origin}${href("en",path)}`,en:`${business.origin}${href('en',path)}`,gu:`${business.origin}${href('gu',path)}`}}}))):[];}
