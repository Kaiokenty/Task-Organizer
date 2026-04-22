import { useState } from "react";
import { C } from "./tokens.js";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');`;
const ROLES = ["Student", "Professional", "Freelancer", "Founder", "Other"];

export default function ProfileScreen({ onSave }) {
  const [form, setForm] = useState({ name: "", role: "", goals: "" });
  const valid = form.name.trim() && form.role && form.goals.trim();

  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      fontFamily: "'Lora', Georgia, serif",
    }}>
      <style>{FONT_IMPORT}</style>

      <div style={{ width: "100%", maxWidth: 480 }}>
        <div style={{ marginBottom: 48, textAlign: "center" }}>
          <div style={{
            display: "inline-block",
            width: 40, height: 40,
            background: C.accent,
            borderRadius: 10,
            marginBottom: 16,
          }} />
          <h1 style={{ fontSize: 26, fontWeight: 600, margin: 0, color: C.ink, letterSpacing: -0.5 }}>
            Dayframe
          </h1>
          <p style={{ margin: "6px 0 0", color: C.inkMid, fontSize: 14 }}>
            Tell us about yourself so we can personalize your schedule.
          </p>
        </div>

        <div style={{
          background: C.surface,
          border: `1px solid ${C.border}`,
          borderRadius: 16,
          padding: 32,
          boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
        }}>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 11, fontFamily: "'DM Mono', monospace", letterSpacing: 2, textTransform: "uppercase", color: C.inkMid, marginBottom: 8 }}>
              Your Name
            </label>
            <input
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="e.g. Alex"
              style={{
                width: "100%", padding: "12px 14px",
                background: C.bg, border: `1px solid ${C.border}`,
                borderRadius: 10, fontSize: 15, color: C.ink,
                fontFamily: "'Lora', Georgia, serif",
                boxSizing: "border-box",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 11, fontFamily: "'DM Mono', monospace", letterSpacing: 2, textTransform: "uppercase", color: C.inkMid, marginBottom: 8 }}>
              I Am A...
            </label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {ROLES.map(r => (
                <button
                  key={r}
                  onClick={() => setForm(f => ({ ...f, role: r }))}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 99,
                    border: `1px solid ${form.role === r ? C.accent : C.border}`,
                    background: form.role === r ? C.accentSoft : C.surface,
                    color: form.role === r ? C.accent : C.inkMid,
                    fontSize: 13, cursor: "pointer",
                    fontFamily: "'Lora', Georgia, serif",
                    transition: "all 0.15s",
                  }}
                >{r}</button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 28 }}>
            <label style={{ display: "block", fontSize: 11, fontFamily: "'DM Mono', monospace", letterSpacing: 2, textTransform: "uppercase", color: C.inkMid, marginBottom: 8 }}>
              Current Goals
            </label>
            <textarea
              value={form.goals}
              onChange={e => setForm(f => ({ ...f, goals: e.target.value }))}
              placeholder="e.g. Pass my final exams, finish my science project, keep up with English assignments"
              rows={3}
              style={{
                width: "100%", padding: "12px 14px",
                background: C.bg, border: `1px solid ${C.border}`,
                borderRadius: 10, fontSize: 14, color: C.ink,
                fontFamily: "'Lora', Georgia, serif",
                resize: "none", boxSizing: "border-box", outline: "none",
                lineHeight: 1.6,
              }}
            />
          </div>

          <button
            onClick={() => valid && onSave(form)}
            disabled={!valid}
            style={{
              width: "100%", padding: "14px",
              background: valid ? C.accent : C.border,
              border: "none", borderRadius: 10,
              color: valid ? "#fff" : C.inkLight,
              fontSize: 15, fontWeight: 600,
              fontFamily: "'Lora', Georgia, serif",
              cursor: valid ? "pointer" : "not-allowed",
              transition: "background 0.2s",
              letterSpacing: 0.3,
            }}
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
