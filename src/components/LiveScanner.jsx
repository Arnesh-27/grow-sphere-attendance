import { useState, useEffect, useRef } from "react";
import { store } from "../lib/store.js";
import { useToast } from "../context/ToastContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";

const LiveScanner = () => {
  const toast = useToast();
  const { t } = useLang();
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const scannerRef = useRef(null);

  const startScanner = async () => {
    setResult(null);
    setScanning(true);
    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (text) => {
          // Extract studentId from scanned text
          const studentId = text.trim();
          const student = store.getStudent(studentId);
          if (student) {
            const isNew = store.markAttendance(student.studentId);
            setResult({
              name: student.name,
              id: student.studentId,
              time: new Date().toLocaleTimeString(),
              alreadyMarked: !isNew,
            });
            if (isNew) toast.success(t("attendanceMarked") + " - " + student.name);
            else toast.info(t("alreadyMarked") + " - " + student.name);
          } else {
            toast.error("Student not found: " + studentId);
          }
          scanner.stop().catch(() => {});
          setScanning(false);
        },
        () => {}
      );
    } catch (err) {
      toast.error("Camera access denied or not available");
      setScanning(false);
    }
  };

  const stopScanner = () => {
    scannerRef.current?.stop().catch(() => {});
    setScanning(false);
  };

  useEffect(() => {
    return () => { scannerRef.current?.stop().catch(() => {}); };
  }, []);

  return (
    <div>
      <div className="section-header">
        <span style={{ fontSize: 20 }}>📷</span>
        <h2>{t("liveScanner")}</h2>
      </div>
      <div className="card">
        <div id="qr-reader" />
        {!scanning ? (
          <button className="btn btn-primary btn-full" onClick={startScanner}>📸 {t("startScanning")}</button>
        ) : (
          <button className="btn btn-outline btn-full" onClick={stopScanner}>⏹ {t("stopScanner")}</button>
        )}
        {result && (
          <div className="scan-result animate-scale-in">
            <div className="scan-result-header">
              <span style={{ fontSize: 18 }}>✅</span>
              <span>{result.alreadyMarked ? t("scanAlreadyMarked") : t("attendanceRecorded")}</span>
            </div>
            <p className="detail-row"><span className="detail-label">{t("studentName")}:</span><span className="detail-value">{result.name}</span></p>
            <p className="detail-row"><span className="detail-label">ID:</span><span className="detail-value">{result.id}</span></p>
            <p className="detail-row"><span className="detail-label">{t("time")}:</span><span className="detail-value">{result.time}</span></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveScanner;
