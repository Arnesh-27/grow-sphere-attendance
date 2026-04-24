import { useState } from "react";
import { store } from "../lib/store.js";
import { useLang } from "../context/LanguageContext.jsx";

const Records = ({ teacher }) => {
  const { t } = useLang();

  const allStudents = store.getStudents();
  const students = teacher
    ? allStudents.filter(s => s.center === teacher.center && s.district === teacher.district)
    : allStudents;

  const [selectedId, setSelectedId] = useState(null);
  const student = selectedId ? store.getStudent(selectedId) : null;
  const attendance = selectedId ? store.getStudentAttendance(selectedId) : [];
  const health = selectedId ? store.getStudentHealth(selectedId) : [];
  const totalPresent = attendance.filter(a => a.status === "Present").length;
  const totalAbsent = attendance.filter(a => a.status === "Absent").length;

  // Growth alert indicator
  const hasActiveAlert = (studentId) => {
    const alerts = store.getStudentGrowthAlerts(studentId);
    return alerts.some(a => !a.verified);
  };

  return (
    <div>
      <div className="section-header">
        <span style={{ fontSize: 20 }}>📋</span>
        <h2>{t("records")}</h2>
      </div>
      <div className="card">
        {!selectedId ? (
          students.length > 0 ? (
            <div>
              {students.map(s => (
                <button key={s.studentId} className="student-list-item" onClick={() => setSelectedId(s.studentId)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span className={`status-dot ${hasActiveAlert(s.studentId) ? "status-dot-red" : "status-dot-green"}`} />
                    <div>
                      <p className="student-list-name">{s.name}</p>
                      <p className="student-list-id">{s.studentId}</p>
                    </div>
                  </div>
                  <span style={{ color: "var(--text-muted)" }}>▶</span>
                </button>
              ))}
            </div>
          ) : <p className="text-sm text-muted">{t("noData")}</p>
        ) : (
          <div className="animate-fade-in">
            <button className="back-link" onClick={() => setSelectedId(null)}>← {t("back")}</button>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text)", display: "flex", alignItems: "center", gap: 8 }}>
              <span className={`status-dot ${hasActiveAlert(selectedId) ? "status-dot-red" : "status-dot-green"}`} />
              {student?.name} ({selectedId})
            </h3>

            <div style={{ marginBottom: 24 }}>
              <h4 style={{ fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>{t("attendanceSummary")}</h4>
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

            <div>
              <h4 style={{ fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>{t("healthRecord")}</h4>
              {health.length > 0 ? (
                <div className="table-wrap">
                  <table className="table">
                    <thead><tr><th>{t("month")}</th><th>{t("heightCm")}</th><th>{t("weightKg")}</th></tr></thead>
                    <tbody>
                      {health.map((h, i) => <tr key={i}><td>{h.month}</td><td>{h.height}</td><td>{h.weight}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              ) : <p className="text-sm text-muted">{t("noHealth")}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Records;
