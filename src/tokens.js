export const C = {
  bg: "#f7f4ef",
  surface: "#ffffff",
  border: "#e2ddd6",
  ink: "#1a1814",
  inkMid: "#6b6760",
  inkLight: "#a8a49c",
  accent: "#c8521a",
  accentSoft: "#fdf0e8",
  green: "#1a6b3c",
  greenSoft: "#e8f5ee",
  yellow: "#8a6a00",
  yellowSoft: "#fdf8e8",
  red: "#8a1a1a",
  redSoft: "#fdf0f0",
  purple: "#4a1a8a",
  purpleSoft: "#f0eafd",
};

export const TYPE_META = {
  study:    { icon: "📖", color: C.purple,  bg: C.purpleSoft },
  project:  { icon: "🔨", color: C.accent,  bg: C.accentSoft },
  admin:    { icon: "📋", color: C.inkMid,  bg: "#f0ede8" },
  exam:     { icon: "⚡", color: C.red,     bg: C.redSoft },
  creative: { icon: "✍️", color: C.green,   bg: C.greenSoft },
  meeting:  { icon: "🤝", color: C.yellow,  bg: C.yellowSoft },
  errand:   { icon: "🏃", color: C.inkMid,  bg: "#f0ede8" },
  health:   { icon: "💚", color: C.green,   bg: C.greenSoft },
};

export const EFFORT_COLOR = {
  low: C.green,
  medium: C.yellow,
  high: C.red,
};
