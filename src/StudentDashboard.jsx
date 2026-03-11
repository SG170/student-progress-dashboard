import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ── Mock Data ──────────────────────────────────────────────────────────────
const STUDENTS = [
  { id: 1, name: "Aanya Sharma", class: "10-A", avatar: "AS", gpa: 3.8 },
  { id: 2, name: "Rohan Mehta",  class: "10-B", avatar: "RM", gpa: 3.2 },
  { id: 3, name: "Priya Nair",   class: "10-A", avatar: "PN", gpa: 3.6 },
];

const GRADES_DATA = {
  1: [
    { month: "Aug", Math: 88, Science: 92, English: 85, History: 79 },
    { month: "Sep", Math: 91, Science: 89, English: 88, History: 83 },
    { month: "Oct", Math: 85, Science: 94, English: 90, History: 87 },
    { month: "Nov", Math: 93, Science: 91, English: 86, History: 90 },
    { month: "Dec", Math: 96, Science: 95, English: 92, History: 88 },
  ],
  2: [
    { month: "Aug", Math: 72, Science: 78, English: 80, History: 75 },
    { month: "Sep", Math: 75, Science: 76, English: 82, History: 78 },
    { month: "Oct", Math: 70, Science: 80, English: 79, History: 72 },
    { month: "Nov", Math: 78, Science: 82, English: 85, History: 76 },
    { month: "Dec", Math: 80, Science: 85, English: 83, History: 80 },
  ],
  3: [
    { month: "Aug", Math: 84, Science: 87, English: 91, History: 82 },
    { month: "Sep", Math: 86, Science: 90, English: 88, History: 85 },
    { month: "Oct", Math: 89, Science: 88, English: 93, History: 87 },
    { month: "Nov", Math: 87, Science: 92, English: 90, History: 89 },
    { month: "Dec", Math: 91, Science: 93, English: 94, History: 91 },
  ],
};

const ATTENDANCE_DATA = {
  1: [
    { month: "Aug", present: 20, absent: 2 },
    { month: "Sep", present: 22, absent: 0 },
    { month: "Oct", present: 19, absent: 3 },
    { month: "Nov", present: 21, absent: 1 },
    { month: "Dec", present: 18, absent: 2 },
  ],
  2: [
    { month: "Aug", present: 18, absent: 4 },
    { month: "Sep", present: 17, absent: 5 },
    { month: "Oct", present: 20, absent: 2 },
    { month: "Nov", present: 19, absent: 3 },
    { month: "Dec", present: 16, absent: 4 },
  ],
  3: [
    { month: "Aug", present: 21, absent: 1 },
    { month: "Sep", present: 22, absent: 0 },
    { month: "Oct", present: 20, absent: 2 },
    { month: "Nov", present: 22, absent: 0 },
    { month: "Dec", present: 19, absent: 1 },
  ],
};

const ASSIGNMENTS = {
  1: [
    { id: 1, title: "Algebra Problem Set", subject: "Math",    due: "Dec 10", status: "submitted" },
    { id: 2, title: "Essay on Photosynthesis", subject: "Science", due: "Dec 14", status: "submitted" },
    { id: 3, title: "Shakespeare Analysis",  subject: "English", due: "Dec 18", status: "pending" },
    { id: 4, title: "World War II Report",   subject: "History", due: "Dec 20", status: "pending" },
    { id: 5, title: "Trigonometry Quiz",     subject: "Math",    due: "Nov 30", status: "late" },
  ],
  2: [
    { id: 1, title: "Algebra Problem Set",   subject: "Math",    due: "Dec 10", status: "submitted" },
    { id: 2, title: "Essay on Photosynthesis", subject: "Science", due: "Dec 14", status: "late" },
    { id: 3, title: "Shakespeare Analysis",  subject: "English", due: "Dec 18", status: "pending" },
    { id: 4, title: "World War II Report",   subject: "History", due: "Dec 20", status: "submitted" },
    { id: 5, title: "Trigonometry Quiz",     subject: "Math",    due: "Nov 30", status: "late" },
  ],
  3: [
    { id: 1, title: "Algebra Problem Set",   subject: "Math",    due: "Dec 10", status: "submitted" },
    { id: 2, title: "Essay on Photosynthesis", subject: "Science", due: "Dec 14", status: "submitted" },
    { id: 3, title: "Shakespeare Analysis",  subject: "English", due: "Dec 18", status: "submitted" },
    { id: 4, title: "World War II Report",   subject: "History", due: "Dec 20", status: "pending" },
    { id: 5, title: "Trigonometry Quiz",     subject: "Math",    due: "Nov 30", status: "submitted" },
  ],
};

