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
  form.addEventListener('input',clearReview);
  form.addEventListener('change',clearReview);
  form.addEventListener('reset',clearReview);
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
