const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
const year=document.querySelector('#year'); if(year) year.textContent=new Date().getFullYear();
const WHATSAPP_NUMBER='923486103105'; // Confirm this business WhatsApp number before publishing.
document.querySelector('#enquiry')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  if(data.getAll('services').length===0){alert('Please select at least one service.');form.querySelector('input[name="services"]')?.focus();return;}
  const message=[
    'Aznova Care consultation enquiry',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Services of interest: ${data.getAll('services').join(', ')}`,
    `Preferred psychologist: ${data.get('psychologist')}`,
    `Message: ${data.get('message')||'Not provided'}`,
    'Client Terms & Policies: Accepted'
  ].join('\\n');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
});
