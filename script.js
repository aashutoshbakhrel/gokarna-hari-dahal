// EDIT THESE BEFORE PUBLISHING:
// Use international format without + for WhatsApp, e.g. 97798XXXXXXXX
const WHATSAPP_NUMBER = '+9779843689174';
// Use international format with + for telephone, e.g. +97798XXXXXXXX
const PHONE_NUMBER = '+9779843689174';

const langButton = document.getElementById('langSwitch');
let currentLanguage = 'en';
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.body.classList.toggle('nep', language === 'ne');
  document.querySelectorAll('[data-en][data-ne]').forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  langButton.textContent = language === 'en' ? 'नेपाली' : 'English';
}
langButton.addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'ne' : 'en'));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.getElementById('whatsappLink').href = `https://wa.me/${WHATSAPP_NUMBER}`;
document.getElementById('phoneLink').href = `tel:${PHONE_NUMBER}`;
