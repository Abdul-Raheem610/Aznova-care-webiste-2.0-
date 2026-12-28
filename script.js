const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  })
);

// Automatic footer year
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// WhatsApp number
const WHATSAPP_NUMBER = '923486103105';

// Consultation enquiry form
document.querySelector('#enquiry')?.addEventListener('submit', event => {
  event.preventDefault();

  const form = event.currentTarget;

  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const selectedServices = data.getAll('services');

  if (selectedServices.length === 0) {
    alert('Please select at least one service.');
    form.querySelector('input[name="services"]')?.focus();
    return;
  }

  // Organized WhatsApp message
  const message = [
    '*AZNOVA CARE*',
    '*CONSULTATION ENQUIRY*',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '*1. CLIENT INFORMATION*',
    `👤 Name: ${data.get('name')}`,
    `📞 Phone: ${data.get('phone')}`,
    '',
    '*2. SERVICES OF INTEREST*',
    ...selectedServices.map(service => `• ${service}`),
    '',
    '*3. PREFERRED PSYCHOLOGIST*',
    `👩‍⚕️ ${data.get('psychologist')}`,
    '',
    '*4. CLIENT MESSAGE*',
    `💬 ${data.get('message') || 'Not provided'}`,
    '',
    '*5. TERMS & POLICIES*',
    '✅ Client Terms & Policies: Accepted',
    '',
    '━━━━━━━━━━━━━━━━━━',
    '*Thank you for contacting Aznova Care.*'
  ].join('\n');

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer'
  );
});
