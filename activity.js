const activities = {
  birthday: {
    title: {
      ar: 'أعياد ميلاد',
      en: 'Birthday celebrations'
    },
    description: {
      ar: 'خلّوا عيد الميلاد يكون ذكرى بتضل مع صاحبها للسنين! في حِرفة منحتفل بالكعكة والضحك، وكل مشارك بصنع قطعة فخارية أو لوحة فسيفساء بإيده لتضلّ تذكاراً جميلاً.',
      en: 'Let a birthday become a memory that stays for years! At Herfa, we celebrate with cake and laughter, and each guest makes a pottery piece or mosaic by hand to keep as a lovely keepsake.'
    },
    cover: 'Images/activities/birthday-poster.jpg',
    coverAlt: {
      ar: 'إعلان ورشة أعياد الميلاد في حِرفة',
      en: 'Herfa birthday workshop poster'
    },
    photos: [
      {
        src: 'Images/gallery/WhatsApp Image 2026-12-04 at 13.43.03 (3).jpeg',
        alt: { ar: 'أجواء عيد ميلاد في استوديو حِرفة', en: 'Birthday decorations at Herfa studio' }
      },
      {
        src: 'Images/gallery/WhatsApp Image 2026-12-04 at 13.43.04 (1).jpeg',
        alt: { ar: 'مشاركتان تعرضان أعمالهما في أجواء احتفالية', en: 'Two participants showing their pottery at a celebration' }
      }
    ]
  },
  schools: {
    title: {
      ar: 'ورشات فنية في المدارس',
      en: 'Art workshops in schools'
    },
    description: {
      ar: 'تقديم وإدارة ورشات فنية وتربوية في مجال الفخار والفسيفساء داخل المدارس، بهدف تنمية مهارات الطلاب الفنية والإبداعية، مع ملاءمة الأنشطة لقدراتهم واحتياجاتهم المختلفة.',
      en: 'We provide and lead educational art workshops in pottery and mosaic at schools. Activities are adapted to students’ abilities and individual needs while developing their artistic skills and creativity.'
    },
    cover: 'Images/activities/school-workshops.png',
    coverAlt: {
      ar: 'ملصق ورشات حِرفة الفنية والتربوية في المدارس',
      en: 'Herfa educational art workshops in schools poster'
    },
    photos: [
      {
        src: 'Images/activities/school-student-projects.png',
        poster: true,
        alt: { ar: 'إبداعات الطلاب في ورشة الفخار', en: 'Students’ pottery workshop creations' }
      },
      {
        src: 'Images/activities/school-student-showcase.png',
        poster: true,
        alt: { ar: 'أعمال طلاب مدرسة عين إبراهيم', en: 'Student work from Ein Ibrahim School' }
      }
    ]
  }
};

const requestedType = new URLSearchParams(window.location.search).get('type');
const activityType = ['birthday', 'schools'].includes(requestedType) ? requestedType : 'birthday';
const activity = activities[activityType];
const languageToggle = document.querySelector('#activityLanguageToggle');
const gallery = document.querySelector('#activityGallery');
const bookingLink = document.querySelector('#activityBookingLink');
bookingLink.href = `index.html?activity=${activityType}#booking`;

function renderActivity(language) {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  document.querySelector('#activityTitle').textContent = activity.title[language];
  document.querySelector('#activityDescription').textContent = activity.description[language];
  document.querySelector('#activityCover').src = activity.cover;
  document.querySelector('#activityCover').alt = activity.coverAlt[language];
  document.querySelector('#ageMin').textContent = new Intl.NumberFormat(language).format(4);
  document.querySelector('#ageMax').textContent = new Intl.NumberFormat(language).format(65);
  document.title = `${activity.title[language]} | حِرفة`;
  languageToggle.innerHTML = language === 'ar' ? 'EN <span>↗</span>' : 'ع <span>↗</span>';
  languageToggle.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التغيير إلى العربية');

  gallery.replaceChildren(...activity.photos.map((photo) => {
    const figure = document.createElement('figure');
    if (photo.poster) figure.classList.add('poster');
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt[language];
    image.loading = 'lazy';
    image.decoding = 'async';
    figure.append(image);
    return figure;
  }));
}

languageToggle.addEventListener('click', () => {
  renderActivity(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});

renderActivity('ar');
