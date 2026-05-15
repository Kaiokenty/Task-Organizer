# CLAUDE.md — Dayframe (Task Organizer)

## Project overview

Dayframe is a single-page React app that turns an unstructured task list into a personalized day-by-day schedule. It calls the Anthropic Claude API directly from the browser and returns a structured JSON schedule rendered as collapsible day cards.

The app has **no backend, no router, no state management library, and no CSS framework**. All styling is inline via a design-token object.

---

## Repository structure

```
Task-Organizer/
├── index.html          # Single HTML shell — mounts <div id="root">
├── vite.config.js      # Vite config (React plugin only, no overrides)
├── package.json        # Dependencies: react, react-dom; devDep: vite, @vitejs/plugin-react
├── .env.example        # Shows required env var: VITE_ANTHROPIC_API_KEY
└── src/
    ├── main.jsx        # Entry point — StrictMode + createRoot
    ├── App.jsx         # Root component — screen router (profile → input → result)
    ├── ProfileScreen.jsx   # Step 1: collect name, role, goals
    ├── InputScreen.jsx     # Step 2: structured table or freeform textarea
    ├── ResultScreen.jsx    # Step 3: render AI-generated schedule
    ├── api.js          # Anthropic API call — serializes input, parses JSON response
    ├── prompt.js       # System prompt builder — injects profile + today's date
    └── tokens.js       # Design tokens: colors (C), task type metadata, effort colors
```

---

## Screen flow

```
ProfileScreen  →  InputScreen  →  ResultScreen
   (profile)      (task list)     (schedule)
```

State lives entirely in `App.jsx`:
- `screen`: `"profile"` | `"input"` | `"result"`
- `profile`: `{ name, role, goals }`
- `result`: parsed JSON from the Claude API

Screens communicate upward through callback props (`onSave`, `onOrganize`, `onEditProfile`, `onReset`). No context, no shared state store.

---

## API integration (`src/api.js`, `src/prompt.js`)

- Calls `https://api.anthropic.com/v1/messages` directly from the browser.
- Requires the `anthropic-dangerous-direct-browser-access: true` header (direct browser CORS opt-in).
- Model: `claude-sonnet-4-20250514` with `temperature: 0.2` and `max_tokens: 1000`.
- The API key is injected at build time via `import.meta.env.VITE_ANTHROPIC_API_KEY` — it is exposed in the browser bundle. Do not use a production key.
- The system prompt (built by `buildSystemPrompt`) injects the user's profile and today's date so Claude can resolve relative day names (e.g. "Monday") to calendar dates.
- The model is instructed to return **only valid JSON** — no markdown fences. `api.js` strips any stray backticks before `JSON.parse`.

**Expected API response shape:**

```json
{
  "summary": "string",
  "days": [
    {
      "day": "Monday",
      "date": "Apr 22",
      "label": "string",
      "priority_focus": "string",
      "tasks": [
        {
          "task": "string",
          "why": "string",
          "effort": "low | medium | high",
          "type": "study | project | admin | exam | creative | meeting | errand | health"
        }
      ],
      "risk": "string",
      "insight": "string"
    }
  ],
  "critical_path": "string"
}
```

---

## Design system (`src/tokens.js`)

All styling is **inline styles** — no CSS files, no Tailwind, no CSS modules.

**`C`** — the single color palette object:

| Token | Value | Usage |
|---|---|---|
| `C.bg` | `#f7f4ef` | Page background (warm off-white) |
| `C.surface` | `#ffffff` | Cards, nav, inputs |
| `C.border` | `#e2ddd6` | All borders |
| `C.ink` | `#1a1814` | Primary text |
| `C.inkMid` | `#6b6760` | Secondary text, labels |
| `C.inkLight` | `#a8a49c` | Disabled / tertiary |
| `C.accent` | `#c8521a` | CTA buttons, active state, brand color |
| `C.accentSoft` | `#fdf0e8` | Accent backgrounds |
| `C.green/greenSoft` | — | Tips, creative tasks, health tasks |
| `C.yellow/yellowSoft` | — | Risk warnings, meeting tasks |
| `C.red/redSoft` | — | Error states, exam tasks, high effort |
| `C.purple/purpleSoft` | — | Critical path, study tasks |

**`TYPE_META`** — maps task `type` string → `{ icon, color, bg }` for `TaskRow`.

**`EFFORT_COLOR`** — maps `"low" | "medium" | "high"` → color for the effort badge.

When adding new UI: import `{ C }` from `./tokens.js` and use inline style objects. Do not introduce a CSS file or utility classes.

---

## Fonts

Fonts are loaded via a Google Fonts `@import` injected as a `<style>` tag inside `ProfileScreen`. Both fonts are used throughout all screens:

- **Lora** (serif, weights 400/500/600) — body text, labels, buttons
- **DM Mono** (monospace, weights 400/500) — metadata badges, code-like labels (FOCUS, RISK, TIP)

---

## InputScreen modes

`InputScreen` supports two input modes toggled by `ModeToggle`:

- **Structured** — a dynamic table of rows (`StructuredTable`). Each row has: project name, deadline (date picker), estimated hours, priority (Low/Medium/High), and notes. Rows are serialized to a plain-text block via `serializeRows` before being sent to the API.
- **Freeform** — a monospaced textarea for natural language input.

Both modes produce the same string payload sent to `organizeTaskList`.

---

## Development setup

```bash
# 1. Install dependencies
npm install

# 2. Set up the API key
cp .env.example .env
# Edit .env and add your Anthropic API key

# 3. Start dev server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

Required environment variable:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

---

## Key conventions

- **No CSS files** — all styling via inline style objects using tokens from `tokens.js`.
- **No routing library** — screen switching is done by `App.jsx` state (`screen` variable).
- **No global state** — all state is local to the component that owns it, lifted to `App` when shared.
- **No test suite** — there are currently no unit or integration tests.
- **`.jsx` extension required** — all React component files use `.jsx`. Vite is configured to handle this.
- **ES modules throughout** — `package.json` sets `"type": "module"`.
- **Functional components only** — no class components.
- **No TypeScript** — the project is plain JavaScript/JSX.

---

## Adding a new task type

1. Add the type string to the prompt's `"type"` enum in `src/prompt.js`.
2. Add a matching entry to `TYPE_META` in `src/tokens.js` with `icon`, `color`, and `bg`.

## Adding a new screen

1. Create `src/YourScreen.jsx`, import `{ C }` from `./tokens.js`.
2. Add a new `screen` value to `App.jsx` state.
3. Add the conditional render branch in `App.jsx` and thread callback props as needed.

## Changing the AI model or parameters

Edit `src/api.js` — update `model`, `max_tokens`, or `temperature` in the `JSON.stringify` body. If the response structure changes, update the prompt contract in `src/prompt.js` and the rendering logic in `src/ResultScreen.jsx`.
