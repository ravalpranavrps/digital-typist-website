import { createElement as h } from 'react';
import { notFound } from 'next/navigation';
import { business } from '../../../content.mjs';
import { paths,locales,href,pageInfo,renderSite } from '../../../site.mjs';
import { indexable } from '../../../publication.mjs';
export const dynamicParams=false;
export function generateStaticParams() { return paths.map(path=>({slug:path ? path.split('/') : []})); }
async function resolve(params) {
  const {lang,slug=[]}=await params;
  const path=slug.join('/');
  if(!locales.includes(lang)||!paths.includes(path)) notFound();
  return {lang,path};
}
export async function generateMetadata({params}) {
  const {lang,path}=await resolve(params),info=pageInfo(lang,path),url=`${business.origin}${href(lang,path)}`;
  return {title:info.title,description:info.description,alternates:{canonical:url,languages:{en:href('en',path),gu:href('gu',path),'x-default':href('en',path)}},openGraph:{type:'website',siteName:business.name,title:info.title,description:info.description,url,locale:lang==='gu'?'gu_IN':'en_IN'},robots:{index:indexable,follow:indexable}};
}
export default async function Page({params}) {
  const {lang,path}=await resolve(params);
  // Only escaped, source-controlled editorial content belongs in this renderer.
  // Never pass customer data, uploads or query strings into renderSite.
  return h('div',{dangerouslySetInnerHTML:{__html:renderSite(lang,path,{preview:!indexable})}});
}
