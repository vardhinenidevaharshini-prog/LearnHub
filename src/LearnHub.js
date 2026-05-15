import { useState } from "react";

const COURSES = [
  { emoji: "⚛️", title: "React JS Basics", desc: "Learn React from scratch with simple projects.", tag: "Programming" },
  { emoji: "🐍", title: "Python for Beginners", desc: "Start coding with Python step by step.", tag: "Programming" },
  { emoji: "🎨", title: "UI/UX Design", desc: "Design beautiful interfaces using Figma.", tag: "Design" },
  { emoji: "📊", title: "Data Science 101", desc: "Understand data with charts and analysis.", tag: "Data" },
  { emoji: "🤖", title: "Intro to AI & ML", desc: "Build your first machine learning model.", tag: "AI" },
  { emoji: "📱", title: "Flutter App Dev", desc: "Create mobile apps for Android and iOS.", tag: "Mobile" },
];

export default function LearnHub() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", background: "#F4F6FF", minHeight: "100vh", color: "#1C1C2E" }}>

      {/* Navbar */}
      <nav style={{ background: "#fff", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E0E4F0" }}>
        <h1 style={{ fontSize: "20px", color: "#3B4FE8", margin: 0 }}>📚 LearnHub</h1>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["Home", "Courses", "About", "Contact"].map((l) => (
            <a key={l} href="#" style={{ fontSize: "14px", color: "#555", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
        <button style={{ background: "#3B4FE8", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 18px", cursor: "pointer", fontSize: "13px" }}>
          Get Started
        </button>
      </nav>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem" }}>

        {/* Hero */}
        <div style={{ textAlign: "center", padding: "3rem 1rem", background: "#3B4FE8", borderRadius: "16px", color: "#fff", marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "12px" }}>Learn New Skills Online 🎓</h2>
          <p style={{ fontSize: "16px", opacity: 0.85, marginBottom: "24px" }}>
            Explore 300+ courses in programming, design, AI and more — at your own pace.
          </p>
          <button style={{ background: "#fff", color: "#3B4FE8", border: "none", borderRadius: "8px", padding: "12px 28px", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}>
            Browse Courses →
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "2rem" }}>
          {[
            { value: "12,000+", label: "Students" },
            { value: "300+", label: "Courses" },
            { value: "50+", label: "Instructors" },
            { value: "98%", label: "Satisfaction" },
          ].map((s) => (
            <div key={s.label} style={{ background: "#fff", borderRadius: "10px", padding: "1rem", textAlign: "center", border: "1px solid #E0E4F0" }}>
              <div style={{ fontSize: "22px", fontWeight: "700", color: "#3B4FE8" }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "#888" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Courses */}
        <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "1rem" }}>Popular Courses</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "2rem" }}>
          {COURSES.map((c) => (
            <div key={c.title} style={{ background: "#fff", borderRadius: "12px", padding: "1.2rem", border: "1px solid #E0E4F0" }}>
              <div style={{ fontSize: "36px", marginBottom: "10px" }}>{c.emoji}</div>
              <div style={{ fontSize: "15px", fontWeight: "600", marginBottom: "6px" }}>{c.title}</div>
              <div style={{ fontSize: "13px", color: "#777", marginBottom: "10px" }}>{c.desc}</div>
              <span style={{ fontSize: "11px", background: "#EEF0FF", color: "#3B4FE8", padding: "3px 10px", borderRadius: "99px" }}>
                {c.tag}
              </span>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{ background: "#1C1C2E", borderRadius: "14px", padding: "2rem", textAlign: "center", color: "#fff", marginBottom: "2rem" }}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "8px" }}>Start Learning Today 🚀</h3>
          <p style={{ fontSize: "14px", opacity: 0.7, marginBottom: "18px" }}>Enter your email and join thousands of learners.</p>
          {joined ? (
            <p style={{ color: "#A5F3FC", fontWeight: "600" }}>🎉 Welcome to LearnHub!</p>
          ) : (
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: "10px 14px", borderRadius: "8px", border: "none", fontSize: "14px", width: "220px", outline: "none" }}
              />
              <button
                onClick={() => email.trim() && setJoined(true)}
                style={{ background: "#3B4FE8", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 20px", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}
              >
                Join Free
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "1.2rem", borderTop: "1px solid #E0E4F0", background: "#fff", fontSize: "13px", color: "#aaa" }}>
        © 2026 LearnHub — Built with React 💙
      </footer>

    </div>
  );
}