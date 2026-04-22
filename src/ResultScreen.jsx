import { useState } from "react";
import { C, TYPE_META, EFFORT_COLOR } from "./tokens.js";

function TaskRow({ task }) {
  const meta = TYPE_META[task.type] || TYPE_META.admin;
  const effortColor = EFFORT_COLOR[task.effort] || C.inkMid;

  return (
    <div style={{
      display: "flex", gap: 12, padding: "12px 0",
      borderBottom: `1px solid ${C.border}`,
    }}>
      <span style={{
        width: 28, height: 28, borderRadius: 8,
        background: meta.bg, display: "flex",
        alignItems: "center", justifyContent: "center",
        fontSize: 14, flexShrink: 0,
      }}>{meta.icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 3 }}>
          <span style={{ fontWeight: 600, fontSize: 14, color: C.ink }}>{task.task}</span>
          <span style={{
            fontSize: 10, padding: "2px 8px", borderRadius: 99,
            color: effortColor, background: `${effortColor}18`,
            fontFamily: "'DM Mono', monospace", letterSpacing: 1,
            textTransform: "uppercase", flexShrink: 0,
          }}>{task.effort}</span>
        </div>
        <p style={{ margin: 0, fontSize: 12, color: C.inkMid, lineHeight: 1.5 }}>{task.why}</p>
      </div>
    </div>
  );
}

function DayCard({ day, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div style={{
      background: C.surface,
      border: `1px solid ${open ? C.accent + "55" : C.border}`,
      borderRadius: 14,
      marginBottom: 12,
      overflow: "hidden",
      transition: "border-color 0.2s",
      boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
    }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 20px", cursor: "pointer",
        }}
      >
        <div>
          <div style={{ fontWeight: 600, fontSize: 16, color: C.ink }}>{day.day}</div>
          <div style={{ fontSize: 12, color: C.inkMid, fontFamily: "'DM Mono', monospace" }}>
            {day.date} · {day.label}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 12, color: C.inkLight, fontFamily: "'DM Mono', monospace" }}>
            {day.tasks?.length} tasks
          </span>
          <span style={{
            color: C.inkLight, fontSize: 20,
            transform: open ? "rotate(90deg)" : "none",
            transition: "transform 0.2s", display: "inline-block",
          }}>›</span>
        </div>
      </div>

      {open && (
        <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${C.border}` }}>
          <p style={{
            margin: "14px 0 14px",
            padding: "10px 14px",
            background: C.accentSoft,
            borderRadius: 8,
            fontSize: 13, color: C.accent,
            lineHeight: 1.5,
          }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 1, marginRight: 6 }}>FOCUS</span>
            {day.priority_focus}
          </p>

          <div>
            {day.tasks?.map((t, i) => <TaskRow key={i} task={t} />)}
          </div>

          {day.risk && (
            <div style={{
              marginTop: 14, padding: "10px 14px",
              background: C.yellowSoft, borderRadius: 8,
              fontSize: 13, color: C.yellow, lineHeight: 1.5,
            }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 1, marginRight: 6 }}>⚠ RISK</span>
              {day.risk}
            </div>
          )}

          {day.insight && (
            <div style={{
              marginTop: 8, padding: "10px 14px",
              background: C.greenSoft, borderRadius: 8,
              fontSize: 13, color: C.green, lineHeight: 1.5,
            }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 1, marginRight: 6 }}>→ TIP</span>
              {day.insight}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ResultScreen({ result, onReset }) {
  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Lora', Georgia, serif" }}>
      <div style={{
        padding: "16px 32px",
        borderBottom: `1px solid ${C.border}`,
        background: C.surface,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 24, height: 24, background: C.accent, borderRadius: 6 }} />
          <span style={{ fontWeight: 600, fontSize: 16, color: C.ink }}>Dayframe</span>
        </div>
        <button
          onClick={onReset}
          style={{
            background: "none", border: `1px solid ${C.border}`,
            borderRadius: 99, padding: "6px 14px",
            fontSize: 13, color: C.inkMid, cursor: "pointer",
            fontFamily: "'Lora', Georgia, serif",
          }}
        >
          ← New list
        </button>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px 60px" }}>
        {result.summary && (
          <div style={{
            padding: "20px 24px",
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 14,
            marginBottom: 24,
            fontSize: 15, color: C.inkMid,
            lineHeight: 1.7, fontStyle: "italic",
            boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          }}>
            {result.summary}
          </div>
        )}

        {result.days?.map((day, i) => (
          <DayCard key={i} day={day} defaultOpen={i === 0} />
        ))}

        {result.critical_path && (
          <div style={{
            marginTop: 20, padding: "20px 24px",
            background: C.purpleSoft,
            border: `1px solid ${C.purple}33`,
            borderRadius: 14,
            fontSize: 14, color: C.purple, lineHeight: 1.7,
          }}>
            <div style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 10, letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 8, color: C.purple,
            }}>Critical Path</div>
            {result.critical_path}
          </div>
        )}
      </div>
    </div>
  );
}
