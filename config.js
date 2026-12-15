const SITE_CONFIG = {
  brandName: "Bondoa Gamer",
  email: "rbx331@gmail.com",
  youtubeChannelId: "PUT_YOUR_CHANNEL_ID_HERE",
  links: {
    youtubeMain: "https://www.youtube.com/@bondoa_gamer1st",
    youtubeGame: "https://www.youtube.com/@TheAttackTD",
    kick: "https://kick.com/bondoa-gamer",
    discord: "https://discord.gg/YOUR_INVITE_CODE",
    robloxGame: "https://www.roblox.com/games/99478815692634"
  }
};

const TRANSLATIONS = {
  ar: {
    navHome: "الرئيسية",
    navInfo: "نبذة عني",
    navBusiness: "البزنس والسبونسر",
    heroTitle: "أهلاً بك في عالم Bondoa Gamer",
    heroDesc: "صانع محتوى جيمنج، بث مباشر على يوتيوب وكيك، ومطور ألعاب على روبلوكس.",
    btnYt: "قناة يوتيوب",
    btnKick: "بث Kick المباشر",
    btnDiscord: "سيرفر ديسكورد",
    latestVideos: "أحدث الفيديوهات (يتحدث تلقائياً)",
    loadingVideos: "جاري تحميل أحدث الفيديوهات أو في انتظار إضافة Channel ID...",
    placeholderVidTitle: "فيديو مميز على القناة",
    placeholderVidDesc: "أضف الـ Channel ID في ملف config.js لتظهر أحدث فيديوهاتك هنا تلقائياً فور نشرها!",
    watchChannel: "شاهد القناة الآن",
    watchVideo: "مشاهدة الفيديو",
    publishDate: "تاريخ النشر:",
    infoTitle: "من هو Bondoa Gamer؟",
    infoCard1Title: "صناعة المحتوى والبث المباشر",
    infoCard1Desc: "أقدم محتوى جيمنج متنوع، فيديوهات طويلة، شورتس سريعة، وبثوث مباشرة متزامنة على يوتيوب وكيك بتفاعل مستمر مع المتابعين.",
    infoCard2Title: "تطوير الألعاب والبرمجة",
    infoCard2Desc: "مطور ألعاب مستقل بلغة Luau على منصة Roblox، وأعمل حالياً على تطوير لعبة The Attack Tower Defense (TATD).",
    infoCard3Title: "قنواتي وحساباتي",
    infoCard3Desc: "يمكنك متابعة القنوات الرسمية أو الانضمام لمجتمع الديسكورد من الروابط بالأسفل.",
    gameYtBtn: "قناة اللعبة (@TheAttackTD)",
    bizTitle: "التعاون التجاري والسبونسر (Media Kit)",
    bizDesc: "متاح للتعاون مع شركات الألعاب، المتاجر الرقمية، وبرامج الأفلييت والرعاية الإعلانية.",
    bizEmailBtn: "تواصل عبر الإيميل الرسمي",
    bizWhyTitle: "لماذا تتعاون مع Bondoa Gamer؟",
    bizCard1Title: "تغطية متعددة المنصات",
    bizCard1Desc: "ظهور علامتك التجارية في الفيديوهات الطويلة، YouTube Shorts، والبث المباشر على YouTube و Kick.",
    bizCard2Title: "جمهور مهتم بالجيمنج والتقنية",
    bizCard2Desc: "متابعون نشطون في مجتمع ألعاب PC و Roblox وتطوير الألعاب.",
    bizCard3Title: "بيانات التواصل المباشر",
    bizCard3Desc: "البريد الرسمي للأعمال والاستفسارات:",
    footer: "© 2026 Bondoa Gamer — جميع الحقوق محفوظة"
  },
  en: {
    navHome: "Home",
    navInfo: "About Me",
    navBusiness: "Business & Sponsors",
    heroTitle: "Welcome to Bondoa Gamer's World",
    heroDesc: "Gaming content creator, multi-platform live streamer on YouTube & Kick, and independent Roblox game developer.",
    btnYt: "YouTube Channel",
    btnKick: "Kick Live Stream",
    btnDiscord: "Discord Server",
    latestVideos: "Latest Videos (Auto-Updated)",
    loadingVideos: "Loading latest videos or waiting for Channel ID...",
    placeholderVidTitle: "Featured Channel Content",
    placeholderVidDesc: "Add your YouTube Channel ID in config.js to display your latest uploads automatically!",
    watchChannel: "Visit Channel",
    watchVideo: "Watch Video",
    publishDate: "Published:",
    infoTitle: "Who is Bondoa Gamer?",
    infoCard1Title: "Content Creation & Live Streaming",
    infoCard1Desc: "Creating diverse gaming videos, fast-paced Shorts, and simultaneous live streams on YouTube and Kick with an active community.",
    infoCard2Title: "Game Development & Scripting",
    infoCard2Desc: "Independent Roblox developer coding in Luau, currently building The Attack Tower Defense (TATD).",
    infoCard3Title: "Channels & Socials",
    infoCard3Desc: "Follow the official channels or join the Discord community using the links below.",
    gameYtBtn: "Game Channel (@TheAttackTD)",
    bizTitle: "Business & Sponsorships (Media Kit)",
    bizDesc: "Open for sponsorships, game showcases, digital store partnerships, and affiliate collaborations.",
    bizEmailBtn: "Contact via Official Email",
    bizWhyTitle: "Why Partner with Bondoa Gamer?",
    bizCard1Title: "Multi-Platform Reach",
    bizCard1Desc: "Brand integration across long-form videos, YouTube Shorts, and live streams on both YouTube and Kick.",
    bizCard2Title: "Engaged Gaming Audience",
    bizCard2Desc: "Active viewers passionate about PC gaming, Roblox, and indie game development.",
    bizCard3Title: "Direct Business Contact",
    bizCard3Desc: "Official email for business & sponsorship inquiries:",
    footer: "© 2026 Bondoa Gamer — All Rights Reserved"
  }
};

function setLanguage(lang) {
  localStorage.setItem('bg_lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  document.getElementById('btn-ar')?.classList.toggle('active', lang === 'ar');
  document.getElementById('btn-en')?.classList.toggle('active', lang === 'en');

  if (typeof window.onLangChange === 'function') {
    window.onLangChange(lang);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('bg_lang') || 'ar';
  setLanguage(savedLang);
});
