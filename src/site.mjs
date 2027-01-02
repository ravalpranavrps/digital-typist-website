import { details } from './service-details.mjs';
import { business, services, copy, documentLanguages, languageList } from './content.mjs';
export const locales = ['en','gu'];
export const pages = ['', 'services','samples','process','about','contact','faq','privacy','terms','integrity'];
export const paths = [...pages,...services.map(s=>`services/${s.slug}`)];
export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const href = (lang,path='') => `/${lang}${path ? `/${path}` : ''}`;
const e=escapeHTML;
const languageSpans=documentLanguages.map(([code,name])=>`<span lang="${code}">${e(name)}</span>`);
const multilingual=text=>e(text).replace(languageList,languageSpans.join(' · '));
const arrow='<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4M5 4h11v11"/></svg>';
const button=(url,label,secondary=false)=>`<a class="button${secondary?' button-secondary':''}" href="${e(url)}">${e(label)}${arrow}</a>`;
const wa=`https://wa.me/${business.phone.replace('+','')}`;
export function pageInfo(lang,path='') {
  if(!locales.includes(lang)||!paths.includes(path)) throw new RangeError('Unknown page');
  const c=copy[lang],service=services.find(s=>`services/${s.slug}`===path);
  return {title:service?service[lang][0]:(path?c.pageTitles[path]:c.tagline),description:service?service[lang][1]:(path?c.pageDescriptions[path]:c.heroText),service};
}
// Original PDF artwork, pending owner approval. Reserve its 11:5 ratio before load.
const logo='<img src="/digital-typist.svg" alt="Digital Typist" width="704" height="320">';
function header(lang,path,preview) {
  const c=copy[lang],navPaths=['','services','samples','process','about','contact'];
  const links=navPaths.map((p,i)=>`<a href="${href(lang,p)}"${path===p||(p==='services'&&path.startsWith('services/'))?' aria-current="page"':''}>${e(c.nav[i])}</a>`).join('');
  return `<a class="skip-link" href="#main">${e(c.skip)}</a>${preview?`<div class="preview-strip" role="region" aria-label="${e(c.preview)}">${e(c.preview)}</div>`:''}<header class="site-header"><span class="reading-progress" aria-hidden="true"></span><div class="container header-inner"><a class="brand" href="${href(lang)}">${logo}</a><nav class="desktop-nav" aria-label="${e(c.menu)}">${links}</nav><div class="header-actions"><a class="language-switch" href="${href(lang==='en'?'gu':'en',path)}" lang="${lang==='en'?'gu':'en'}" hreflang="${lang==='en'?'gu':'en'}">${e(c.langSwitch)}</a><a class="header-contact" href="${href(lang,'contact')}"${path==='contact'?' aria-current="page"':''}>${e(c.nav[5])}${arrow}</a></div><details class="mobile-nav"><summary>${e(c.menu)}<span aria-hidden="true">&#9776;</span></summary><nav aria-label="${e(c.menu)}">${links}</nav></details></div></header>`;
}
function footer(lang) {
  const c=copy[lang],pp=['privacy','terms','integrity','faq'];
  return `<footer class="site-footer"><a class="back-top" href="#top" aria-label="${lang==='gu'?'પેજની શરૂઆત પર જાઓ':'Back to top'}"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10l6-6 6 6M10 4v13"/></svg></a><div class="container footer-top"><div><a class="footer-brand" href="${href(lang)}">${logo}</a><p>${e(c.footerLine)}</p><p class="footer-note">${e(c.footerNote)}</p></div><div class="footer-contact"><a href="tel:${business.phone}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a><a href="${wa}" target="_blank" rel="noopener noreferrer">${e(c.whatsapp)} ${arrow}</a></div></div><div class="container footer-bottom"><span>&copy; ${new Date().getUTCFullYear()} ${e(c.rights)}</span><nav aria-label="${lang==='gu'?'નીતિઓ અને પ્રશ્નો':'Policies and questions'}">${pp.map((p,i)=>`<a href="${href(lang,p)}">${e(c.footerLinks[i])}</a>`).join('')}</nav></div></footer>`;
}
function cards(lang,list=services) {
  const c=copy[lang];return `<div class="service-grid">${list.map(s=>`<article class="service-card"><span class="card-number" aria-hidden="true">${s.code}</span><h3><a href="${href(lang,`services/${s.slug}`)}">${e(s[lang][0])}</a></h3><p>${e(s[lang][1])}</p><a class="text-link" aria-label="${e(c.viewDetails)} — ${e(s[lang][0])}" href="${href(lang,`services/${s.slug}`)}">${e(c.viewDetails)}${arrow}</a></article>`).join('')}</div>`;
}
function steps(lang) {
  return `<ol class="steps">${copy[lang].steps.map((s,i)=>`<li><span class="step-number" aria-hidden="true">0${i+1}</span><h3>${e(s[0])}</h3><p>${e(s[1])}</p></li>`).join('')}</ol>`;
}
function faq(lang,limit=99) {
  return `<div class="faq-list">${copy[lang].faqItems.slice(0,limit).map(([q,a])=>`<details><summary>${e(q)}<span aria-hidden="true">+</span></summary><p>${e(a)}</p></details>`).join('')}</div>`;
}
function cta(lang) {
  const c=copy[lang];return `<section class="section"><div class="container"><div class="cta-panel"><div><span class="eyebrow">DIGITAL TYPIST</span><h2>${e(c.ctaTitle)}</h2><p>${e(c.ctaText)}</p></div>${button(href(lang,'contact'),c.quote)}</div></div></section>`;
}
function documentArt(lang) {
  const c=copy[lang];return `<div class="document-scene" role="img" aria-label="${e(c.sampleCaption)}"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="back-sheet"></div><div class="document-sheet"><div class="document-top"><img src="/favicon.svg" width="28" height="28" alt=""><span>${e(c.docLabel)}</span></div><div class="document-rule"></div><span class="document-chapter">${e(c.docChapter)}</span><h2 aria-hidden="true">${e(c.docHeading)}</h2><p>${e(c.docSub)}</p><div class="document-lines"><i></i><i></i><i></i><i></i><i></i></div><div class="document-table"><span></span><span></span><span></span><span></span><span></span><span></span></div><div class="document-bottom">${e(c.docFooter)}<span>01</span></div></div><div class="document-badge"><span class="badge-check" aria-hidden="true">&#10003;</span><span>${e(c.docStatus)}</span></div></div>`;
}
function home(lang) {
  const c=copy[lang];
  return `<section class="hero"><div class="container hero-grid"><div class="hero-copy"><p class="eyebrow"><span class="status-dot" aria-hidden="true"></span>${e(c.eyebrow)}</p><h1>${e(c.heroA)} <em>${e(c.heroB)}</em></h1><p class="hero-description">${multilingual(c.heroText)}</p><div class="button-row">${button(href(lang,'contact'),c.quote)}${button(href(lang,'services'),c.explore,true)}</div><p class="hero-note"><span aria-hidden="true">&#10003;</span>${e(c.note)}</p></div>${documentArt(lang)}</div></section><section class="language-band"><div class="container language-inner"><p>${e(c.languageCaption)}</p><div>${languageSpans.join('')}</div></div></section><section class="section"><div class="container"><div class="section-heading"><div><p class="eyebrow">${e(c.servicesKicker)}</p><h2>${e(c.servicesTitle)}</h2></div><p>${e(c.servicesText)}</p></div>${cards(lang,services.slice(0,4))}<div class="section-tail"><a class="text-link" href="${href(lang,'services')}">${e(c.allServices)}${arrow}</a></div></div></section><section class="section quality-section"><div class="container quality-grid"><div><p class="eyebrow">${e(c.qualityKicker)}</p><h2>${e(c.qualityTitle)}</h2><a class="text-link" href="${href(lang,'samples')}">${e(c.sampleLink)}${arrow}</a></div><div class="quality-points">${c.quality.map(([t,d],i)=>`<article><span>0${i+1}</span><div><h3>${e(t)}</h3><p>${e(d)}</p></div></article>`).join('')}</div></div></section><section class="section"><div class="container"><p class="eyebrow">${e(c.processKicker)}</p><h2>${e(c.processTitle)}</h2>${steps(lang)}</div></section><section class="section faq-section"><div class="container faq-grid"><div><p class="eyebrow">DIGITAL TYPIST</p><h2>${e(c.homeFaq)}</h2><a class="text-link" href="${href(lang,'faq')}">${e(c.readFaq)}${arrow}</a></div>${faq(lang,4)}</div></section>${cta(lang)}`;
}
function pageHero(lang,path) {
  const info=pageInfo(lang,path);return `<section class="page-hero"><div class="container"><p class="eyebrow">DIGITAL TYPIST</p><h1>${e(info.title)}</h1><p>${e(info.description)}</p></div></section>`;
}
function samples(lang) {
  const c=copy[lang];return `<section class="section"><div class="container"><div class="sample-grid"><article class="sample-card sample-before"><span class="sample-label">${e(c.sampleBefore)}</span><div class="messy-document">${e(c.sampleMessy)}</div></article><article class="sample-card sample-after"><span class="sample-label">${e(c.sampleAfter)}</span><div class="clean-document"><small>${e(c.sampleClean[0])}</small><h2>${e(c.sampleClean[1])}</h2><h3>${e(c.sampleClean[2])}</h3><p>${e(c.sampleClean[3])}</p><hr><p>${e(c.sampleClean[4])}</p><p>${e(c.sampleClean[5])}</p></div></article></div><p class="sample-caption">${e(c.sampleCaption)}</p><ul class="check-grid">${c.sampleChecks.map(t=>`<li>${multilingual(t)}</li>`).join('')}</ul></div></section>${cta(lang)}`;
}
function contact(lang) {
  const c=copy[lang],f=c.form;
  return `<section class="section"><div class="container contact-grid"><div class="enquiry-card"><form id="enquiry-form" data-locale="${lang}" data-phone="${business.phone.replace('+','')}" data-date-error="${e(f.dateError)}" action="#enquiry-review" method="get"><fieldset disabled><legend class="visually-hidden">${e(c.pageTitles.contact)}</legend><p class="required-note">${lang==='gu'?'સેવા, દસ્તાવેજની ભાષા અને સંમતિ જરૂરી છે.':'Service, document language and consent are required.'}</p><div class="form-grid"><div class="field full"><label for="name">${e(f.name)}</label><input id="name" name="name" autocomplete="name" maxlength="80"></div><div class="field"><label for="service">${e(f.service)}</label><select id="service" name="service" required aria-describedby="service-error"><option value="">${e(f.select)}</option>${services.map(s=>`<option value="${s.slug}">${e(s[lang][0])}</option>`).join('')}</select><span class="field-error" id="service-error" hidden></span></div><div class="field"><label for="language">${e(f.language)}</label><select id="language" name="language" required aria-describedby="language-error">${documentLanguages.map(([code,name])=>`<option lang="${code}" value="${code}"${code===lang?' selected':''}>${e(name)}</option>`).join('')}</select><span class="field-error" id="language-error" hidden></span></div><div class="field"><label for="length">${e(f.length)}</label><input id="length" name="length" type="number" min="1" max="100000" step="1" inputmode="numeric" aria-describedby="length-error"><span class="field-error" id="length-error" hidden></span></div><div class="field"><label for="deadline">${e(f.deadline)}</label><input id="deadline" name="deadline" type="date" aria-describedby="deadline-error"><span class="field-error" id="deadline-error" hidden></span></div><div class="field full"><label for="message">${e(f.message)}</label><textarea id="message" name="message" rows="4" maxlength="1000" aria-describedby="message-hint"></textarea><small id="message-hint">${e(f.messageHint)}</small></div></div><label class="checkbox-label"><input type="checkbox" id="consent" required aria-describedby="consent-error"><span>${e(f.consent)}</span></label><span class="field-error" id="consent-error" hidden></span><button class="button" type="submit">${e(f.prepare)}${arrow}</button><p class="form-notice">${e(f.notice)}</p></fieldset></form><noscript><p>${e(f.fallback)}</p><a class="button" href="${wa}">${e(c.whatsapp)}</a></noscript><section id="enquiry-review" aria-labelledby="review-title" class="enquiry-review" tabindex="-1" hidden><h2 id="review-title">${e(f.review)}</h2><p>${e(f.reviewText)}</p><pre id="enquiry-message"></pre><a class="button" id="enquiry-whatsapp" href="${wa}" target="_blank" rel="noopener noreferrer">${e(f.open)}${arrow}</a></section></div><aside class="contact-details"><p class="eyebrow">${e(c.contactDirect)}</p><h2>Digital Typist</h2><dl><dt>${e(c.primary)}</dt><dd><a href="tel:${business.phone}">${business.phoneDisplay}</a></dd><dt>${e(c.secondary)}</dt><dd><a href="tel:${business.secondaryPhone}">${business.secondaryDisplay}</a></dd><dt>${e(c.email)}</dt><dd><a href="mailto:${business.email}">${business.email}</a></dd></dl><p>${e(c.contactPrivacy)}</p><a class="text-link" href="${href(lang,'privacy')}">${e(c.footerLinks[0])}${arrow}</a></aside></div></section>`;
}
function servicePage(lang,s) {
  const c=copy[lang], info=details[s.slug];
  const section=key=>`<h2>${e(c[key])}</h2><p>${e(info[key][lang])}</p>`;
  return `<section class="section"><div class="container service-detail">
    <div>
      <a class="text-link" href="${href(lang,'services')}">&#8592; ${e(c.backServices)}</a>
      <h2>${e(c.included)}</h2>
      <ul class="check-list">${s[lang].slice(2).map(t=>`<li>${multilingual(t)}</li>`).join('')}</ul>
      ${section('provide')}
      ${section('delivery')}
    </div>
    <aside class="scope-card">
      <span class="eyebrow">${s.code} / DIGITAL TYPIST</span>
      ${section('cost')}
      ${section('limits')}
      ${button(`${href(lang,'contact')}?service=${s.slug}`,c.serviceCTA)}
    </aside>
  </div></section>`;
}
function innerPage(lang,path) {
  const c=copy[lang],info=pageInfo(lang,path);
  if(info.service)return servicePage(lang,info.service);
  if(path==='services')return `<section class="section"><div class="container"><h2 class="visually-hidden">${e(c.servicesTitle)}</h2>${cards(lang,services.slice(0,4))}<div class="section-heading secondary-heading"><div><h2>${e(c.moreTitle)}</h2><p>${e(c.moreText)}</p></div></div>${cards(lang,services.slice(4))}</div></section>${cta(lang)}`;
  if(path==='samples')return samples(lang);
  if(path==='process')return `<section class="section"><div class="container"><h2 class="visually-hidden">${e(c.processTitle)}</h2>${steps(lang)}<div class="callout">${e(c.servicesText)}</div></div></section>${cta(lang)}`;
  if(path==='about')return `<section class="section"><div class="container about-grid"><div class="about-logo">${logo}</div><div><h2>${e(c.aboutHeading)}</h2><p>${e(c.aboutText)}</p><p>${e(c.aboutBody)}</p><p class="language-line">${languageSpans.join(' · ')}</p></div></div></section>${cta(lang)}`;
  if(path==='contact')return contact(lang);
  if(path==='faq')return `<section class="section"><div class="container narrow">${faq(lang)}</div></section>${cta(lang)}`;
  if(['privacy','terms','integrity'].includes(path))return `<section class="section"><div class="container narrow policy">${path!=='integrity'?`<div class="callout">${e(c.policyDraft)}</div>`:''}${c[path].map(([h,p])=>`<section><h2>${e(h)}</h2><p>${e(p)}</p></section>`).join('')}<p><a href="mailto:${business.email}">${business.email}</a></p></div></section>`;
  throw new RangeError('Unknown page');
}
export function renderSite(lang,path='',{preview=true}={}) {
  pageInfo(lang,path);
  return `<div id="top" tabindex="-1"></div>${header(lang,path,preview)}<main id="main" tabindex="-1">${path?pageHero(lang,path)+innerPage(lang,path):home(lang)}</main>${footer(lang)}`;
}
