import { createContext, useContext, useState } from "react";

const translations = {
  en: {
    // Common
    login: "Login",
    logout: "Logout",
    dashboard: "Dashboard",
    back: "Back to Dashboard",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    search: "Search",
    send: "Send",
    welcome: "Welcome",
    noData: "No data yet.",
    register: "Register",
    from: "From",
    healthy: "Healthy",
    healthStatus: "Health Status",
    markRead: "Mark as read",
    allMessagesRead: "No new messages.",

    // Landing
    heroTitle: "Grow Sphere",
    heroDesc: "Anganwadi Child Monitoring System — Tamil Nadu ICDS",
    govtSubtitle: "Government of Tamil Nadu — ICDS Programme",
    studentPortal: "Student Portal",
    studentPortalDesc: "View records & messages",
    teacherPortal: "Teacher Portal",
    teacherPortalDesc: "Anganwadi teacher access",

    // Student Login
    studentLogin: "Student Login",
    studentId: "Student ID",
    password: "Password",
    invalidStudent: "Invalid Student ID or Password",

    // Teacher
    teacherLogin: "Teacher Login",
    teacherRegister: "Teacher Registration",
    teacherName: "Teacher Name",
    teacherId: "Teacher ID",
    phone: "Phone Number",
    phoneOrPassword: "Phone Number or Password",
    phoneOrPasswordPlaceholder: "Enter phone or password",
    createPassword: "Create a password (min 6 chars)",
    passwordTooShort: "Password must be at least 6 characters",
    anganwadiCenter: "Anganwadi Center",
    centerPlaceholder: "e.g. Othakadai Anganwadi",
    invalidTeacher: "Invalid Teacher ID or credentials",
    teacherRegistered: "Teacher registered successfully!",
    registrationSuccess: "Registration Successful!",
    saveTeacherId: "Please save your Teacher ID for login.",
    goToLogin: "Go to Login",
    alreadyRegistered: "Already registered?",
    loginHere: "Login here",
    newTeacher: "New teacher?",
    registerHere: "Register here",
    invalidPhone: "Please enter a valid phone number",
    teacherDashboard: "Teacher Dashboard",
    myStudents: "My Students",
    totalStudents: "Total Students",
    presentToday: "Present Today",
    centresInDistrict: "Centres in District",
    noStudentsInCenter: "No students assigned to your center yet.",
    district: "District",
    selectDistrict: "Select District",

    // Dashboard features
    liveScanner: "Scan Attendance",
    liveScannerDesc: "Scan QR to mark attendance",
    studentMgmt: "Students",
    studentMgmtDesc: "Add & manage students",
    healthRecord: "Health Records",
    healthRecordDesc: "Track height & weight",
    records: "Attendance History",
    recordsDesc: "View attendance & health",
    messages: "Messages",
    messagesDesc: "Send announcements",
    manualAttendance: "Manual Attendance",
    manualAttendanceDesc: "Mark without QR card",
    growthAlerts: "Growth Alerts",
    growthAlertsDesc: "Child nutrition monitoring",
    beneficiaries: "Beneficiaries",

    // Student Management
    addStudent: "Add Student",
    studentName: "Student Name",
    parentPhone: "Parent Phone",
    address: "Address",
    dob: "Date of Birth",
    center: "Center",
    studentDetails: "Student Details",
    editStudent: "Edit Student",
    saveChanges: "Save Changes",
    downloadQR: "Download QR",
    qrCode: "QR Code",
    actions: "Actions",
    deleteConfirm: "Are you sure you want to delete this student?",
    studentAdded: "Student added successfully",
    studentUpdated: "Student updated successfully",
    studentDeleted: "Student deleted",
    idExists: "Student ID already exists",

    // Attendance
    attendance: "Attendance",
    attendanceSummary: "Attendance Summary",
    present: "Present",
    absent: "Absent",
    total: "Total",
    date: "Date",
    time: "Time",
    status: "Status",
    markPresent: "Mark Present",
    markAbsent: "Mark Absent",
    attendanceMarked: "Attendance marked",
    alreadyMarked: "Already marked today",
    searchStudent: "Search by name or ID...",
    startScanning: "Start Scanning",
    stopScanner: "Stop Scanner",
    attendanceRecorded: "Attendance Marked!",
    scanAlreadyMarked: "Already Marked",

    // Health
    selectStudent: "Select Student",
    month: "Month",
    heightCm: "Height (cm)",
    weightKg: "Weight (kg)",
    healthSaved: "Health record saved",
    growthAlert: "Growth Alert",
    growthAlertMsg: "Student may need nutritional monitoring.",
    growthAlertDetected: "Growth alert detected!",
    expected: "Expected min",

    // Growth Alerts
    pendingAlerts: "Pending Alerts",
    verifiedAlerts: "Verified Alerts",
    verifyAlert: "Verify Alert",
    verifyGrowthAlert: "Verify Growth Alert",
    alertVerified: "Alert verified successfully",
    noAlerts: "No growth alerts recorded.",
    observationNotes: "Observation Notes",
    observationPlaceholder: "e.g. Child appears underweight",
    suggestedAction: "Suggested Action",
    actionPlaceholder: "e.g. Nutrition monitoring program",
    followUpDate: "Follow-up Date",
    confirmVerification: "Confirm Verification",
    heightBelow: "Height below healthy range",
    weightBelow: "Weight below healthy range",
    heightWeightBelow: "Height & weight below healthy range",
    recorded: "Recorded",
    action: "Action",
    followUp: "Follow-up",
    pendingGrowthAlerts: "pending growth alert(s) — click to review",

    // Messages
    sendTo: "Send to",
    allStudents: "All Students",
    oneStudent: "One Student",
    multiple: "Multiple",
    messageText: "Message",
    typePlaceholder: "Type your announcement...",
    messageSent: "Message sent!",
    enterMessage: "Enter a message",
    selectStudents: "Select student(s)",
    addStudentsFirst: "Add students first.",
    noMessages: "No messages yet.",
    noAttendance: "No attendance records yet.",
    noHealth: "No health records yet.",

    // Student Dashboard
    profileInfo: "Profile Information",
    name: "Name",
    newMessage: "New Message",
    latestMessage: "Latest Message",

    // Not Found
    pageNotFound: "Page Not Found",
    goHome: "Go Home",
  },
  ta: {
    // Common
    login: "உள்நுழை",
    logout: "வெளியேறு",
    dashboard: "டாஷ்போர்டு",
    back: "டாஷ்போர்டுக்கு திரும்பு",
    save: "சேமி",
    cancel: "ரத்து",
    delete: "நீக்கு",
    edit: "திருத்து",
    view: "காண்க",
    search: "தேடு",
    send: "அனுப்பு",
    welcome: "வரவேற்கிறோம்",
    noData: "தரவு இல்லை.",
    register: "பதிவு செய்",
    from: "அனுப்பியவர்",
    healthy: "ஆரோக்கியம்",
    healthStatus: "ஆரோக்கிய நிலை",
    markRead: "படித்ததாக குறி",
    allMessagesRead: "புதிய செய்திகள் இல்லை.",

    // Landing
    heroTitle: "Grow Sphere",
    heroDesc: "அங்கன்வாடி குழந்தை கண்காணிப்பு அமைப்பு — தமிழ்நாடு ICDS",
    govtSubtitle: "தமிழ்நாடு அரசு — ICDS திட்டம்",
    studentPortal: "மாணவர் போர்ட்டல்",
    studentPortalDesc: "பதிவுகள் & செய்திகளைக் காணவும்",
    teacherPortal: "ஆசிரியர் போர்ட்டல்",
    teacherPortalDesc: "அங்கன்வாடி ஆசிரியர் அணுகல்",

    // Student Login
    studentLogin: "மாணவர் உள்நுழைவு",
    studentId: "மாணவர் ஐடி",
    password: "கடவுச்சொல்",
    invalidStudent: "தவறான மாணவர் ஐடி அல்லது கடவுச்சொல்",

    // Teacher
    teacherLogin: "ஆசிரியர் உள்நுழைவு",
    teacherRegister: "ஆசிரியர் பதிவு",
    teacherName: "ஆசிரியர் பெயர்",
    teacherId: "ஆசிரியர் ஐடி",
    phone: "தொலைபேசி எண்",
    phoneOrPassword: "தொலைபேசி எண் அல்லது கடவுச்சொல்",
    phoneOrPasswordPlaceholder: "தொலைபேசி அல்லது கடவுச்சொல் உள்ளிடவும்",
    createPassword: "கடவுச்சொல் உருவாக்கவும் (குறைந்தது 6 எழுத்துக்கள்)",
    passwordTooShort: "கடவுச்சொல் குறைந்தது 6 எழுத்துக்கள் இருக்க வேண்டும்",
    anganwadiCenter: "அங்கன்வாடி மையம்",
    centerPlaceholder: "எ.கா. ஒதக்கடை அங்கன்வாடி",
    invalidTeacher: "தவறான ஆசிரியர் ஐடி அல்லது சான்றுகள்",
    teacherRegistered: "ஆசிரியர் வெற்றிகரமாக பதிவு செய்யப்பட்டார்!",
    registrationSuccess: "பதிவு வெற்றி!",
    saveTeacherId: "உள்நுழைவுக்கு உங்கள் ஆசிரியர் ஐடியை சேமிக்கவும்.",
    goToLogin: "உள்நுழைவுக்குச் செல்",
    alreadyRegistered: "ஏற்கனவே பதிவு செய்தீர்களா?",
    loginHere: "இங்கே உள்நுழையவும்",
    newTeacher: "புதிய ஆசிரியரா?",
    registerHere: "இங்கே பதிவு செய்யவும்",
    invalidPhone: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்",
    teacherDashboard: "ஆசிரியர் டாஷ்போர்டு",
    myStudents: "எனது மாணவர்கள்",
    totalStudents: "மொத்த மாணவர்கள்",
    presentToday: "இன்று வருகை",
    centresInDistrict: "மாவட்ட மையங்கள்",
    noStudentsInCenter: "உங்கள் மையத்தில் மாணவர்கள் இல்லை.",
    district: "மாவட்டம்",
    selectDistrict: "மாவட்டம் தேர்வு",

    // Dashboard features
    liveScanner: "வருகை ஸ்கேன்",
    liveScannerDesc: "QR ஸ்கேன் செய்து வருகை பதிவு",
    studentMgmt: "மாணவர்கள்",
    studentMgmtDesc: "மாணவர்களை சேர்க்க & நிர்வகிக்க",
    healthRecord: "ஆரோக்கிய பதிவுகள்",
    healthRecordDesc: "உயரம் & எடை கண்காணிப்பு",
    records: "வருகை வரலாறு",
    recordsDesc: "வருகை & ஆரோக்கியம் காண்க",
    messages: "செய்திகள்",
    messagesDesc: "அறிவிப்புகள் அனுப்பு",
    manualAttendance: "கைமுறை வருகை",
    manualAttendanceDesc: "QR இல்லாமல் பதிவு",
    growthAlerts: "வளர்ச்சி எச்சரிக்கைகள்",
    growthAlertsDesc: "குழந்தை ஊட்டச்சத்து கண்காணிப்பு",
    beneficiaries: "பயனாளர்கள்",

    // Student Management
    addStudent: "மாணவர் சேர்",
    studentName: "மாணவர் பெயர்",
    parentPhone: "பெற்றோர் தொலைபேசி",
    address: "முகவரி",
    dob: "பிறந்த தேதி",
    center: "மையம்",
    studentDetails: "மாணவர் விவரங்கள்",
    editStudent: "மாணவர் திருத்து",
    saveChanges: "மாற்றங்களை சேமி",
    downloadQR: "QR பதிவிறக்கம்",
    qrCode: "QR குறியீடு",
    actions: "செயல்கள்",
    deleteConfirm: "இந்த மாணவரை நீக்க விரும்புகிறீர்களா?",
    studentAdded: "மாணவர் வெற்றிகரமாக சேர்க்கப்பட்டார்",
    studentUpdated: "மாணவர் வெற்றிகரமாக புதுப்பிக்கப்பட்டார்",
    studentDeleted: "மாணவர் நீக்கப்பட்டார்",
    idExists: "மாணவர் ஐடி ஏற்கனவே உள்ளது",

    // Attendance
    attendance: "வருகை",
    attendanceSummary: "வருகை சுருக்கம்",
    present: "வருகை",
    absent: "இல்லை",
    total: "மொத்தம்",
    date: "தேதி",
    time: "நேரம்",
    status: "நிலை",
    markPresent: "வருகை பதிவு",
    markAbsent: "இல்லை பதிவு",
    attendanceMarked: "வருகை பதிவு செய்யப்பட்டது",
    alreadyMarked: "இன்று ஏற்கனவே பதிவு செய்யப்பட்டது",
    searchStudent: "பெயர் அல்லது ஐடியில் தேடு...",
    startScanning: "ஸ்கேன் தொடங்கு",
    stopScanner: "ஸ்கேனர் நிறுத்து",
    attendanceRecorded: "வருகை பதிவு செய்யப்பட்டது!",
    scanAlreadyMarked: "ஏற்கனவே பதிவு",

    // Health
    selectStudent: "மாணவர் தேர்வு",
    month: "மாதம்",
    heightCm: "உயரம் (செமீ)",
    weightKg: "எடை (கிகி)",
    healthSaved: "ஆரோக்கிய பதிவு சேமிக்கப்பட்டது",
    growthAlert: "வளர்ச்சி எச்சரிக்கை",
    growthAlertMsg: "மாணவருக்கு ஊட்டச்சத்து கண்காணிப்பு தேவைப்படலாம்.",
    growthAlertDetected: "வளர்ச்சி எச்சரிக்கை கண்டறியப்பட்டது!",
    expected: "எதிர்பார்க்கப்படும் குறைந்தபட்சம்",

    // Growth Alerts
    pendingAlerts: "நிலுவை எச்சரிக்கைகள்",
    verifiedAlerts: "சரிபார்க்கப்பட்ட எச்சரிக்கைகள்",
    verifyAlert: "எச்சரிக்கையை சரிபார்",
    verifyGrowthAlert: "வளர்ச்சி எச்சரிக்கையை சரிபார்",
    alertVerified: "எச்சரிக்கை வெற்றிகரமாக சரிபார்க்கப்பட்டது",
    noAlerts: "வளர்ச்சி எச்சரிக்கைகள் பதிவு செய்யப்படவில்லை.",
    observationNotes: "கவனிப்பு குறிப்புகள்",
    observationPlaceholder: "எ.கா. குழந்தை எடை குறைவாக தெரிகிறது",
    suggestedAction: "பரிந்துரைக்கப்பட்ட நடவடிக்கை",
    actionPlaceholder: "எ.கா. ஊட்டச்சத்து கண்காணிப்பு திட்டம்",
    followUpDate: "பின்தொடர் தேதி",
    confirmVerification: "சரிபார்ப்பை உறுதிப்படுத்து",
    heightBelow: "உயரம் ஆரோக்கிய வரம்புக்கு கீழே",
    weightBelow: "எடை ஆரோக்கிய வரம்புக்கு கீழே",
    heightWeightBelow: "உயரம் & எடை ஆரோக்கிய வரம்புக்கு கீழே",
    recorded: "பதிவு",
    action: "நடவடிக்கை",
    followUp: "பின்தொடர்",
    pendingGrowthAlerts: "நிலுவை வளர்ச்சி எச்சரிக்கை(கள்) — மதிப்பாய்வு செய்ய கிளிக் செய்யவும்",

    // Messages
    sendTo: "அனுப்பு",
    allStudents: "அனைத்து மாணவர்கள்",
    oneStudent: "ஒரு மாணவர்",
    multiple: "பலர்",
    messageText: "செய்தி",
    typePlaceholder: "உங்கள் அறிவிப்பை தட்டச்சு செய்யவும்...",
    messageSent: "செய்தி அனுப்பப்பட்டது!",
    enterMessage: "செய்தியை உள்ளிடவும்",
    selectStudents: "மாணவர்(களை) தேர்வு செய்யவும்",
    addStudentsFirst: "முதலில் மாணவர்களைச் சேர்க்கவும்.",
    noMessages: "செய்திகள் இல்லை.",
    noAttendance: "வருகை பதிவுகள் இல்லை.",
    noHealth: "ஆரோக்கிய பதிவுகள் இல்லை.",

    // Student Dashboard
    profileInfo: "சுயவிவர தகவல்",
    name: "பெயர்",
    newMessage: "புதிய செய்தி",
    latestMessage: "சமீபத்திய செய்தி",

    // Not Found
    pageNotFound: "பக்கம் காணப்படவில்லை",
    goHome: "முகப்புக்கு செல்",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("gs_lang") || "en"; } catch { return "en"; }
  });

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

  const switchLang = (l) => {
    setLang(l);
    try { localStorage.setItem("gs_lang", l); } catch {}
  };

  return (
    <LanguageContext.Provider value={{ lang, switchLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
