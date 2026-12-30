import {business} from '../content.mjs';
import {indexable} from '../publication.mjs';
export const dynamic='force-static';
export default function robots(){return indexable?{rules:{userAgent:'*',allow:'/'},sitemap:`${business.origin}/sitemap.xml`}:{rules:{userAgent:'*',disallow:'/'}};}
