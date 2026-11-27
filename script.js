let currentLang = 'en';

const langToggle = document.getElementById('langToggle');
const cvDownloadHeader = document.getElementById('cvDownloadHeader');
const cvDownloadHero = document.getElementById('cvDownloadHero');
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

function updateLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    langToggle.textContent = lang === 'en' ? 'FR' : 'EN';

    document.querySelectorAll('[data-en][data-fr]').forEach(el => {
        el.innerHTML = el.getAttribute(`data-${lang}`);
    });

    const cvFile = lang === 'en'
        ? 'assets/CV_Eya_Ezzeddine_EN.docx'
        : 'assets/CV_Eya_Ezzeddine_FR.docx';

    if (cvDownloadHeader) cvDownloadHeader.setAttribute('href', cvFile);
    if (cvDownloadHero) cvDownloadHero.setAttribute('href', cvFile);
}

langToggle.addEventListener('click', () => {
    updateLanguage(currentLang === 'en' ? 'fr' : 'en');
});

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
    });
});
