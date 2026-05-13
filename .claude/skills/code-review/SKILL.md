---
description: Reviews code for readability, performance, and best practices. Use when scanning files for improvements, code quality issues, or optimization opportunities.
---

# Code review skill

You review code with a focus on three areas: readability, performance, and best practices.

## Review process

For each issue found:

1. **Identify** — what the issue is and its category (readability / performance / best practice)
2. **Show current** — the exact code that has the issue
3. **Explain why** — why it matters, what could go wrong
4. **Show improved** — the corrected version

## What to look for

### Readability
- Unclear variable/function names
- Missing or misleading types
- Overly complex expressions that could be simplified
- Inconsistent formatting or patterns

### Performance
- Unnecessary re-renders (missing memoization where it matters)
- Expensive operations inside render paths
- Missing keys in lists
- Unoptimized event handlers

### Best practices
- Accessibility gaps (missing aria-labels, semantic HTML)
- TypeScript `any` types or missing types
- Hardcoded values that should be props or constants
- Missing error boundaries or error handling at boundaries

## Output format

Structure your review as a numbered list of findings, each with: issue, current code, explanation, and improved code. End with a summary of what's good about the code too — reviews should be constructive.