const RADAR_DATA = {
  1: [
    { subject: "Math", score: 92 }, { subject: "Science", score: 95 },
    { subject: "English", score: 88 }, { subject: "History", score: 85 },
    { subject: "Attendance", score: 91 }, { subject: "Assignments", score: 80 },
  ],
  2: [
    { subject: "Math", score: 75 }, { subject: "Science", score: 80 },
    { subject: "English", score: 82 }, { subject: "History", score: 76 },
    { subject: "Attendance", score: 72 }, { subject: "Assignments", score: 60 },
  ],
  3: [
    { subject: "Math", score: 88 }, { subject: "Science", score: 90 },
    { subject: "English", score: 93 }, { subject: "History", score: 87 },
    { subject: "Attendance", score: 96 }, { subject: "Assignments", score: 90 },
  ],
};

// ── Helpers ────────────────────────────────────────────────────────────────
const statusColors = {
  submitted: { bg: "#d1fae5", text: "#065f46", dot: "#10b981" },
  pending:   { bg: "#fef3c7", text: "#92400e", dot: "#f59e0b" },
  late:      { bg: "#fee2e2", text: "#991b1b", dot: "#ef4444" },
};

const subjectColors = { Math: "#6366f1", Science: "#10b981", English: "#f59e0b", History: "#f43f5e" };

function getAttendancePct(data) {
  const total = data.reduce((s, d) => s + d.present + d.absent, 0);
  const present = data.reduce((s, d) => s + d.present, 0);
  return Math.round((present / total) * 100);
}

