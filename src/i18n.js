import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/english/translation.json";
import ar from "./locales/arabic/translation.json";

// Read saved language from localStorage or default to English
const savedLang = localStorage.getItem("lang") || "en";

// Set document direction based on saved language
document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar }
    },
    lng: savedLang,
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });

export default i18n;
