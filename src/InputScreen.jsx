import { useState } from "react";
import { organizeTaskList } from "./api.js";
import { C } from "./tokens.js";

const SAMPLE = `Monday (Today)
Priority focus: Social re-quiz + tri board momentum
Study for Socials re-quiz (don't just reread—test yourself)
Work on tri board (aim for a clear chunk, not just "some work")
Make into point form and print out
Get images of work
English poems (1–2 tasks max)
Finish 1 (sensory) + ideational

Tuesday
Socials re-quiz
Tri board work (build on Monday progress)
Get images, get glue, cut pieces and paste
English poems — Visual + Sonic
Pick courses for grd 11

Wednesday
Numeracy assessment
Light math review after assessment
English poems
Finish tri board (deadline buffer)
Finalize course picks

Thursday
Finish tri board for CLC (final touches only)
Math test on factoring polynomials

Friday
Finish all 5 English poetry tasks`;

export default function InputScreen({ profile, onOrganize, onEditProfile }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit() {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const result = await organizeTaskList(input, profile);
      onOrganize(result);
    } catch (e) {
      setError(e.message || "Something went wrong. Check your API key or try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Lora', Georgia, serif" }}>
      <div style={{
        padding: "16px 32px",
        borderBottom: `1px solid ${C.border}`,
        background: C.surface,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 24, height: 24, background: C.accent, borderRadius: 6 }} />
          <span style={{ fontWeight: 600, fontSize: 16, color: C.ink }}>Dayframe</span>
        </div>
        <button
          onClick={onEditProfile}
          style={{
            background: "none", border: `1px solid ${C.border}`,
            borderRadius: 99, padding: "6px 14px",
            fontSize: 13, color: C.inkMid, cursor: "pointer",
            fontFamily: "'Lora', Georgia, serif",
          }}
        >
          {profile.name} · {profile.role}
        </button>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "48px 24px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 500, color: C.ink, margin: "0 0 8px", letterSpacing: -0.5 }}>
          What's on your plate?
        </h2>
        <p style={{ color: C.inkMid, fontSize: 15, margin: "0 0 32px", lineHeight: 1.6 }}>
          Paste your tasks in any format — messy is fine. We'll turn it into a clear, prioritized schedule.
        </p>

        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Paste your task list here..."
          rows={12}
          style={{
            width: "100%", padding: "18px",
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 12, fontSize: 14, color: C.ink,
            fontFamily: "'DM Mono', monospace",
            resize: "vertical", boxSizing: "border-box",
            outline: "none", lineHeight: 1.8,
            boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
          }}
        />

        <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
          <button
            onClick={() => setInput(SAMPLE)}
            style={{
              padding: "10px 18px",
              background: "none", border: `1px solid ${C.border}`,
              borderRadius: 10, fontSize: 13, color: C.inkMid,
              cursor: "pointer", fontFamily: "'Lora', Georgia, serif",
            }}
          >
            Load sample
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading || !input.trim()}
            style={{
              flex: 1, padding: "13px",
              background: loading || !input.trim() ? C.border : C.accent,
              border: "none", borderRadius: 10,
              color: loading || !input.trim() ? C.inkLight : "#fff",
              fontSize: 15, fontWeight: 600,
              fontFamily: "'Lora', Georgia, serif",
              cursor: loading || !input.trim() ? "not-allowed" : "pointer",
              transition: "background 0.2s",
            }}
          >
            {loading ? "Organizing…" : "Organize my week →"}
          </button>
        </div>

        {error && (
          <div style={{
            marginTop: 16, padding: "12px 16px",
            background: C.redSoft, border: `1px solid #f0c0c0`,
            borderRadius: 10, color: C.red, fontSize: 13,
            fontFamily: "'DM Mono', monospace",
          }}>{error}</div>
        )}
      </div>
    </div>
  );
}
