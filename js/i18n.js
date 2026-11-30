const STORAGE_KEY = "lang";
export const LANGS = ["en", "pt"];
export const DEFAULT_LANG = "en";

const ui = {
  en: {
    title: "Ygor Goulart | QA Tester",
    description:
      "Ygor Goulart, Senior QA Tester and aspiring Software QA Engineer. Manual and automated testing, Jira, TestRail, Cypress.",
    navProfile: "Profile",
    navEducation: "Education",
    navCareer: "Experiences",
    navProjects: "Projects",
    navContact: "Contact",
    resume: "Resume",
    langSwitch: "Switch language to Portuguese",
    heroHi: "Hi! I'm",
    heroRole: "Senior QA Tester",
    heroCta: "See my Projects",
    name: "Name",
    age: "Age",
    from: "From",
    years: "years",
    quote: "<strong>Creativity</strong> is just <strong>connecting</strong> things.",
    profilePicAlt: "Profile Picture",
    skillQA: "QA",
    skillCode: "Code",
    education: "Education",
    courses: "Courses",
    bachelor: "Bachelor",
    career: "Career",
    projects: "Projects",
    showMore: "Show More",
    showLess: "Show Less",
    soon: "Coming Soon!",
    live: "See it Live →",
    reach: "Reach me out!",
    copyTip: "Copy my email to Clipboard",
    copied: "Copied!",
    copyEmail: "Copy my e-mail",
    sendMessage: "Send me a message",
    whatsappTip: "Send me a message in WhatsApp",
    linkedinTip: "Let's connect on LinkedIn",
    instagramTip: "Follow me on Instagram",
    footerTagline: "QA Tester & Developer",
    footerRights: "All rights reserved",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  pt: {
    title: "Ygor Goulart | Analista de QA",
    description:
      "Ygor Goulart, Analista de QA Sênior e futuro Engenheiro de Qualidade de Software. Testes manuais e automatizados, Jira, TestRail, Cypress.",
    navProfile: "Perfil",
    navEducation: "Educação",
    navCareer: "Experiências",
    navProjects: "Projetos",
    navContact: "Contato",
    resume: "Currículo",
    langSwitch: "Mudar idioma para Inglês",
    heroHi: "Olá! Eu sou",
    heroRole: "Analista de QA Sênior",
    heroCta: "Veja meus Projetos",
    name: "Nome",
    age: "Idade",
    from: "De",
    years: "anos",
    quote: "<strong>Criatividade</strong> é só <strong>conectar</strong> coisas.",
    profilePicAlt: "Foto de perfil",
    skillQA: "QA",
    skillCode: "Código",
    education: "Educação",
    courses: "Cursos",
    bachelor: "Bacharelado",
    career: "Carreira",
    projects: "Projetos",
    showMore: "Ver Mais",
    showLess: "Ver Menos",
    soon: "Em Breve!",
    live: "Ver Online →",
    reach: "Entre em contato!",
    copyTip: "Copiar meu e-mail",
    copied: "Copiado!",
    copyEmail: "Copiar meu e-mail",
    sendMessage: "Me envie uma mensagem",
    whatsappTip: "Me envie uma mensagem no WhatsApp",
    linkedinTip: "Vamos nos conectar no LinkedIn",
    instagramTip: "Me siga no Instagram",
    footerTagline: "Analista de QA & Desenvolvedor",
    footerRights: "Todos os direitos reservados",
    months: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
  },
};

const readStored = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(stored) ? stored : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
};

let lang = readStored();
const listeners = new Set();

export const getLang = () => lang;

/** UI string for the current language. */
export const t = (key) => ui[lang][key];

/** Resolves a data value that is either plain or `{ en, pt }`. */
export const tr = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value) && !(value instanceof Date)
    ? value[lang] ?? value[DEFAULT_LANG]
    : value;

/** Same as `tr`, for a list whose items may each be plain or `{ en, pt }`. */
export const trList = (list) => list.map(tr);

const applyDocument = () => {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.title = t("title");
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", t("description"));
};

export const setLang = (next) => {
  if (!LANGS.includes(next) || next === lang) return;
  lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage unavailable: language just won't persist */
  }
  applyDocument();
  listeners.forEach((fn) => fn(lang));
};

export const onLangChange = (fn) => listeners.add(fn);

applyDocument();
