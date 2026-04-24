import { useState } from "react";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import { checkGrowthAlert } from "../lib/growthUtils.js";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const HealthRecordManager = ({ teacher }) => {
  const toast = useToast();
  const { t } = useLang();

  const allStudents = store.getStudents();
  const students = teacher
    ? allStudents.filter(s => s.center === teacher.center && s.district === teacher.district)
    : allStudents;

  const [selectedId, setSelectedId] = useState(students[0]?.studentId || "");
  const [month, setMonth] = useState(MONTHS[0]);
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [growthWarning, setGrowthWarning] = useState(null);
  const records = selectedId ? store.getStudentHealth(selectedId) : [];

  const handleSave = (e) => {
    e.preventDefault();
    if (!selectedId) { toast.error(t("selectStudent")); return; }
    store.addHealthRecord({ studentId: selectedId, month, height, weight });

    // Check growth alert
    const student = store.getStudent(selectedId);
    const alert = checkGrowthAlert(height, weight, student?.dob);
    if (alert) {
      setGrowthWarning(alert);
      const alertType = alert.alerts.length === 2 ? "both" : alert.alerts[0];
      store.addGrowthAlert({
        studentId: selectedId,
        alertType,
        month,
        height,
        weight,
        expectedMinHeight: alert.expectedMinHeight,
        expectedMinWeight: alert.expectedMinWeight,
        age: alert.age,
      });
      toast.error("⚠️ " + t("growthAlertDetected"));
    } else {
      setGrowthWarning(null);
      toast.success(t("healthSaved"));
    }

    setHeight(""); setWeight("");
  };

  // Check if student has active growth alert (for indicator dot)
  const hasActiveAlert = (studentId) => {
    const alerts = store.getStudentGrowthAlerts(studentId);
    return alerts.some(a => !a.verified);
  };

  return (
    <div>
      <div className="section-header">
        <span style={{ fontSize: 20 }}>💓</span>
        <h2>{t("healthRecord")}</h2>
      </div>
      <div className="card">
        {students.length === 0 ? (
          <p className="text-sm text-muted">{t("addStudentsFirst")}</p>
        ) : (
          <>
            <form onSubmit={handleSave}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">{t("selectStudent")}</label>
                  <div style={{ position: "relative" }}>
                    <select className="form-select" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
                      {students.map(s => (
                        <option key={s.studentId} value={s.studentId}>
                          {hasActiveAlert(s.studentId) ? "🔴 " : "🟢 "}{s.name} ({s.studentId})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">{t("month")}</label>
                  <select className="form-select" value={month} onChange={e => setMonth(e.target.value)}>
                    {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">{t("heightCm")}</label>
                  <input className="form-input" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 95" required />
                </div>
                <div className="form-group">
                  <label className="form-label">{t("weightKg")}</label>
                  <input className="form-input" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 14" required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary">💾 {t("save")}</button>
            </form>

            {/* Growth Warning */}
            {growthWarning && (
              <div className="growth-warning-box animate-fade-in">
                <p style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>⚠️ {t("growthAlert")}</p>
                <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>{t("growthAlertMsg")}</p>
                <div style={{ marginTop: 8, fontSize: 13 }}>
                  {growthWarning.alerts.includes("height") && (
                    <p>📏 {t("heightCm")}: {growthWarning.actualHeight} cm ({t("expected")}: ≥{growthWarning.expectedMinHeight} cm)</p>
                  )}
                  {growthWarning.alerts.includes("weight") && (
                    <p>⚖️ {t("weightKg")}: {growthWarning.actualWeight} kg ({t("expected")}: ≥{growthWarning.expectedMinWeight} kg)</p>
                  )}
                </div>
              </div>
            )}

            {records.length > 0 && (
              <div className="table-wrap" style={{ marginTop: 20 }}>
                <table className="table">
                  <thead><tr><th>{t("month")}</th><th>{t("heightCm")}</th><th>{t("weightKg")}</th></tr></thead>
                  <tbody>
                    {records.map((r, i) => <tr key={i}><td>{r.month}</td><td>{r.height}</td><td>{r.weight}</td></tr>)}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HealthRecordManager;
