# Frontend builder agent — output (fallback)

This is what the frontend-builder agent produces when you type:
```
build a hello platzi conf component using the frontend-builder subagent
```

Use this as a fallback if the live demo fails.

---

## Agent summary

Created `src/components/HelloPlatziConf.tsx` — a greeting component for the Platzi Conf CDMX 2026 workshop.

**What it does:**
- Displays a greeting heading with event name
- Shows a list of the skills/subagents used to create it (meta!)
- Has a "Probar" button to prove it works
- Uses the design system colors (cream, ink, muted, accent)

**Files created:**
- `src/components/HelloPlatziConf.tsx`

**Build status:** ✅ Compiles clean (`npm run build` passed)

---

## The component code

```tsx
export function HelloPlatziConf() {
  return (
    <div className="max-w-lg mx-auto text-center p-8">
      <div className="w-3 h-3 rounded-full bg-accent mx-auto mb-6"></div>
      <h1 className="text-4xl font-bold text-ink mb-3">
        Hola, Platzi Conf 👋
      </h1>
      <p className="text-lg text-muted mb-8">
        CDMX 2026 · Skills y Subagents con Claude
      </p>
      <div className="bg-white/60 rounded-lg p-6 text-left space-y-3">
        <p className="text-sm text-muted">Este componente fue creado con:</p>
        <ul className="text-sm text-ink space-y-1">
          <li>→ Un subagent llamado <span className="font-mono text-accent">frontend-builder</span></li>
          <li>→ Que cargó el skill <span className="font-mono text-accent">react-builder</span></li>
          <li>→ Y el skill <span className="font-mono text-accent">design-system</span></li>
        </ul>
      </div>
      <button
        className="mt-6 px-6 py-2.5 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors"
        onClick={() => alert("Funciona 🎉")}
      >
        Probar
      </button>
    </div>
  );
}
```
