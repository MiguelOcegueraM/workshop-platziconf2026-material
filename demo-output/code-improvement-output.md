# Code improvement agent — output (fallback)

This is what the code-improvement agent produces when run on `HelloPlatziConf.tsx`.
Use this as a fallback if the live demo fails.

---

## Review of `src/components/HelloPlatziConf.tsx`

### 1. Accessibility: decorative element missing aria-hidden

**Current:**
```tsx
<div className="w-3 h-3 rounded-full bg-accent mx-auto mb-6"></div>
```

**Issue:** The decorative dot is visible to screen readers but carries no meaning.

**Improved:**
```tsx
<div className="w-3 h-3 rounded-full bg-accent mx-auto mb-6" aria-hidden="true" />
```

---

### 2. Accessibility: missing semantic landmark

**Current:**
```tsx
<div className="max-w-lg mx-auto text-center p-8">
```

**Issue:** The component's root element is a generic `<div>`. Using a `<section>` with `aria-labelledby` makes the component a navigable landmark.

**Improved:**
```tsx
<section className="max-w-lg mx-auto text-center p-8" aria-labelledby="hello-heading">
```

---

### 3. Best practice: hardcoded strings should be props

**Current:**
```tsx
<h1 className="text-4xl font-bold text-ink mb-3">
  Hola, Platzi Conf 👋
</h1>
```

**Issue:** Event name and year are hardcoded. Making them props costs nothing and makes the component reusable.

**Improved:**
```tsx
type Props = {
  eventName?: string;
  year?: number;
};

export function HelloPlatziConf({ eventName = "Platzi Conf", year = 2026 }: Props) {
  // ...
  <h1>Hola, {eventName} 👋</h1>
  <p>CDMX {year} · Skills y Subagents con Claude</p>
```

---

### 4. Best practice: inline `<span>` for code should use `<code>`

**Current:**
```tsx
<span className="font-mono text-accent">frontend-builder</span>
```

**Issue:** Semantic HTML — code references should use `<code>`, not `<span>`.

**Improved:**
```tsx
<code className="font-mono text-accent">frontend-builder</code>
```

---

### 5. UX: button has no state feedback

**Current:**
```tsx
<button onClick={() => alert("Funciona 🎉")}>Probar</button>
```

**Issue:** `alert()` blocks the UI thread and feels janky. A state change provides better feedback.

**Improved:**
```tsx
const [clicked, setClicked] = useState(false);
// ...
<button
  className={clicked ? "bg-accent/20 text-accent" : "bg-accent text-white hover:bg-accent/90"}
  onClick={() => setClicked(true)}
  aria-label={clicked ? "Ya probado" : "Probar el componente"}
>
  {clicked ? "Funciona 🎉" : "Probar"}
</button>
```

---

## Summary

**5 issues found:** 2 accessibility, 2 best practices, 1 UX improvement.

**What's already good:**
- Clean Tailwind usage with the design system colors
- Simple, readable component structure
- Good visual hierarchy
