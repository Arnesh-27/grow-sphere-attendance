import { useState } from "react";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";

const ManualAttendance = ({ teacher }) => {
  const toast = useToast();
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  const allStudents = store.getStudents();
  const students = teacher
    ? allStudents.filter(s => s.center === teacher.center && s.district === teacher.district)
    : allStudents;

  const filtered = query.trim()
    ? students.filter(
        (s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.studentId.toLowerCase().includes(query.toLowerCase())
      )
    : students;

  const markStatus = (studentId, status) => {
    const attendance = store.getAttendance();
    const exists = attendance.find(
      (a) => a.studentId === studentId && a.date === selectedDate
    );
    if (exists) {
      toast.info(t("alreadyMarked"));
      return;
    }
    const list = store.getAttendance();
    list.push({
      studentId,
      date: selectedDate,
      status,
      time: new Date().toLocaleTimeString(),
    });
    localStorage.setItem("gs_attendance", JSON.stringify(list));
    toast.success(t("attendanceMarked") + " - " + status);
  };

  return (
    <div>
      <div className="section-header">
        <span style={{ fontSize: 20 }}>✋</span>
        <h2>{t("manualAttendance")}</h2>
      </div>
      <div className="card">
        {students.length === 0 ? (
          <p className="text-sm text-muted">{t("addStudentsFirst")}</p>
        ) : (
          <>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">{t("searchStudent")}</label>
                <input
                  className="form-input"
                  placeholder={t("searchStudent")}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t("date")}</label>
                <input
                  className="form-input"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>
            <div className="manual-attendance-list">
              {filtered.map((s) => (
                <div key={s.studentId} className="manual-attendance-item">
                  <div>
                    <p className="student-list-name">{s.name}</p>
                    <p className="student-list-id">{s.studentId}</p>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => markStatus(s.studentId, "Present")}
                    >
                      ✅ {t("markPresent")}
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => markStatus(s.studentId, "Absent")}
                    >
                      ❌ {t("markAbsent")}
                    </button>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-sm text-muted">{t("noData")}</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ManualAttendance;
