import { createElement as h } from 'react';
import { notFound } from 'next/navigation';
import { business } from '../../content.mjs';
import { locales } from '../../site.mjs';
import { indexable } from '../../publication.mjs';
export const dynamicParams = false;
export function generateStaticParams() { return locales.map(lang => ({lang})); }
export const metadata = {metadataBase:new URL(business.origin),applicationName:business.name,title:{default:business.name,template:'%s | Digital Typist'},icons:{icon:'/favicon.svg'},robots:{index:indexable,follow:indexable}};
export const viewport = {width:'device-width',initialScale:1,themeColor:'#19313e'};
export default async function RootLayout({children,params}) {
  const {lang} = await params;
  if (!locales.includes(lang)) notFound();
  return h('html',{lang},h('head',null,h('link',{rel:'stylesheet',href:'/site.css'})),h('body',null,children,h('script',{src:'/site.js',defer:true})));
}
