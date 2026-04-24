import { useState } from "react";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";

const GrowthAlerts = () => {
  const toast = useToast();
  const { t } = useLang();
  const alerts = store.getGrowthAlerts();
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [verifyForm, setVerifyForm] = useState({ notes: "", action: "", followUpDate: "" });

  const unverified = alerts.filter(a => !a.verified);
  const verified = alerts.filter(a => a.verified);

  const handleVerify = (e) => {
    e.preventDefault();
    if (!selectedAlert) return;
    store.verifyGrowthAlert(selectedAlert.id, verifyForm);
    setSelectedAlert(null);
    setVerifyForm({ notes: "", action: "", followUpDate: "" });
    toast.success(t("alertVerified"));
  };

  return (
    <div>
      <div className="section-header">
        <span style={{ fontSize: 20 }}>⚠️</span>
        <h2>{t("growthAlerts")}</h2>
      </div>

      {alerts.length === 0 ? (
        <div className="card">
          <p className="text-sm text-muted">{t("noAlerts")}</p>
        </div>
      ) : (
        <>
          {/* Unverified Alerts */}
          {unverified.length > 0 && (
            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--danger)", marginBottom: 16 }}>
                🔴 {t("pendingAlerts")} ({unverified.length})
              </h3>
              {unverified.map(a => {
                const student = store.getStudent(a.studentId);
                return (
                  <div key={a.id} className="growth-alert-item alert-unverified">
                    <div>
                      <p style={{ fontWeight: 700, fontSize: 14 }}>{student?.name || a.studentId}</p>
                      <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                        {a.alertType === "height" && t("heightBelow")}
                        {a.alertType === "weight" && t("weightBelow")}
                        {a.alertType === "both" && t("heightWeightBelow")}
                      </p>
                      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
                        {t("recorded")}: {new Date(a.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => setSelectedAlert(a)}>
                      ✅ {t("verifyAlert")}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Verification Modal */}
          {selectedAlert && (
            <div className="modal-overlay" onClick={() => setSelectedAlert(null)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>{t("verifyGrowthAlert")}</h3>
                  <button className="modal-close" onClick={() => setSelectedAlert(null)}>✕</button>
                </div>
                <form onSubmit={handleVerify}>
                  <div className="form-group">
                    <label className="form-label">{t("observationNotes")}</label>
                    <textarea className="form-textarea" value={verifyForm.notes} onChange={e => setVerifyForm({ ...verifyForm, notes: e.target.value })} placeholder={t("observationPlaceholder")} maxLength={500} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t("suggestedAction")}</label>
                    <input className="form-input" value={verifyForm.action} onChange={e => setVerifyForm({ ...verifyForm, action: e.target.value })} placeholder={t("actionPlaceholder")} maxLength={200} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t("followUpDate")}</label>
                    <input className="form-input" type="date" value={verifyForm.followUpDate} onChange={e => setVerifyForm({ ...verifyForm, followUpDate: e.target.value })} required />
                  </div>
                  <button type="submit" className="btn btn-primary">✅ {t("confirmVerification")}</button>
                </form>
              </div>
            </div>
          )}

          {/* Verified Alerts */}
          {verified.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--success)", marginBottom: 16 }}>
                ✅ {t("verifiedAlerts")} ({verified.length})
              </h3>
              {verified.map(a => {
                const student = store.getStudent(a.studentId);
                return (
                  <div key={a.id} className="growth-alert-item alert-verified">
                    <div>
                      <p style={{ fontWeight: 700, fontSize: 14 }}>{student?.name || a.studentId}</p>
                      <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>{a.verification?.notes}</p>
                      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{t("action")}: {a.verification?.action}</p>
                      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{t("followUp")}: {a.verification?.followUpDate}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GrowthAlerts;
