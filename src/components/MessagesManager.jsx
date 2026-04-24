import { useState } from "react";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";

const MessagesManager = ({ teacher }) => {
  const toast = useToast();
  const { t } = useLang();

  const allStudents = store.getStudents();
  const students = teacher
    ? allStudents.filter(s => s.center === teacher.center && s.district === teacher.district)
    : allStudents;

  const [mode, setMode] = useState("all");
  const [selectedIds, setSelectedIds] = useState([]);
  const [text, setText] = useState("");

  const toggleStudent = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) { toast.error(t("enterMessage")); return; }
    let to;
    if (mode === "all") to = students.map(s => s.studentId);
    else if (mode === "one" && selectedIds.length === 1) to = selectedIds;
    else if (mode === "multiple" && selectedIds.length > 0) to = selectedIds;
    else { toast.error(t("selectStudents")); return; }

    store.addMessage({
      id: Date.now().toString(),
      to,
      text,
      date: new Date().toLocaleDateString(),
      from: teacher ? teacher.name : "Admin",
    });
    setText("");
    setSelectedIds([]);
    toast.success(t("messageSent"));
  };

  return (
    <div>
      <div className="section-header">
        <span style={{ fontSize: 20 }}>💬</span>
        <h2>{t("messages")}</h2>
      </div>
      <div className="card">
        {students.length === 0 ? (
          <p className="text-sm text-muted">{t("addStudentsFirst")}</p>
        ) : (
          <form onSubmit={handleSend}>
            <div className="form-group">
              <label className="form-label">{t("sendTo")}</label>
              <div className="mode-tabs">
                {["all", "one", "multiple"].map(m => (
                  <button key={m} type="button" className={`mode-tab ${mode === m ? "active" : ""}`}
                    onClick={() => { setMode(m); setSelectedIds([]); }}>
                    {m === "all" ? t("allStudents") : m === "one" ? t("oneStudent") : t("multiple")}
                  </button>
                ))}
              </div>
            </div>
            {mode !== "all" && (
              <div className="form-group">
                <div className="selection-list">
                  {students.map(s => (
                    <label key={s.studentId} className="selection-item">
                      <input
                        type={mode === "one" ? "radio" : "checkbox"}
                        name="student"
                        checked={selectedIds.includes(s.studentId)}
                        onChange={() => {
                          if (mode === "one") setSelectedIds([s.studentId]);
                          else toggleStudent(s.studentId);
                        }}
                      />
                      {s.name} ({s.studentId})
                    </label>
                  ))}
                </div>
              </div>
            )}
            <div className="form-group">
              <label className="form-label">{t("messageText")}</label>
              <textarea className="form-textarea" value={text} onChange={e => setText(e.target.value)}
                placeholder={t("typePlaceholder")} required />
            </div>
            <button type="submit" className="btn btn-primary">📤 {t("send")}</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default MessagesManager;
