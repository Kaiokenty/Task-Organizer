import { useState } from "react";
import { organizeTaskList as generateSchedule } from "./api.js";
import { C } from "./tokens.js";

const PRIORITIES = ["Low", "Medium", "High"];

function newRow() {
  return { id: Date.now() + Math.random(), name: "", deadline: "", hours: "", priority: "Medium", notes: "" };
}

function serializeRows(rows) {
  return rows
    .filter(r => r.name.trim())
    .map(r =>
      `Project: ${r.name}` +
      (r.deadline ? `\nDeadline: ${r.deadline}` : "") +
      (r.hours ? `\nEstimated hours: ${r.hours}` : "") +
      `\nPriority: ${r.priority}` +
      (r.notes.trim() ? `\nNotes: ${r.notes}` : "")
    )
    .join("\n\n");
}

function ModeToggle({ mode, onChange }) {
  return (
    <div style={{
      display: "inline-flex",
      background: C.border,
      borderRadius: 99,
      padding: 3,
      marginBottom: 32,
    }}>
      {["Structured", "Freeform"].map(m => (
        <button
          key={m}
          onClick={() => onChange(m)}
          style={{
            padding: "7px 20px",
            borderRadius: 99,
            border: "none",
            background: mode === m ? C.surface : "transparent",
            color: mode === m ? C.ink : C.inkMid,
            fontSize: 13,
            fontWeight: mode === m ? 600 : 400,
            fontFamily: "'Lora', Georgia, serif",
            cursor: "pointer",
            boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.10)" : "none",
            transition: "all 0.15s",
          }}
        >{m}</button>
      ))}
    </div>
  );
}

function StructuredTable({ rows, onChange }) {
  function updateRow(id, field, value) {
    onChange(rows.map(r => r.id === id ? { ...r, [field]: value } : r));
  }

  function addRow() {
    onChange([...rows, newRow()]);
  }

  function removeRow(id) {
    onChange(rows.filter(r => r.id !== id));
  }

  const inputBase = {
    background: C.bg,
    border: `1px solid ${C.border}`,
    borderRadius: 8,
    padding: "8px 10px",
    fontSize: 13,
    color: C.ink,
    fontFamily: "'Lora', Georgia, serif",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  const colLabel = {
    fontSize: 10,
    fontFamily: "'DM Mono', monospace",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: C.inkMid,
    paddingBottom: 6,
    display: "block",
  };

  return (
    <div>
      {/* Column headers */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 130px 90px 110px 2fr 32px",
        gap: 8,
        marginBottom: 6,
        paddingLeft: 2,
      }}>
        {["Project", "Deadline", "Hours", "Priority", "Notes", ""].map((h, i) => (
          <span key={i} style={colLabel}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map(row => (
          <div key={row.id} style={{
            display: "grid",
            gridTemplateColumns: "2fr 130px 90px 110px 2fr 32px",
            gap: 8,
            alignItems: "center",
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 10,
            padding: "10px 12px",
          }}>
            <input
              value={row.name}
              onChange={e => updateRow(row.id, "name", e.target.value)}
              placeholder="e.g. Science report"
              style={inputBase}
            />
            <input
              type="date"
              value={row.deadline}
              onChange={e => updateRow(row.id, "deadline", e.target.value)}
              style={inputBase}
            />
            <input
              type="number"
              min="0"
              value={row.hours}
              onChange={e => updateRow(row.id, "hours", e.target.value)}
              placeholder="e.g. 6"
              style={inputBase}
            />
            <select
              value={row.priority}
              onChange={e => updateRow(row.id, "priority", e.target.value)}
              style={{ ...inputBase, cursor: "pointer" }}
            >
              {PRIORITIES.map(p => <option key={p}>{p}</option>)}
            </select>
            <input
              value={row.notes}
              onChange={e => updateRow(row.id, "notes", e.target.value)}
              placeholder="Subtasks, context…"
              style={inputBase}
            />
            <button
              onClick={() => removeRow(row.id)}
              disabled={rows.length === 1}
              style={{
                width: 28, height: 28,
                border: `1px solid ${C.border}`,
                borderRadius: 6,
                background: "none",
                color: rows.length === 1 ? C.border : C.inkMid,
                cursor: rows.length === 1 ? "default" : "pointer",
                fontSize: 16, lineHeight: 1,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}
            >×</button>
          </div>
        ))}
      </div>

      <button
        onClick={addRow}
        style={{
          marginTop: 10,
          padding: "8px 16px",
          background: "none",
          border: `1px dashed ${C.border}`,
          borderRadius: 8,
          fontSize: 13,
          color: C.inkMid,
          cursor: "pointer",
          fontFamily: "'Lora', Georgia, serif",
        }}
      >+ Add project</button>
    </div>
  );
}

export default function InputScreen({ profile, onOrganize, onEditProfile }) {
  const [mode, setMode] = useState("Structured");
  const [rows, setRows] = useState([newRow()]);
  const [freeform, setFreeform] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const structuredReady = rows.some(r => r.name.trim());
  const freeformReady = freeform.trim().length > 0;
  const canSubmit = mode === "Structured" ? structuredReady : freeformReady;

  async function handleSubmit() {
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    const payload = mode === "Structured" ? serializeRows(rows) : freeform;
    try {
      const result = await generateSchedule(payload, profile);
      onOrganize(result);
    } catch (e) {
      setError(e.message || "Something went wrong. Check your API key or try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Lora', Georgia, serif" }}>
      {/* Nav */}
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

      {/* Main */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 500, color: C.ink, margin: "0 0 8px", letterSpacing: -0.5 }}>
          What are you working on?
        </h2>
        <p style={{ color: C.inkMid, fontSize: 15, margin: "0 0 28px", lineHeight: 1.6 }}>
          Add your projects and deadlines — we'll build a day-by-day schedule.
        </p>

        <ModeToggle mode={mode} onChange={setMode} />

        {mode === "Structured" ? (
          <StructuredTable rows={rows} onChange={setRows} />
        ) : (
          <textarea
            value={freeform}
            onChange={e => setFreeform(e.target.value)}
            placeholder="e.g. I need to write 5 poems by next Friday and finish a work report by Thursday..."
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
        )}

        <div style={{ marginTop: 16 }}>
          <button
            onClick={handleSubmit}
            disabled={loading || !canSubmit}
            style={{
              width: "100%", padding: "13px",
              background: loading || !canSubmit ? C.border : C.accent,
              border: "none", borderRadius: 10,
              color: loading || !canSubmit ? C.inkLight : "#fff",
              fontSize: 15, fontWeight: 600,
              fontFamily: "'Lora', Georgia, serif",
              cursor: loading || !canSubmit ? "not-allowed" : "pointer",
              transition: "background 0.2s",
            }}
          >
            {loading ? "Building…" : "Build my schedule →"}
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
