const translations = {
  sw: {
    home: "Nyumbani",
    about: "Kuhusu Sisi",
    contact: "Mawasiliano",
    news: "Habari",
    members: "Wajumbe",
    donate: "Msaada",
    welcome: "Karibu ANDESAPS-MAC",
    mission: "Maendeleo ya kijamii, kiuchumi na amani"
  },

  fr: {
    home: "Accueil",
    about: "À propos",
    contact: "Contact",
    news: "Actualités",
    members: "Membres",
    donate: "Don",
    welcome: "Bienvenue ANDESAPS-MAC",
    mission: "Développement social, économique et paix"
  },

  en: {
    home: "Home",
    about: "About",
    contact: "Contact",
    news: "News",
    members: "Members",
    donate: "Donate",
    welcome: "Welcome to ANDESAPS-MAC",
    mission: "Social, economic and peace development"
  },

  ar: {
    home: "الرئيسية",
    about: "حولنا",
    contact: "اتصال",
    news: "الأخبار",
    members: "الأعضاء",
    donate: "تبرع",
    welcome: "مرحبا بكم في ANDESAPS-MAC",
    mission: "التنمية الاجتماعية والاقتصادية والسلام"
  },

  ur: {
    home: "ہوم",
    about: "ہمارے بارے میں",
    contact: "رابطہ",
    news: "خبریں",
    members: "اراکین",
    donate: "عطیہ",
    welcome: "ANDESAPS-MAC میں خوش آمدید",
    mission: "سماجی، اقتصادی اور امن کی ترقی"
  }
};

function setLang(lang){

  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-key]").forEach(el => {
    let key = el.getAttribute("data-key");
    el.innerText = translations[lang][key];
  });
}

window.onload = () => {
  let lang = localStorage.getItem("lang") || "fr";
  setLang(lang);
};