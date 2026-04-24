import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";
import heroImg from "../assets/hero-illustration.png";

const Index = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();

  return (
    <div className="page" style={{ display: "flex", flexDirection: "column" }}>
      <header className="header govt-header">
        <div className="header-brand">
          <span style={{ fontSize: 28 }}>🌱</span>
          <span className="header-brand-text">Grow Sphere</span>
        </div>
        <div className="header-right">
          <LanguageSwitcher />
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </header>

      <div className="hero animate-fade-in">
        <div className="hero-box">
          <p className="govt-subtitle" style={{ marginBottom: 16 }}>🏛️ {t("govtSubtitle")}</p>
          <img src={heroImg} alt="Anganwadi monitoring" className="hero-img" />
          <h1>{t("heroTitle")}</h1>
          <p>{t("heroDesc")}</p>
          <div className="portal-grid">
            <button className="portal-card" onClick={() => navigate("/teacher-login")}>
              <div className="portal-icon green">🛡️</div>
              <span className="portal-title">{t("teacherPortal")}</span>
              <span className="portal-desc">{t("teacherPortalDesc")}</span>
            </button>
            <button className="portal-card" onClick={() => navigate("/student-login")}>
              <div className="portal-icon blue">🎓</div>
              <span className="portal-title">{t("studentPortal")}</span>
              <span className="portal-desc">{t("studentPortalDesc")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
