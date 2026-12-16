const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); menu.textContent = open ? '×' : '☰'; });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); menu.textContent = '☰'; }));
const profile = document.querySelector('#profile');
function showProfile(){profile.hidden=false;document.querySelector('#portrait-placeholder').hidden=true;}
profile.addEventListener('load',showProfile);if(profile.complete && profile.naturalWidth) showProfile();
const aboutPhoto=document.querySelector('#about-photo');aboutPhoto.addEventListener('load',()=>aboutPhoto.hidden=false);if(aboutPhoto.complete&&aboutPhoto.naturalWidth)aboutPhoto.hidden=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window && !reduced.matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');entry.target.classList.add('revealed');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.section .reveal, .philosophy.reveal').forEach(el=>{el.classList.add('pending');el.style.animation='none';observer.observe(el)});}
if(matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced.matches && (!navigator.hardwareConcurrency || navigator.hardwareConcurrency>4)){
const portrait=document.querySelector('#portrait');portrait.addEventListener('pointermove',event=>{const rect=portrait.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width-.5;const y=(event.clientY-rect.top)/rect.height-.5;portrait.style.transform=`rotateX(${-y*4}deg) rotateY(${x*5}deg) rotate(2deg)`});portrait.addEventListener('pointerleave',()=>portrait.style.transform='');
document.querySelectorAll('.magnetic').forEach(button=>{button.addEventListener('pointermove',event=>{const rect=button.getBoundingClientRect();button.style.transform=`translate(${(event.clientX-rect.left-rect.width/2)*.08}px,${(event.clientY-rect.top-rect.height/2)*.1}px)`});button.addEventListener('pointerleave',()=>button.style.transform='')});}
document.querySelector('#resume').addEventListener('click',async()=>{const note=document.querySelector('#resume-note');try{const response=await fetch('./resume.pdf',{method:'HEAD'});if(!response.ok || !response.headers.get('content-type')?.includes('pdf'))throw Error();const link=document.createElement('a');link.href='./resume.pdf';link.download='Pratik-Raut-Resume.pdf';link.click();note.textContent='Your résumé download is ready.'}catch{note.textContent='The résumé hasn’t been added yet. Please check back soon.'}});
const contactForm = document.querySelector('#contact-form');
const contactFields = {
  name: document.querySelector('#contact-name'),
  email: document.querySelector('#contact-email'),
  message: document.querySelector('#contact-message')
};
const status = document.querySelector('#form-status');
const sendButton = document.querySelector('#send-message');
let submitting = false;
contactForm.noValidate = true;
function validateContactField(key) {
  const field = contactFields[key];
  const value = field.value.trim();
  let error = '';
  if (!value) error = key === 'name' ? 'Please enter your name.' : key === 'email' ? 'Please enter your email address.' : 'Please enter a message.';
  else if (key === 'name' && (value.length < 2 || value.length > 120 || !/\p{L}/u.test(value) || /[<>\r\n\u0000-\u001f]/u.test(value))) error = 'Enter a name with 2–120 characters, including at least one letter.';
  else if (key === 'email' && (value.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(value))) error = 'Enter a valid email address, such as name@example.com.';
  else if (key === 'message' && (value.length < 20 || value.length > 5000)) error = 'Write a message between 20 and 5,000 characters (excluding surrounding spaces).';
  field.setCustomValidity(error);
  field.setAttribute('aria-invalid', String(Boolean(error)));
  document.querySelector(`#${key}-error`).textContent = error;
  return !error;
}
Object.entries(contactFields).forEach(([key, field]) => {
  field.addEventListener('blur', () => validateContactField(key));
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validateContactField(key);
    if (key === 'message') document.querySelector('#message-count').textContent = `${field.value.length.toLocaleString()} / 5,000`;
    status.textContent = '';
  });
});
contactForm.addEventListener('submit', event => {
  if (submitting) { event.preventDefault(); return; }
  const results = Object.keys(contactFields).map(key => [key, validateContactField(key)]);
  const invalid = results.find(([, valid]) => !valid);
  if (invalid) {
    event.preventDefault();
    status.textContent = 'Please correct the highlighted fields before sending.';
    contactFields[invalid[0]].focus();
    return;
  }
  Object.values(contactFields).forEach(field => field.value = field.value.trim());
  submitting = true;
  sendButton.disabled = true;
  sendButton.textContent = 'Continuing…';
  status.textContent = 'Continuing to secure email delivery. Complete the spam check if prompted.';
});
window.addEventListener('pageshow', () => {
  submitting = false;
  sendButton.disabled = false;
  sendButton.textContent = 'Send message';
  status.textContent = '';
});
window.addEventListener('offline', () => {
  status.textContent = 'You appear to be offline. Reconnect before sending; your message is still here.';
});
document.querySelector('#year').textContent=new Date().getFullYear();
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu.click();
    menu.focus();
  }
});
matchMedia('(max-width:700px)').addEventListener('change', () => {
  if (nav.classList.contains('open')) menu.click();
});
const nextPage = document.createElement('input');
nextPage.type = 'hidden';
nextPage.name = '_next';
nextPage.value = new URL('thank-you.html', document.baseURI).href;
contactForm.append(nextPage);
