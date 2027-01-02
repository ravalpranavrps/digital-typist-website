import {business,documentLanguages} from './content.mjs';
import {escapeHTML as e, href, pageInfo, renderSite} from './site.mjs';

// Search phrases are used in titles and visible copy, not a meta-keywords list.
const titles = {
  '': ['Thesis typing, formatting and academic editing','થીસિસ ટાઇપિંગ, ફોર્મેટિંગ અને શૈક્ષણિક સંપાદન'],
  services: ['Academic typing and document services','શૈક્ષણિક ટાઇપિંગ અને દસ્તાવેજ સેવાઓ'],
  samples: ['Document formatting examples','દસ્તાવેજના ફોર્મેટિંગના નમૂના'],
  process: ['Document preparation process','દસ્તાવેજ તૈયાર કરવાની પ્રક્રિયા'],
  contact: ['Contact us about your document','દસ્તાવેજ સેવાઓ માટે સંપર્ક'],
  faq: ['Document services FAQ','દસ્તાવેજ સેવાઓ વિશેના સામાન્ય પ્રશ્નો'],
  integrity: ['Academic integrity and authorship','શૈક્ષણિક પ્રામાણિકતા અને લેખકત્વ'],
  'thesis-formatting': ['Thesis typing and university formatting','થીસિસ ટાઇપિંગ અને યુનિવર્સિટી મુજબ ફોર્મેટિંગ'],
  'proposal-support': ['Research synopsis and proposal formatting','રિસર્ચ સિનોપ્સિસ અને પ્રપોઝલ ફોર્મેટિંગ'],
  'research-paper': ['Research paper editing and journal formatting','સંશોધનપત્રનું સંપાદન અને જર્નલ ફોર્મેટિંગ'],
  proofreading: ['Academic proofreading and reference formatting','શૈક્ષણિક પ્રૂફરીડિંગ અને સંદર્ભોની ગોઠવણી'],
  'book-layout': ['Book typing and page layout','પુસ્તક ટાઇપિંગ અને પૃષ્ઠરચના'],
  transcription: ['Interview and lecture transcription','ઇન્ટરવ્યૂ અને વ્યાખ્યાનનું ટ્રાન્સક્રિપ્શન'],
  'manuscript-digitisation': ['Handwritten manuscript digitisation','હસ્તલિખિત પાનાંનું ડિજિટાઇઝેશન'],
  'data-entry': ['Academic and institutional data entry','શૈક્ષણિક અને સંસ્થાકીય ડેટા એન્ટ્રી']
};

export function metadata(lang,path){
  const {origin,name,email,phone}=business;
  const info=pageInfo(lang,path);
  const gu=lang==='gu';
  const heading=titles[info.service?.slug ?? path]?.[gu?1:0] ?? info.title.replace(/\.$/,'');
  const title=path==='about'?heading:heading+' | '+name;
  const url=origin+href(lang,path);
  const org={'@type':'Organization','@id':origin+'/#organization',name,knowsLanguage:documentLanguages.map(([,label])=>label),url:origin+'/',email,telephone:phone,logo:origin+'/digital-typist.svg'};
  const graph=[org];
  if(info.service) graph.push({
    '@type':'Service','@id':url+'#service',url,name:info.title,serviceType:info.title,
    description:info.description,provider:{'@id':org['@id']}
  });
  const structured={'@context':'https://schema.org','@graph':graph};
  const image=origin+'/share-'+lang+'.png';
  const alt=gu?'Digital Typist — થીસિસ ટાઇપિંગ, ફોર્મેટિંગ અને સંપાદન':'Digital Typist — thesis typing, formatting and editing';
  const og={type:'website',site_name:name,title,description:info.description,url,
    locale:gu?'gu_IN':'en_IN','locale:alternate':gu?'en_IN':'gu_IN',
    image,'image:type':'image/png','image:width':1200,'image:height':630,'image:alt':alt};
  const twitter={card:'summary_large_image',title,description:info.description,image,'image:alt':alt};
  return {title,url,description:info.description,structured,og,twitter};
}

export function renderDocument(lang,path,{indexable=false}={}){
  const {title,url,description,structured,og,twitter}=metadata(lang,path);
  const tags=(obj,attr,prefix)=>Object.entries(obj).map(([k,v])=>
    `<meta ${attr}="${prefix}:${k}" content="${e(v)}">`).join('\n');
  // Keep JSON out of HTML parser markup even if an editorial string contains </script>.
  const json=JSON.stringify(structured).replaceAll('<','\\u003c');
  return `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#19313e">
<meta name="robots" content="${indexable?'index,follow':'noindex,nofollow'}">
<title>${e(title)}</title><meta name="description" content="${e(description)}">
<link rel="canonical" href="${e(url)}">
${['en','gu','x-default'].map(code=>`<link rel="alternate" hreflang="${code}" href="${business.origin}${href(code==='gu'?'gu':'en',path)}">`).join('\n')}
${lang==='gu'?'<link rel="preload" as="font" href="/fonts/rasa-wght.woff2" type="font/woff2" crossorigin><link rel="preload" as="font" href="/fonts/hind-400.woff2" type="font/woff2" crossorigin>':''}
<script defer src="/motion.js"></script>
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/site.css">
${tags(og,'property','og')}
${tags(twitter,'name','twitter')}
<script type="application/ld+json">${json}</script>
${path==='contact'?'<script defer src="/site.js"></script>':''}
</head><body>${renderSite(lang,path,{preview:!indexable})}</body></html>`;
}
