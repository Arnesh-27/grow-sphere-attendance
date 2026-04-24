import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import { getDistricts, getAreas } from "../lib/locations.js";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const AdminLogin = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const districts = getDistricts();
  const [form, setForm] = useState({ name: "", adminId: "", password: "", district: "", area: "" });
  const areas = form.district ? getAreas(form.district) : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const location = form.district && form.area ? `${form.area}, ${form.district}` : form.district;
    const admin = store.adminLogin(form.adminId, form.password);
    if (admin) {
      // Save location to session
      const session = { ...admin, location, name: form.name || admin.name };
      localStorage.setItem("gs_admin_session", JSON.stringify(session));
      toast.success(t("loginSuccess"));
      navigate("/admin-dashboard");
    } else {
      toast.error(t("invalidCredentials"));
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
          <span style={{ fontSize: 28 }}>🌱</span>
          <h2>{t("adminLogin")}</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t("adminName")}</label>
            <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder={t("adminName")} required />
          </div>
          <div className="form-group">
            <label className="form-label">{t("adminId")}</label>
            <input className="form-input" value={form.adminId} onChange={e => setForm({ ...form, adminId: e.target.value })} placeholder="e.g. ADMIN001" required />
          </div>
          <div className="form-group">
            <label className="form-label">{t("password")}</label>
            <input className="form-input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder={t("password")} required />
          </div>
          <div className="form-group">
            <label className="form-label">{t("district")}</label>
            <select className="form-select" value={form.district} onChange={e => setForm({ ...form, district: e.target.value, area: "" })}>
              <option value="">{t("selectDistrict")}</option>
              {districts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          {form.district && (
            <div className="form-group animate-fade-in">
              <label className="form-label">{t("area")}</label>
              <select className="form-select" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })}>
                <option value="">{t("selectArea")}</option>
                {areas.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          )}
          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>
            🔐 {t("login")}
          </button>
        </form>
        <p className="login-hint">Default: ADMIN001 / admin123</p>
      </div>
    </div>
  );
};

export default AdminLogin;
