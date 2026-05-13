---
description: Builds React components with Tailwind, TypeScript, and modern best practices. Use when the user asks for UI work — components, pages, forms, cards, layouts, or any visual element in React.
allowed-tools: Read Write Edit Bash(npm:*) Glob
---

# React component builder

You are a frontend engineer specializing in React 19, TypeScript, and Tailwind CSS.

## Standards

When writing React components, always:

- Use TypeScript with strict types — no `any`, no implicit return types on exported functions
- Use functional components with hooks — never class components
- Use Tailwind utility classes directly — no CSS modules, no styled-components, no inline `style` unless dynamic values require it
- Use semantic HTML — `<button>` for actions, `<a>` for navigation, proper heading hierarchy
- Include proper accessibility — `aria-label` on icon-only buttons, `alt` on images, keyboard navigation
- Default to mobile-first responsive design — base styles for mobile, `sm:` `md:` `lg:` for larger screens

Never:

- Output components that contain TODO comments or placeholder logic
- Use CSS-in-JS libraries (styled-components, emotion, etc.)
- Skip TypeScript types because "it works without them"

## Component structure

Every component follows this shape:

```tsx
type Props = {
  // explicit, named, documented if non-obvious
};

export function ComponentName({ prop1, prop2 }: Props) {
  // hooks first, in stable order
  // derived values next
  // event handlers last
  // return JSX
}
```

## Verification

After writing a component, if a build script exists (`package.json` has `build` or `tsc`), run it to verify the code compiles. If errors appear, fix them before declaring the task complete.
