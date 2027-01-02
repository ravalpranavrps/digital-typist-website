'use strict';
(() => {
  const form=document.getElementById('enquiry-form');
  if(!form)return;
  const fieldset=form.querySelector('fieldset'),deadline=form.elements.namedItem('deadline'),service=form.elements.namedItem('service');
  const now=new Date();
  const today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  deadline.min=today;
  const requested=new URLSearchParams(window.location.search).get('service');
  if([...service.options].some(option=>option.value===requested))service.value=requested;
  const switchLink=document.querySelector('.language-switch');
  if(switchLink){
    const destination=switchLink.pathname;
    function syncService(){
      switchLink.href=destination+(service.value?'?service='+encodeURIComponent(service.value):'');
    }
    syncService();
    service.addEventListener('input',syncService);
    service.addEventListener('change',syncService);
    window.addEventListener('pageshow',syncService);
  }
  const language=form.elements.namedItem('language');
  if(form.dataset.locale==='en')language.value='en';
  deadline.addEventListener('input',()=>deadline.setCustomValidity(''));
  const review=document.getElementById('enquiry-review');
  const message=document.getElementById('enquiry-message');
  const whatsapp=document.getElementById('enquiry-whatsapp');
  function clearReview(){
    review.hidden=true;
    message.textContent='';
    whatsapp.removeAttribute('href');
  }
  const errors=form.dataset.locale==='gu'?{
    service:'કૃપા કરીને સેવા પસંદ કરો.',
    language:'દસ્તાવેજની ભાષા પસંદ કરો.',
    length:'૧થી ૧,૦૦,૦૦૦ વચ્ચેની પૂર્ણ સંખ્યા લખો.',
    deadline:'આજની અથવા પછીની માન્ય તારીખ પસંદ કરો.',
    consent:'સંદેશ તૈયાર કરવા માટે સંમતિ આપો.'
  }:{
    service:'Choose a service.',
    language:'Choose the document language.',
    length:'Enter a whole number from 1 to 100,000.',
    deadline:'Choose a valid date today or later.',
    consent:'Confirm your consent to prepare the message.'
  };
  function showError(field,invalid){
    const hint=document.getElementById(field.id+'-error');
    if(!hint)return;
    hint.hidden=!invalid;
    hint.textContent=invalid?errors[field.id]:'';
    if(invalid)field.setAttribute('aria-invalid','true');
    else field.removeAttribute('aria-invalid');
  }
  form.addEventListener('invalid',event=>{
    clearReview();
    const field=event.target;
    if(!errors[field.id])return;
    // Keep the localized explanation visible instead of covering it with a native bubble.
    event.preventDefault();
    showError(field,true);
    if(field===form.querySelector(':invalid:not(fieldset)')){
      field.focus({preventScroll:true});
      field.scrollIntoView({block:'center',behavior:'instant'});
    }
  },true);
  form.addEventListener('input',event=>{
    clearReview();
    const field=event?.target;
    if(field?.hasAttribute('aria-invalid'))showError(field,!field.validity.valid);
  });
  form.addEventListener('change',clearReview);
  form.addEventListener('reset',()=>{
    clearReview();
    for(const field of form.querySelectorAll?.('[aria-invalid]') || [])showError(field,false);
    deadline.setCustomValidity('');
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    clearReview();
    deadline.setCustomValidity(deadline.value&&deadline.value<today?form.dataset.dateError:'');
    if(!form.reportValidity())return;
    const gu=form.dataset.locale==='gu';
    const labels=gu?['નામ','સેવા','ભાષા','લંબાઈ','તારીખ','જરૂરિયાત']:['Name','Service','Language','Approximate pages / audio minutes','Required date','Requirement'];
    const lines=[gu?'Digital Typist - નવી પૂછપરછ':'Digital Typist - new enquiry'];
    const add=(label,value)=>{if(value)lines.push(`${label}: ${value}`);};
    add(labels[0],form.elements.namedItem('name').value.trim());
    add(labels[1],service.selectedOptions[0].textContent.trim());
    add(labels[2],language.selectedOptions[0].textContent.trim());
    add(labels[3],form.elements.namedItem('length').value);
    add(labels[4],deadline.value);
    add(labels[5],form.elements.namedItem('message').value.trim());
    const text=lines.join('\n');
    message.textContent=text;
    whatsapp.href=`https://wa.me/${form.dataset.phone}?text=${encodeURIComponent(text)}`;
    review.hidden=false;review.focus({preventScroll:true});
    review.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});
  });
  fieldset.disabled=false;
})();
