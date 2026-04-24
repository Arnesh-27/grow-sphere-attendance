import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const TeacherLogin = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const [form, setForm] = useState({ teacherId: "", credential: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const teacher = store.teacherLogin(form.teacherId.trim(), form.credential.trim());
    if (teacher) {
      toast.success(t("welcome") + ", " + teacher.name);
      navigate("/teacher-dashboard");
    } else {
      toast.error(t("invalidTeacher"));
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
          <span style={{ fontSize: 28 }}>🛡️</span>
          <h2>{t("teacherLogin")}</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t("teacherId")}</label>
            <input className="form-input" value={form.teacherId} onChange={e => setForm({ ...form, teacherId: e.target.value })} placeholder="e.g. GS-TCH-2041" maxLength={20} required />
          </div>
          <div className="form-group">
            <label className="form-label">{t("phoneOrPassword")}</label>
            <input className="form-input" value={form.credential} onChange={e => setForm({ ...form, credential: e.target.value })} placeholder={t("phoneOrPasswordPlaceholder")} maxLength={50} required />
          </div>
          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>
            🔐 {t("login")}
          </button>
        </form>
        <p className="login-hint">
          {t("newTeacher")} <button style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", fontWeight: 700, fontFamily: "var(--font)" }} onClick={() => navigate("/teacher-register")}>{t("registerHere")}</button>
        </p>
      </div>
    </div>
  );
};

export default TeacherLogin;
