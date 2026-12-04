const languageToggle = document.querySelector('#galleryLanguageToggle');

function setGalleryLanguage(language) {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageToggle.innerHTML = language === 'ar' ? 'EN <span>↗</span>' : 'ع <span>↗</span>';
  languageToggle.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التغيير إلى العربية');
}

languageToggle.addEventListener('click', () => {
  setGalleryLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});