function getAvgGrade(data) {
  const last = data[data.length - 1];
  const vals = [last.Math, last.Science, last.English, last.History];
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

// ── Sub-components ─────────────────────────────────────────────────────────
function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 16,
      padding: "20px 24px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.07), 0 4px 16px rgba(0,0,0,0.04)",
      borderTop: `4px solid ${accent}`,
      minWidth: 140,
      flex: 1,
    }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: accent, fontFamily: "'DM Serif Display', Georgia, serif" }}>
        {value}
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 14, letterSpacing: "-0.02em" }}>
      {children}
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────
export default function StudentDashboard() {
  const [activeStudent, setActiveStudent] = useState(STUDENTS[0]);
  const [activeTab, setActiveTab]         = useState("overview");
  const [assignments, setAssignments]     = useState(ASSIGNMENTS);

  const grades     = GRADES_DATA[activeStudent.id];
  const attendance = ATTENDANCE_DATA[activeStudent.id];
  const radar      = RADAR_DATA[activeStudent.id];
  const tasks      = assignments[activeStudent.id];
  const attendPct  = getAttendancePct(attendance);
  const avgGrade   = getAvgGrade(grades);
  const submitted  = tasks.filter(t => t.status === "submitted").length;

  function markSubmitted(taskId) {
    setAssignments(prev => ({
      ...prev,
      [activeStudent.id]: prev[activeStudent.id].map(t =>
        t.id === taskId ? { ...t, status: "submitted" } : t
      ),
    }));
  }

  const tabs = ["overview", "grades", "attendance", "assignments"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f4f6",
      fontFamily: "'DM Sans', sans-serif",
      display: "flex",
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }
        .tab-btn { cursor: pointer; transition: all 0.18s ease; }
        .tab-btn:hover { background: #e5e7eb !important; }
        .student-card:hover { background: #f0f4ff !important; cursor: pointer; }
        .assign-row:hover { background: #f9fafb; }
        .submit-btn:hover { background: #4f46e5 !important; color: #fff !important; }
      `}</style>

      {/* ── Sidebar ── */}
      <aside style={{
        width: 240,
        background: "#111827",
        padding: "28px 0",
        display: "flex",
        flexDirection: "column",
        gap: 0,
        flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{ padding: "0 24px 28px", borderBottom: "1px solid #1f2937" }}>
          <div style={{
            fontSize: 18,
            fontWeight: 800,
            color: "#fff",
            fontFamily: "'DM Serif Display', serif",
            lineHeight: 1.2,
          }}>
            Scholar<span style={{ color: "#6366f1" }}>Track</span>
          </div>
          <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Student Dashboard
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: "16px 12px", flex: 1 }}>
          <div style={{ fontSize: 10, color: "#4b5563", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0 12px", marginBottom: 10 }}>
            Navigation
          </div>
          {tabs.map(tab => (
            <button key={tab} className="tab-btn" onClick={() => setActiveTab(tab)} style={{
              width: "100%", textAlign: "left", padding: "10px 14px",
              borderRadius: 10, border: "none",
              background: activeTab === tab ? "#6366f1" : "transparent",
              color: activeTab === tab ? "#fff" : "#9ca3af",
              fontSize: 13, fontWeight: 600, marginBottom: 4,
              display: "flex", alignItems: "center", gap: 10,
              fontFamily: "'DM Sans', sans-serif",
            }}>
              <span style={{ fontSize: 16 }}>
                {tab === "overview" ? "⬡" : tab === "grades" ? "✦" : tab === "attendance" ? "◈" : "◉"}
              </span>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>

        {/* Students List */}
        <div style={{ padding: "16px 12px", borderTop: "1px solid #1f2937" }}>
          <div style={{ fontSize: 10, color: "#4b5563", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0 12px", marginBottom: 10 }}>
            Students
          </div>
          {STUDENTS.map(s => (
            <div key={s.id} className="student-card" onClick={() => setActiveStudent(s)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "9px 12px", borderRadius: 10, marginBottom: 4,
                background: activeStudent.id === s.id ? "#1e3a5f" : "transparent",
                transition: "background 0.15s",
              }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: activeStudent.id === s.id ? "#6366f1" : "#374151",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0,
              }}>{s.avatar}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: activeStudent.id === s.id ? "#e0e7ff" : "#d1d5db" }}>
                  {s.name}
                </div>
                <div style={{ fontSize: 10, color: "#6b7280" }}>{s.class}</div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main style={{ flex: 1, padding: "32px 36px", overflowY: "auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#111827", fontFamily: "'DM Serif Display', serif" }}>
              {activeStudent.name}
            </div>
            <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
              Class {activeStudent.class} · Academic Year 2024–25
            </div>
          </div>
          <div style={{
            background: "#6366f1", color: "#fff",
            padding: "8px 18px", borderRadius: 20,
            fontSize: 13, fontWeight: 600,
          }}>
            GPA {activeStudent.gpa}
          </div>
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Stat Cards */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <StatCard label="Average Grade" value={`${avgGrade}%`} sub="Latest month" accent="#6366f1" />
              <StatCard label="Attendance" value={`${attendPct}%`} sub="This semester" accent="#10b981" />
              <StatCard label="Submitted" value={`${submitted}/${tasks.length}`} sub="Assignments" accent="#f59e0b" />
              <StatCard label="GPA" value={activeStudent.gpa} sub="Cumulative" accent="#f43f5e" />
            </div>

            {/* Radar + Line Chart Row */}
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {/* Radar */}
              <div style={{ flex: "1 1 300px", background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
                <SectionTitle>Subject Performance Radar</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radar}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6b7280" }} />
                    <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Grade Trend */}
              <div style={{ flex: "2 1 380px", background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
                <SectionTitle>Grade Trend (All Subjects)</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={grades}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} />
                    <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: "#9ca3af" }} />
                    <Tooltip contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    {Object.entries(subjectColors).map(([subj, color]) => (
                      <Line key={subj} type="monotone" dataKey={subj} stroke={color} strokeWidth={2.5} dot={{ r: 3 }} />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Assignments preview */}
            <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
              <SectionTitle>Recent Assignments</SectionTitle>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #f3f4f6" }}>
                    {["Title", "Subject", "Due Date", "Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 11, fontWeight: 700, color: "#9ca3af", letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tasks.slice(0, 3).map(t => {
                    const sc = statusColors[t.status];
                    return (
                      <tr key={t.id} className="assign-row" style={{ borderBottom: "1px solid #f9fafb" }}>
                        <td style={{ padding: "11px 12px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{t.title}</td>
                        <td style={{ padding: "11px 12px", fontSize: 12, color: "#6b7280" }}>{t.subject}</td>
                        <td style={{ padding: "11px 12px", fontSize: 12, color: "#6b7280" }}>{t.due}</td>
                        <td style={{ padding: "11px 12px" }}>
                          <span style={{ background: sc.bg, color: sc.text, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                            {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── GRADES TAB ── */}
        {activeTab === "grades" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
              <SectionTitle>Monthly Grade Breakdown</SectionTitle>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={grades} barSize={16}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {Object.entries(subjectColors).map(([subj, color]) => (
                    <Bar key={subj} dataKey={subj} fill={color} radius={[4, 4, 0, 0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Grade cards per subject */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {Object.entries(subjectColors).map(([subj, color]) => {
                const latest = grades[grades.length - 1][subj];
                const prev   = grades[grades.length - 2][subj];
                const delta  = latest - prev;
                return (
                  <div key={subj} style={{
                    flex: "1 1 160px", background: "#fff", borderRadius: 14,
                    padding: "18px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
                    borderLeft: `4px solid ${color}`,
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 6 }}>{subj}</div>
                    <div style={{ fontSize: 30, fontWeight: 800, color, fontFamily: "'DM Serif Display', serif" }}>{latest}</div>
                    <div style={{ fontSize: 12, marginTop: 4, color: delta >= 0 ? "#10b981" : "#ef4444", fontWeight: 600 }}>
                      {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)} pts vs last month
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── ATTENDANCE TAB ── */}
        {activeTab === "attendance" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <StatCard label="Attendance Rate" value={`${attendPct}%`} sub="All months" accent="#10b981" />
              <StatCard
                label="Total Present"
                value={attendance.reduce((s, d) => s + d.present, 0)}
                sub="Days this semester" accent="#6366f1" />
              <StatCard
                label="Total Absent"
                value={attendance.reduce((s, d) => s + d.absent, 0)}
                sub="Days this semester" accent="#f43f5e" />
            </div>

            <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
              <SectionTitle>Monthly Attendance Overview</SectionTitle>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={attendance} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="present" fill="#10b981" radius={[6, 6, 0, 0]} name="Present" />
                  <Bar dataKey="absent"  fill="#f43f5e" radius={[6, 6, 0, 0]} name="Absent" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Calendar-style attendance grid */}
            <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
              <SectionTitle>Month-by-Month Summary</SectionTitle>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {attendance.map(m => {
                  const pct = Math.round((m.present / (m.present + m.absent)) * 100);
                  const color = pct >= 90 ? "#10b981" : pct >= 75 ? "#f59e0b" : "#ef4444";
                  return (
                    <div key={m.month} style={{
                      flex: "1 1 140px", background: "#f9fafb", borderRadius: 12,
                      padding: "16px 20px", borderBottom: `3px solid ${color}`,
                    }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#374151" }}>{m.month}</div>
                      <div style={{ fontSize: 26, fontWeight: 800, color, fontFamily: "'DM Serif Display', serif", marginTop: 4 }}>
                        {pct}%
                      </div>
                      <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>
                        {m.present} present · {m.absent} absent
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── ASSIGNMENTS TAB ── */}
        {activeTab === "assignments" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <StatCard label="Submitted"  value={tasks.filter(t => t.status === "submitted").length} sub="Completed"       accent="#10b981" />
              <StatCard label="Pending"    value={tasks.filter(t => t.status === "pending").length}   sub="To do"           accent="#f59e0b" />
              <StatCard label="Late"       value={tasks.filter(t => t.status === "late").length}      sub="Overdue"         accent="#f43f5e" />
              <StatCard label="Completion" value={`${Math.round((tasks.filter(t => t.status === "submitted").length / tasks.length) * 100)}%`} sub="Rate" accent="#6366f1" />
            </div>

            <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
              <SectionTitle>All Assignments</SectionTitle>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #f3f4f6" }}>
                    {["Title", "Subject", "Due Date", "Status", "Action"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 14px", fontSize: 11, fontWeight: 700, color: "#9ca3af", letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(t => {
                    const sc = statusColors[t.status];
                    return (
                      <tr key={t.id} className="assign-row" style={{ borderBottom: "1px solid #f9fafb", transition: "background 0.12s" }}>
                        <td style={{ padding: "13px 14px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{t.title}</td>
                        <td style={{ padding: "13px 14px" }}>
                          <span style={{
                            background: "#f3f4f6", color: "#374151",
                            padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                          }}>{t.subject}</span>
                        </td>
                        <td style={{ padding: "13px 14px", fontSize: 12, color: "#6b7280" }}>{t.due}</td>
                        <td style={{ padding: "13px 14px" }}>
                          <span style={{ background: sc.bg, color: sc.text, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: sc.dot, display: "inline-block" }} />
                            {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                          </span>
                        </td>
                        <td style={{ padding: "13px 14px" }}>
                          {t.status !== "submitted" ? (
                            <button className="submit-btn" onClick={() => markSubmitted(t.id)} style={{
                              background: "#f0f0ff", color: "#6366f1",
                              border: "1.5px solid #c7d2fe", borderRadius: 8,
                              padding: "5px 14px", fontSize: 11, fontWeight: 700,
                              cursor: "pointer", transition: "all 0.15s",
                              fontFamily: "'DM Sans', sans-serif",
                            }}>
                              Mark Submitted
                            </button>
                          ) : (
                            <span style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>✓ Done</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
