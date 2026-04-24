import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const StudentLogin = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const [form, setForm] = useState({ studentId: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const student = store.studentLogin(form.studentId, form.password);
    if (student) {
      toast.success(t("welcome") + ", " + student.name);
      navigate("/student-dashboard");
    } else {
      toast.error(t("invalidStudent"));
    }
  };

  return (
    <div className="page-center">
      <div style={{ position: "fixed", top: 16, right: 16, display: "flex", gap: 8 }}>
        <LanguageSwitcher />
        <button className="theme-toggle" onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
      </div>
      <div className="login-card animate-scale-in">
        <div className="login-header">
          <span style={{ fontSize: 28 }}>🎓</span>
          <h2>{t("studentLogin")}</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t("studentId")}</label>
            <input className="form-input" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} placeholder="e.g. GS1023" required />
          </div>
          <div className="form-group">
            <label className="form-label">{t("password")}</label>
            <input className="form-input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder={t("password")} required />
          </div>
          <button type="submit" className="btn btn-secondary btn-full" style={{ marginTop: 8 }}>
            🔐 {t("login")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentLogin;
