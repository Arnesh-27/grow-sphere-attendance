import { useLang } from "../context/LanguageContext.jsx";

const LanguageSwitcher = () => {
  const { lang, switchLang } = useLang();

  return (
    <button
      className="lang-toggle"
      onClick={() => switchLang(lang === "en" ? "ta" : "en")}
      title={lang === "en" ? "தமிழ் மொழிக்கு மாற்று" : "Switch to English"}
    >
      {lang === "en" ? "தமிழ்" : "EN"}
    </button>
  );
};

export default LanguageSwitcher;
