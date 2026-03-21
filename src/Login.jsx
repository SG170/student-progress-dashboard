import { useState } from "react";

const USERS = [
  { id: 1, username: "teacher", password: "teacher123", role: "teacher", name: "Ms. Swati" },
  { id: 2, username: "aanya",   password: "aanya123",   role: "student", name: "Aanya Sharma",  studentId: 1 },
  { id: 3, username: "rohan",   password: "rohan123",   role: "student", name: "Rohan Mehta",   studentId: 2 },
  { id: 4, username: "priya",   password: "priya123",   role: "student", name: "Priya Nair",    studentId: 3 },
];

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);

  function handleLogin() {
    setLoading(true);
    setError("");
    setTimeout(() => {
      const user = USERS.find(u => u.username === username && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError("❌ Invalid username or password. Try again!");
      }
      setLoading(false);
    }, 800);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleLogin();
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif",
      padding: 20,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .input-field {
          width: 100%;
          padding: 13px 16px;
          border-radius: 10px;
          border: 1.5px solid #334155;
          background: #1e293b;
          color: #f1f5f9;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border 0.2s;
        }
        .input-field:focus { border-color: #6366f1; }
        .input-field::placeholder { color: #475569; }
        .login-btn {
          width: 100%;
          padding: 13px;
          background: #6366f1;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.2s, transform 0.1s;
          margin-top: 8px;
        }
        .login-btn:hover { background: #4f46e5; transform: translateY(-1px); }
        .login-btn:disabled { background: #334155; cursor: not-allowed; transform: none; }
        .hint-card {
          background: #1e293b;
          border: 1px solid #334155;
          border-radius: 10px;
          padding: 10px 14px;
          margin-bottom: 8px;
          cursor: pointer;
          transition: border 0.2s;
        }
        .hint-card:hover { border-color: #6366f1; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            fontSize: 32, fontWeight: 800, color: "#fff",
            fontFamily: "'DM Serif Display', serif",
          }}>
            Scholar<span style={{ color: "#6366f1" }}>Track</span>
          </div>
          <div style={{ fontSize: 13, color: "#64748b", marginTop: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Student Progress Dashboard
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 20,
          padding: 32,
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>
            Welcome back 👋
          </div>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 24 }}>
            Sign in to access your dashboard
          </div>

          {/* Username */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Username
            </label>
            <input
              className="input-field"
              placeholder="Enter your username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                className="input-field"
                type={showPass ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{ paddingRight: 48 }}
              />
              <button onClick={() => setShowPass(!showPass)} style={{
                position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer",
                fontSize: 16, color: "#64748b",
              }}>
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: "#450a0a", border: "1px solid #7f1d1d",
              borderRadius: 8, padding: "10px 14px",
              fontSize: 13, color: "#fca5a5", marginBottom: 16,
            }}>
              {error}
            </div>
          )}

          {/* Login Button */}
          <button className="login-btn" onClick={handleLogin} disabled={loading || !username || !password}>
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </div>

        {/* Demo Credentials */}
        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 11, color: "#475569", textAlign: "center", marginBottom: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Demo Accounts — Click to autofill
          </div>
          {[
            { label: "👨‍🏫 Teacher",        user: "teacher", pass: "teacher123", color: "#6366f1" },
            { label: "👩‍🎓 Student (Aanya)", user: "aanya",   pass: "aanya123",   color: "#10b981" },
            { label: "👨‍🎓 Student (Rohan)", user: "rohan",   pass: "rohan123",   color: "#f59e0b" },
          ].map(h => (
            <div key={h.user} className="hint-card" onClick={() => { setUsername(h.user); setPassword(h.pass); setError(""); }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#cbd5e1" }}>{h.label}</span>
                <span style={{ fontSize: 11, color: h.color, fontWeight: 700 }}>Click to fill</span>
              </div>
              <div style={{ fontSize: 11, color: "#475569", marginTop: 3 }}>
                {h.user} / {h.pass}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}