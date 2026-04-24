import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../lib/store.js";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const student = store.getStudentSession();
  const [dismissedMessages, setDismissedMessages] = useState([]);

  useEffect(() => {
    if (!student) navigate("/student-login");
  }, [student, navigate]);

  if (!student) return null;

  const attendance = store.getStudentAttendance(student.studentId);
  const health = store.getStudentHealth(student.studentId);
  const messages = store.getStudentMessages(student.studentId);
  const readMessageIds = store.getReadMessages(student.studentId);
  const totalPresent = attendance.filter(a => a.status === "Present").length;
  const totalAbsent = attendance.filter(a => a.status === "Absent").length;

  // Unread = not in readMessages and not dismissed this session
  const unreadMessages = messages.filter(m => !readMessageIds.includes(m.id) && !dismissedMessages.includes(m.id));
  const readMessages = messages.filter(m => readMessageIds.includes(m.id) || dismissedMessages.includes(m.id));

  const handleDismiss = (messageId) => {
    store.markMessageRead(student.studentId, messageId);
    setDismissedMessages(prev => [...prev, messageId]);
  };

  // Growth alert indicator
  const growthAlerts = store.getStudentGrowthAlerts(student.studentId);
  const hasActiveAlert = growthAlerts.some(a => !a.verified);

  return (
    <div className="page">
      <header className="header">
        <div className="header-brand">
          <span style={{ fontSize: 28 }}>🎓</span>
          <span className="header-brand-text">Grow Sphere</span>
        </div>
        <div className="header-right">
          <LanguageSwitcher />
          <button className="theme-toggle" onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
          <button className="btn btn-outline btn-sm" onClick={() => { store.studentLogout(); navigate("/"); }}>
            🚪 {t("logout")}
          </button>
        </div>
      </header>

      <main className="container-sm" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Unread Message Notifications */}
          {unreadMessages.length > 0 && (
            <div>
              {unreadMessages.map(msg => (
                <div key={msg.id} className="card message-highlight-card animate-slide-down" style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div className="message-highlight-badge">🔔 {t("newMessage")}</div>
                    <button
                      onClick={() => handleDismiss(msg.id)}
                      style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "var(--text-muted)", padding: 4 }}
                      title={t("markRead")}
                    >✕</button>
                  </div>
                  <div className="msg-bubble msg-highlight">
                    <p className="msg-text">{msg.text}</p>
                    <p className="msg-date">{msg.from && `${t("from")}: ${msg.from} • `}{msg.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Profile */}
          <div className="card">
            <div className="section-header">
              <span style={{ fontSize: 20 }}>👤</span>
              <h2>{t("profileInfo")}</h2>
            </div>
            <div className="profile-grid">
              <p className="detail-row"><span className="detail-label">{t("name")}:</span><span className="detail-value">{student.name}</span></p>
              <p className="detail-row"><span className="detail-label">{t("studentId")}:</span><span className="detail-value">{student.studentId}</span></p>
              <p className="detail-row"><span className="detail-label">{t("parentPhone")}:</span><span className="detail-value">{student.parentPhone}</span></p>
              <p className="detail-row">
                <span className="detail-label">{t("healthStatus")}:</span>
                <span className="detail-value" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span className={`status-dot ${hasActiveAlert ? "status-dot-red" : "status-dot-green"}`} />
                  {hasActiveAlert ? t("growthAlert") : t("healthy")}
                </span>
              </p>
            </div>
          </div>

          {/* Attendance */}
          <div className="card">
            <div className="section-header">
              <span style={{ fontSize: 20 }}>📅</span>
              <h2>{t("attendanceSummary")}</h2>
            </div>
            <div className="stats-row">
              <span className="stat-present">{t("present")}: {totalPresent}</span>
              <span className="stat-absent">{t("absent")}: {totalAbsent}</span>
              <span className="stat-total">{t("total")}: {totalPresent + totalAbsent}</span>
            </div>
            {attendance.length > 0 ? (
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>{t("date")}</th><th>{t("status")}</th></tr></thead>
                  <tbody>
                    {attendance.map((a, i) => (
                      <tr key={i}>
                        <td>{a.date}</td>
                        <td className={a.status === "Present" ? "status-present" : "status-absent"}>{a.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="text-sm text-muted">{t("noAttendance")}</p>}
          </div>

          {/* Health */}
          <div className="card">
            <div className="section-header">
              <span style={{ fontSize: 20 }}>💓</span>
              <h2>{t("healthRecord")}</h2>
            </div>
            {health.length > 0 ? (
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>{t("month")}</th><th>{t("heightCm")}</th><th>{t("weightKg")}</th></tr></thead>
                  <tbody>
                    {health.map((h, i) => (
                      <tr key={i}><td>{h.month}</td><td>{h.height}</td><td>{h.weight}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="text-sm text-muted">{t("noHealth")}</p>}
          </div>

          {/* Read Messages */}
          <div className="card">
            <div className="section-header">
              <span style={{ fontSize: 20 }}>💬</span>
              <h2>{t("messages")}</h2>
            </div>
            {readMessages.length > 0 ? (
              <div>
                {readMessages.map((m, i) => (
                  <div key={m.id || i} className="msg-bubble">
                    <p className="msg-text">{m.text}</p>
                    <p className="msg-date">{m.from && `${m.from} • `}{m.date}</p>
                  </div>
                ))}
              </div>
            ) : (
              messages.length === 0 ? <p className="text-sm text-muted">{t("noMessages")}</p> : <p className="text-sm text-muted">{t("allMessagesRead")}</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
