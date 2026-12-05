const managerAvailability = {
  // Update these times to match the manager's real free hours (0 = Sunday).
  0: [],
  1: ['10:00', '13:00', '16:00'],
  2: ['10:00', '13:00', '16:00'],
  3: ['10:00', '13:00', '16:00'],
  4: ['10:00', '13:00', '16:00'],
  5: [],
  6: ['10:00', '13:00']
};

const whatsappNumber = '972536226725';
const dateSelect = document.querySelector('#bookingDate');
const timeSelect = document.querySelector('#bookingTime');
const activitySelect = document.querySelector('#activityType');
const languageButton = document.querySelector('#languageToggle');
const bookingForm = document.querySelector('#bookingForm');
const feedback = document.querySelector('#formFeedback');
const requestedActivity = new URLSearchParams(window.location.search).get('activity');

if (['birthday', 'schools'].includes(requestedActivity)) {
  activitySelect.value = requestedActivity;
}

function localIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function weekdayName(date, lang) {
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { weekday: 'long' }).format(date);
}

function dateName(date, lang) {
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { day: 'numeric', month: 'short' }).format(date);
}

function currentLanguage() {
  return document.documentElement.lang === 'en' ? 'en' : 'ar';
}

function translateOption(option, lang) {
  const value = option.dataset[` ${lang}`.trim()];
  if (value) option.textContent = value;
}

function setDefaultOptions(lang) {
  for (const select of [dateSelect, timeSelect]) {
    const option = select.options[0];
    translateOption(option, lang);
  }
}

function populateDates() {
  const lang = currentLanguage();
  const selectedDate = dateSelect.value;
  dateSelect.replaceChildren();
  const placeholder = new Option(lang === 'ar' ? 'اختاروا يوماً' : 'Choose a day', '');
  dateSelect.add(placeholder);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dateLimit = new Date(today);
  dateLimit.setDate(dateLimit.getDate() + 30);

  for (const date = new Date(today); date <= dateLimit; date.setDate(date.getDate() + 1)) {
    if (!managerAvailability[date.getDay()]?.length) continue;
    const value = localIsoDate(date);
    const option = new Option(`${weekdayName(date, lang)}، ${dateName(date, lang)}`, value);
    dateSelect.add(option);
  }

  if (selectedDate && [...dateSelect.options].some((option) => option.value === selectedDate)) {
    dateSelect.value = selectedDate;
  }
  if (dateSelect.value) populateTimes();
  else {
    timeSelect.replaceChildren(new Option(lang === 'ar' ? 'اختاروا الوقت' : 'Choose a time', ''));
    timeSelect.disabled = true;
  }
}

function populateTimes() {
  const lang = currentLanguage();
  timeSelect.replaceChildren(new Option(lang === 'ar' ? 'اختاروا الوقت' : 'Choose a time', ''));
  if (!dateSelect.value) {
    timeSelect.disabled = true;
    return;
  }
  const day = new Date(`${dateSelect.value}T12:00:00`).getDay();
  for (const time of managerAvailability[day] ?? []) {
    const [hour, minute] = time.split(':').map(Number);
    const label = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { hour: 'numeric', minute: '2-digit' }).format(new Date(2020, 0, 1, hour, minute));
    timeSelect.add(new Option(label, time));
  }
  timeSelect.disabled = false;
}

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.innerHTML = element.dataset[lang];
  });
  document.querySelectorAll('[data-placeholder-ar][data-placeholder-en]').forEach((element) => {
    element.placeholder = element.dataset[`placeholder${lang === 'ar' ? 'Ar' : 'En'}`];
  });
  languageButton.innerHTML = lang === 'ar' ? 'EN <span>↗</span>' : 'ع <span>↗</span>';
  languageButton.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التغيير إلى العربية');
  populateDates();
  if (feedback.textContent) {
    feedback.textContent = lang === 'ar' ? 'رسالة الحجز جاهزة في واتساب. أرسلوها لتأكيد طلبكم.' : 'Your booking message is ready in WhatsApp. Send it there to confirm your request.';
  }
}

dateSelect.addEventListener('change', populateTimes);
languageButton.addEventListener('click', () => setLanguage(currentLanguage() === 'ar' ? 'en' : 'ar'));

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  if (!dateSelect.value || !timeSelect.value) {
    feedback.classList.add('error');
    feedback.textContent = currentLanguage() === 'ar' ? 'اختاروا يوماً ووقتاً متاحاً أولاً.' : 'Please choose an available day and time first.';
    return;
  }

  const formData = new FormData(bookingForm);
  const date = new Date(`${formData.get('date')}T12:00:00`);
  const lang = currentLanguage();
  const activityLabel = activitySelect.selectedOptions[0].textContent.trim();
  const dateLabel = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { dateStyle: 'full' }).format(date);
  const timeLabel = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { hour: 'numeric', minute: '2-digit' }).format(new Date(2020, 0, 1, ...formData.get('time').split(':').map(Number)));
  const message = lang === 'ar'
    ? `مرحباً حِرفة! أودّ طلب حجز نشاط.\nالاسم: ${formData.get('name')}\nالنشاط: ${activityLabel}\nالموعد: ${dateLabel} — ${timeLabel}${formData.get('note') ? `\nملاحظة: ${formData.get('note')}` : ''}`
    : `Hello Herfa! I'd like to request an activity booking.\nName: ${formData.get('name')}\nActivity: ${activityLabel}\nTime: ${dateLabel} — ${timeLabel}${formData.get('note') ? `\nNote: ${formData.get('note')}` : ''}`;

  feedback.classList.remove('error');
  feedback.textContent = lang === 'ar' ? 'رسالة الحجز جاهزة في واتساب. أرسلوها لتأكيد طلبكم.' : 'Your booking message is ready in WhatsApp. Send it there to confirm your request.';
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

setDefaultOptions('ar');
populateDates();
