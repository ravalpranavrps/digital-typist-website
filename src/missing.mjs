// Only fixed copy belongs here. Never echo the requested URL.
export function missingPage(lang){
  const gu=lang==='gu';
  const title=gu?'પેજ મળ્યું નથી':'Page not found';
  return `<!doctype html><html lang="${gu?'gu':'en'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>404 · ${title} | Digital Typist</title><link rel="stylesheet" href="/site.css"></head>
<body><main class="section"><div class="container"><p class="eyebrow">404</p><h1>${title}</h1>
<p>${gu?'આ સરનામે કોઈ પેજ ઉપલબ્ધ નથી.':'This page is not available.'}</p>
<div class="button-row"><a class="button" href="/${gu?'gu':'en'}">${gu?'મુખ્ય પેજ':'Home'}</a>
<a class="button button-secondary" href="/${gu?'en':'gu'}" lang="${gu?'en':'gu'}">${gu?'Home':'મુખ્ય પેજ'}</a></div>
</div></main></body></html>`;
}
