// Local storage based data store for Grow Sphere

const KEYS = {
  students: "gs_students",
  attendance: "gs_attendance",
  health: "gs_health",
  messages: "gs_messages",
  adminSession: "gs_admin_session",
  studentSession: "gs_student_session",
  teachers: "gs_teachers",
  teacherSession: "gs_teacher_session",
  growthAlerts: "gs_growth_alerts",
  readMessages: "gs_read_messages",
};

function get(key, fallback) {
  try {
    const d = localStorage.getItem(key);
    return d ? JSON.parse(d) : fallback;
  } catch {
    return fallback;
  }
}

function set(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

// Seed default teacher on first load
function seedDefaultTeacher() {
  const teachers = get(KEYS.teachers, []);
  const exists = teachers.find(t => t.teacherId === "GS-TCH-2041");
  if (!exists) {
    teachers.push({
      name: "Lakshmi",
      phone: "9876543210",
      password: "teacher123",
      district: "Madurai",
      center: "Othakadai Anganwadi",
      teacherId: "GS-TCH-2041",
    });
    set(KEYS.teachers, teachers);
  }
}
seedDefaultTeacher();

const DEFAULT_ADMIN = { name: "Admin", adminId: "ADMIN001", password: "admin123", location: "Chennai" };

function generateTeacherId() {
  const teachers = get(KEYS.teachers, []);
  let num = 2001;
  const usedNums = teachers.map(t => {
    const match = t.teacherId.match(/GS-TCH-(\d+)/);
    return match ? parseInt(match[1]) : 0;
  });
  while (usedNums.includes(num)) num++;
  return "GS-TCH-" + num;
}

export const store = {
  // Students
  getStudents: () => get(KEYS.students, []),
  addStudent: (s) => {
    const list = get(KEYS.students, []);
    list.push(s);
    set(KEYS.students, list);
  },
  updateStudent: (studentId, updates) => {
    const list = get(KEYS.students, []);
    const idx = list.findIndex(s => s.studentId === studentId);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...updates };
      set(KEYS.students, list);
      return true;
    }
    return false;
  },
  deleteStudent: (studentId) => {
    const list = get(KEYS.students, []).filter(s => s.studentId !== studentId);
    set(KEYS.students, list);
  },
  getStudent: (id) => get(KEYS.students, []).find(s => s.studentId === id),

  // Attendance
  getAttendance: () => get(KEYS.attendance, []),
  markAttendance: (studentId) => {
    const list = get(KEYS.attendance, []);
    const today = new Date().toISOString().split("T")[0];
    const exists = list.find(a => a.studentId === studentId && a.date === today);
    if (!exists) {
      list.push({ studentId, date: today, status: "Present", time: new Date().toLocaleTimeString() });
      set(KEYS.attendance, list);
      return true;
    }
    return false;
  },
  getStudentAttendance: (studentId) =>
    get(KEYS.attendance, []).filter(a => a.studentId === studentId),

  // Health
  getHealthRecords: () => get(KEYS.health, []),
  addHealthRecord: (r) => {
    const list = get(KEYS.health, []);
    const idx = list.findIndex(h => h.studentId === r.studentId && h.month === r.month);
    if (idx >= 0) list[idx] = r;
    else list.push(r);
    set(KEYS.health, list);
  },
  getStudentHealth: (studentId) =>
    get(KEYS.health, []).filter(h => h.studentId === studentId),

  // Messages
  getMessages: () => get(KEYS.messages, []),
  addMessage: (m) => {
    const list = get(KEYS.messages, []);
    list.push(m);
    set(KEYS.messages, list);
  },
  getStudentMessages: (studentId) =>
    get(KEYS.messages, []).filter(m => m.to.includes(studentId) || m.to.includes("all")),

  // Read messages tracking
  getReadMessages: (studentId) => {
    const all = get(KEYS.readMessages, {});
    return all[studentId] || [];
  },
  markMessageRead: (studentId, messageId) => {
    const all = get(KEYS.readMessages, {});
    if (!all[studentId]) all[studentId] = [];
    if (!all[studentId].includes(messageId)) {
      all[studentId].push(messageId);
      set(KEYS.readMessages, all);
    }
  },

  // Admin Auth
  adminLogin: (adminId, password) => {
    if (adminId === DEFAULT_ADMIN.adminId && password === DEFAULT_ADMIN.password) {
      set(KEYS.adminSession, DEFAULT_ADMIN);
      return DEFAULT_ADMIN;
    }
    return null;
  },
  getAdminSession: () => get(KEYS.adminSession, null),
  adminLogout: () => localStorage.removeItem(KEYS.adminSession),

  // Student Auth
  studentLogin: (studentId, password) => {
    const s = get(KEYS.students, []).find(
      st => st.studentId === studentId && st.password === password
    );
    if (s) set(KEYS.studentSession, s);
    return s || null;
  },
  getStudentSession: () => get(KEYS.studentSession, null),
  studentLogout: () => localStorage.removeItem(KEYS.studentSession),

  // Teacher Auth
  getTeachers: () => get(KEYS.teachers, []),
  registerTeacher: (t) => {
    const list = get(KEYS.teachers, []);
    const teacherId = generateTeacherId();
    const teacher = { ...t, teacherId };
    list.push(teacher);
    set(KEYS.teachers, list);
    return teacher;
  },
  teacherLogin: (teacherId, credential) => {
    const t = get(KEYS.teachers, []).find(
      tc => tc.teacherId === teacherId && (tc.phone === credential || tc.password === credential)
    );
    if (t) set(KEYS.teacherSession, t);
    return t || null;
  },
  getTeacherSession: () => get(KEYS.teacherSession, null),
  teacherLogout: () => localStorage.removeItem(KEYS.teacherSession),

  // Students by center (for teacher filtering)
  getStudentsByCenter: (center, district) => {
    return get(KEYS.students, []).filter(s => s.center === center && s.district === district);
  },

  // Growth Alerts
  getGrowthAlerts: () => get(KEYS.growthAlerts, []),
  addGrowthAlert: (alert) => {
    const list = get(KEYS.growthAlerts, []);
    list.push({ ...alert, id: Date.now().toString(), verified: false, createdAt: new Date().toISOString() });
    set(KEYS.growthAlerts, list);
  },
  verifyGrowthAlert: (alertId, verification) => {
    const list = get(KEYS.growthAlerts, []);
    const idx = list.findIndex(a => a.id === alertId);
    if (idx >= 0) {
      list[idx] = { ...list[idx], verified: true, verification };
      set(KEYS.growthAlerts, list);
      return true;
    }
    return false;
  },
  getStudentGrowthAlerts: (studentId) =>
    get(KEYS.growthAlerts, []).filter(a => a.studentId === studentId),
};
