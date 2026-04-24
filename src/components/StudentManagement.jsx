import { useState, useCallback } from "react";
import { store } from "../lib/store.js";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import { useToast } from "../context/ToastContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import { getDistrictNames } from "../lib/districtData.js";

const StudentManagement = ({ teacher }) => {
  const toast = useToast();
  const { t } = useLang();
  const districts = getDistrictNames();

  const getFilteredStudents = () => {
    const all = store.getStudents();
    return teacher ? all.filter(s => s.center === teacher.center && s.district === teacher.district) : all;
  };

  const [students, setStudents] = useState(getFilteredStudents());
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [editStudent, setEditStudent] = useState(null);

  const defaultForm = teacher
    ? { name: "", studentId: "", parentPhone: "", address: "", dob: "", password: "", center: teacher.center, district: teacher.district }
    : { name: "", studentId: "", parentPhone: "", address: "", dob: "", password: "", center: "", district: "" };

  const [form, setForm] = useState(defaultForm);
  const [editForm, setEditForm] = useState(defaultForm);

  const refreshStudents = () => setStudents(getFilteredStudents());

  const handleAdd = (e) => {
    e.preventDefault();
    if (store.getStudent(form.studentId)) { toast.error(t("idExists")); return; }
    store.addStudent(form);
    refreshStudents();
    setForm(defaultForm);
    setShowForm(false);
    toast.success(t("studentAdded"));
  };

  const handleEdit = (student) => { setEditStudent(student); setEditForm({ ...student }); };

  const handleEditSave = (e) => {
    e.preventDefault();
    const originalId = editStudent.studentId;
    if (editForm.studentId !== originalId && store.getStudent(editForm.studentId)) { toast.error(t("idExists")); return; }
    if (editForm.studentId !== originalId) { store.deleteStudent(originalId); store.addStudent(editForm); }
    else { store.updateStudent(originalId, editForm); }
    refreshStudents();
    setEditStudent(null);
    toast.success(t("studentUpdated"));
  };

  const handleDelete = (studentId) => {
    if (window.confirm(t("deleteConfirm"))) {
      store.deleteStudent(studentId);
      refreshStudents();
      setSelected(null);
      setEditStudent(null);
      toast.success(t("studentDeleted"));
    }
  };

  const downloadQR = useCallback((studentId, studentName) => {
    const canvas = document.createElement("canvas");
    const size = 400;
    const padding = 40;
    const totalSize = size + padding * 2;
    canvas.width = totalSize;
    canvas.height = totalSize;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, totalSize, totalSize);
    const qrCanvas = document.getElementById("qr-download-" + studentId);
    if (!qrCanvas) return;
    ctx.drawImage(qrCanvas, padding, padding, size, size);
    ctx.fillStyle = "#333333";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";
    ctx.fillText(studentName + " (" + studentId + ")", totalSize / 2, totalSize - 10);
    const url = canvas.toDataURL("image/png", 1.0);
    const a = document.createElement("a");
    a.href = url;
    a.download = `QR_${studentName}_${studentId}.png`;
    a.click();
  }, []);

  // Growth alert indicator
  const hasActiveAlert = (studentId) => {
    const alerts = store.getStudentGrowthAlerts(studentId);
    return alerts.some(a => !a.verified);
  };

  const renderForm = (f, setF, onSubmit, submitLabel) => (
    <form onSubmit={onSubmit}>
      <div className="form-grid">
        <div className="form-group"><label className="form-label">{t("studentName")}</label><input className="form-input" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} maxLength={100} required /></div>
        <div className="form-group"><label className="form-label">{t("studentId")}</label><input className="form-input" value={f.studentId} onChange={e => setF({ ...f, studentId: e.target.value })} placeholder="e.g. GS-STU-1001" maxLength={20} required /></div>
        <div className="form-group"><label className="form-label">{t("parentPhone")}</label><input className="form-input" value={f.parentPhone} onChange={e => setF({ ...f, parentPhone: e.target.value.replace(/[^0-9]/g, "").slice(0, 15) })} maxLength={15} required /></div>
        <div className="form-group"><label className="form-label">{t("address")}</label><input className="form-input" value={f.address} onChange={e => setF({ ...f, address: e.target.value })} maxLength={200} required /></div>
        <div className="form-group"><label className="form-label">{t("dob")}</label><input className="form-input" type="date" value={f.dob} onChange={e => setF({ ...f, dob: e.target.value })} required /></div>
        <div className="form-group"><label className="form-label">{t("password")}</label><input className="form-input" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} maxLength={50} required /></div>
        {!teacher && (
          <>
            <div className="form-group"><label className="form-label">{t("district")}</label>
              <select className="form-select" value={f.district} onChange={e => setF({ ...f, district: e.target.value })}>
                <option value="">{t("selectDistrict")}</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">{t("anganwadiCenter") || t("center")}</label><input className="form-input" value={f.center} onChange={e => setF({ ...f, center: e.target.value })} placeholder={t("centerPlaceholder")} maxLength={100} /></div>
          </>
        )}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button type="submit" className="btn btn-primary">💾 {submitLabel}</button>
        <button type="button" className="btn btn-outline" onClick={() => { setShowForm(false); setEditStudent(null); }}>{t("cancel")}</button>
      </div>
    </form>
  );

  return (
    <div>
      <div className="section-header">
        <span style={{ fontSize: 20 }}>👥</span>
        <h2>{t("studentMgmt")}</h2>
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t("studentDetails")}</h3>
              <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="qr-center">
              <div style={{ textAlign: "center" }}>
                <QRCodeSVG value={selected.studentId} size={120} level="H" />
                <div style={{ display: "none" }}>
                  <QRCodeCanvas id={"qr-download-" + selected.studentId} value={selected.studentId} size={300} level="H" />
                </div>
                <div style={{ marginTop: 8 }}>
                  <button className="qr-download-btn" onClick={() => downloadQR(selected.studentId, selected.name)}>
                    ⬇ {t("downloadQR")}
                  </button>
                </div>
              </div>
            </div>
            <div>
              <p className="detail-row">
                <span className="detail-label">{t("status")}:</span>
                <span className="detail-value" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span className={`status-dot ${hasActiveAlert(selected.studentId) ? "status-dot-red" : "status-dot-green"}`} />
                  {hasActiveAlert(selected.studentId) ? t("growthAlert") : t("healthy")}
                </span>
              </p>
              <p className="detail-row"><span className="detail-label">{t("name")}:</span><span className="detail-value">{selected.name}</span></p>
              <p className="detail-row"><span className="detail-label">{t("studentId")}:</span><span className="detail-value">{selected.studentId}</span></p>
              <p className="detail-row"><span className="detail-label">{t("parentPhone")}:</span><span className="detail-value">{selected.parentPhone}</span></p>
              <p className="detail-row"><span className="detail-label">{t("address")}:</span><span className="detail-value">{selected.address}</span></p>
              <p className="detail-row"><span className="detail-label">{t("dob")}:</span><span className="detail-value">{selected.dob}</span></p>
              {selected.district && <p className="detail-row"><span className="detail-label">{t("district")}:</span><span className="detail-value">{selected.district}</span></p>}
              {selected.center && <p className="detail-row"><span className="detail-label">{t("center")}:</span><span className="detail-value">{selected.center}</span></p>}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => { setSelected(null); handleEdit(selected); }}>✏️ {t("edit")}</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(selected.studentId)}>🗑 {t("delete")}</button>
            </div>
          </div>
        </div>
      )}

      {editStudent && (
        <div className="modal-overlay" onClick={() => setEditStudent(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t("editStudent")}</h3>
              <button className="modal-close" onClick={() => setEditStudent(null)}>✕</button>
            </div>
            {renderForm(editForm, setEditForm, handleEditSave, t("saveChanges"))}
          </div>
        </div>
      )}

      <div className="card">
        {!showForm ? (
          <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ marginBottom: 16 }}>
            ➕ {t("addStudent")}
          </button>
        ) : (
          <div className="edit-form-bg animate-fade-in">
            {renderForm(form, setForm, handleAdd, t("save"))}
          </div>
        )}

        {students.length > 0 ? (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>{t("status")}</th>
                  <th>{t("name")}</th>
                  <th>{t("studentId")}</th>
                  <th>{t("parentPhone")}</th>
                  <th>{t("qrCode")}</th>
                  <th>{t("actions")}</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.studentId}>
                    <td>
                      <span className={`status-dot ${hasActiveAlert(s.studentId) ? "status-dot-red" : "status-dot-green"}`} />
                    </td>
                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                    <td>{s.studentId}</td>
                    <td>{s.parentPhone}</td>
                    <td>
                      <QRCodeSVG value={s.studentId} size={32} level="H" />
                      <div style={{ display: "none" }}>
                        <QRCodeCanvas id={"qr-download-" + s.studentId} value={s.studentId} size={300} level="H" />
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <button className="btn btn-outline btn-sm" onClick={() => setSelected(s)}>👁 {t("view")}</button>
                        <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(s)}>✏️ {t("edit")}</button>
                        <button className="qr-download-btn" onClick={() => downloadQR(s.studentId, s.name)}>⬇ QR</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="text-sm text-muted">{t("noData")}</p>}
      </div>
    </div>
  );
};

export default StudentManagement;
