import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../lib/store.js";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";
import LiveScanner from "../components/LiveScanner.jsx";
import StudentManagement from "../components/StudentManagement.jsx";
import HealthRecordManager from "../components/HealthRecordManager.jsx";
import Records from "../components/Records.jsx";
import MessagesManager from "../components/MessagesManager.jsx";
import ManualAttendance from "../components/ManualAttendance.jsx";
import GrowthAlerts from "../components/GrowthAlerts.jsx";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const [view, setView] = useState("home");
  const admin = store.getAdminSession();

  useEffect(() => {
    if (!admin) navigate("/admin-login");
  }, [admin, navigate]);

  if (!admin) return null;

  const alertCount = store.getGrowthAlerts().filter(a => !a.verified).length;

  const features = [
    { key: "scanner", title: t("liveScanner"), desc: t("liveScannerDesc"), icon: "📷", color: "green" },
    { key: "manual", title: t("manualAttendance"), desc: t("manualAttendanceDesc"), icon: "✋", color: "purple" },
    { key: "students", title: t("studentMgmt"), desc: t("studentMgmtDesc"), icon: "👥", color: "blue" },
    { key: "health", title: t("healthRecord"), desc: t("healthRecordDesc"), icon: "💓", color: "orange" },
    { key: "records", title: t("records"), desc: t("recordsDesc"), icon: "📋", color: "cyan" },
    { key: "messages", title: t("messages"), desc: t("messagesDesc"), icon: "💬", color: "red" },
    { key: "alerts", title: t("growthAlerts"), desc: t("growthAlertsDesc"), icon: "⚠️", color: "orange", badge: alertCount },
  ];

  const handleLogout = () => {
    store.adminLogout();
    navigate("/");
  };

  return (
    <div className="page">
      <header className="header govt-header">
        <button className="header-brand" onClick={() => setView("home")}>
          <span style={{ fontSize: 28 }}>🌱</span>
          <span className="header-brand-text">Grow Sphere</span>
        </button>
        <div className="header-right">
          <div className="header-info">
            <p className="header-info-name">{admin.name}</p>
            <p className="header-info-location">{admin.location}</p>
          </div>
          <LanguageSwitcher />
          <button className="theme-toggle" onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
          <button className="btn btn-outline btn-sm" onClick={handleLogout}>🚪 {t("logout")}</button>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 32, paddingBottom: 32 }}>
        {view === "home" ? (
          <div className="animate-fade-in">
            <div className="govt-banner">
              <p className="govt-subtitle">🏛️ {t("govtSubtitle")}</p>
              <h1 className="dashboard-title">Grow Sphere {t("dashboard")}</h1>
              <p className="dashboard-subtitle">{t("welcome")}, {admin.name} • {admin.location}</p>
            </div>

            {/* Alert notification */}
            {alertCount > 0 && (
              <div className="alert-banner animate-slide-down" onClick={() => setView("alerts")} style={{ cursor: "pointer" }}>
                ⚠️ {alertCount} {t("pendingGrowthAlerts")}
              </div>
            )}

            <div className="feature-grid">
              {features.map(f => (
                <button key={f.key} className="feature-card" onClick={() => setView(f.key)}>
                  <div className={`feature-icon ${f.color}`}>
                    <span style={{ fontSize: 24 }}>{f.icon}</span>
                  </div>
                  <div style={{ position: "relative" }}>
                    <p className="feature-title">{f.title}</p>
                    <p className="feature-desc">{f.desc}</p>
                    {f.badge > 0 && <span className="feature-badge">{f.badge}</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <button className="back-link" onClick={() => setView("home")}>
              ← {t("back")}
            </button>
            {view === "scanner" && <LiveScanner />}
            {view === "manual" && <ManualAttendance />}
            {view === "students" && <StudentManagement />}
            {view === "health" && <HealthRecordManager />}
            {view === "records" && <Records />}
            {view === "messages" && <MessagesManager />}
            {view === "alerts" && <GrowthAlerts />}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
