import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import { getDistrictNames } from "../lib/districtData.js";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const TeacherRegister = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const districts = getDistrictNames();
  const [form, setForm] = useState({ name: "", phone: "", password: "", center: "", district: "" });
  const [registered, setRegistered] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.phone.length < 10) { toast.error(t("invalidPhone")); return; }
    if (form.password.length < 6) { toast.error(t("passwordTooShort")); return; }
    const teacher = store.registerTeacher(form);
    setRegistered(teacher);
    toast.success(t("teacherRegistered"));
  };

  return (
    <div className="page-center">
      <div style={{ position: "fixed", top: 16, right: 16, display: "flex", gap: 8 }}>
        <LanguageSwitcher />
        <button className="theme-toggle" onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
      </div>
      <div className="login-card animate-scale-in">
        <div className="login-header">
          <span style={{ fontSize: 28 }}>👩‍🏫</span>
          <h2>{t("teacherRegister")}</h2>
        </div>

        {registered ? (
          <div className="animate-fade-in">
            <div className="alert-success-box">
              <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>✅ {t("registrationSuccess")}</p>
              <p className="detail-row"><span className="detail-label">{t("teacherName")}:</span> <span className="detail-value">{registered.name}</span></p>
              <p className="detail-row"><span className="detail-label">{t("teacherId")}:</span> <span className="detail-value">{registered.teacherId}</span></p>
              <p className="detail-row"><span className="detail-label">{t("phone")}:</span> <span className="detail-value">{registered.phone}</span></p>
              <p className="detail-row"><span className="detail-label">{t("district")}:</span> <span className="detail-value">{registered.district}</span></p>
              <p className="detail-row"><span className="detail-label">{t("center")}:</span> <span className="detail-value">{registered.center}</span></p>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 12, textAlign: "center" }}>
              {t("saveTeacherId")}
            </p>
            <button className="btn btn-primary btn-full" style={{ marginTop: 16 }} onClick={() => navigate("/teacher-login")}>
              🔐 {t("goToLogin")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">{t("teacherName")}</label>
              <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder={t("teacherName")} maxLength={100} required />
            </div>
            <div className="form-group">
              <label className="form-label">{t("phone")}</label>
              <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, "").slice(0, 15) })} placeholder="e.g. 9876543210" maxLength={15} required />
            </div>
            <div className="form-group">
              <label className="form-label">{t("password")}</label>
              <input className="form-input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder={t("createPassword")} maxLength={50} required />
            </div>
            <div className="form-group">
              <label className="form-label">{t("district")}</label>
              <select className="form-select" value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} required>
                <option value="">{t("selectDistrict")}</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">{t("anganwadiCenter")}</label>
              <input className="form-input" value={form.center} onChange={e => setForm({ ...form, center: e.target.value })} placeholder={t("centerPlaceholder")} maxLength={100} required />
            </div>
            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>
              📝 {t("register")}
            </button>
          </form>
        )}
        <p className="login-hint">
          {t("alreadyRegistered")} <button style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", fontWeight: 700, fontFamily: "var(--font)" }} onClick={() => navigate("/teacher-login")}>{t("loginHere")}</button>
        </p>
      </div>
    </div>
  );
};

export default TeacherRegister;
