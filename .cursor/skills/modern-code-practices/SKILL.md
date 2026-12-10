---
name: modern-code-practices
description: |
  Applies project baseline and language-specific modern patterns when writing or reviewing HTML, CSS, JavaScript, TypeScript, or Python. Use when the task touches markup, styles, frontend logic, types, scripts, legacy APIs, Baseline compatibility, or best-practice refactors—not for pure config, copy-only edits, or backend infra unless Python appears.
---

# Modern code practices (Ninety Two E-Sports)

Steer implementations and reviews toward **MDN Baseline 2024** and native platform APIs. This repo’s agent rule `.cursor/rules/baseline.mdc` sets the Baseline target; follow it.

## Division of labor with Modern Web Guidance

| Skill                                                             | Role                                                                                                                                                     |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`modern-web-guidance`** (`.agents/skills/modern-web-guidance/`) | **First** for HTML/CSS/clientside UI: `npx -y modern-web-guidance@latest search` → `retrieve` for platform patterns (dialogs, forms, motion, CWV, etc.). |
| **`modern-code-practices`** (this skill)                          | Static baseline, stack conventions, review checklist, and **Python** when it appears. Does not replace MWG for deep UI platform guides.                  |

If both apply: run MWG search/retrieve for the UI capability, then align with this skill’s stack and Baseline rules.

## Stack (this repo)

- **Build:** Vite 6, ESM (`"type": "module"`), `import`/`export` only in app code
- **UI:** React 18 (function components, hooks), React Router 7
- **Styles:** Tailwind CSS 4 (`@tailwindcss/vite`), CSS Modules where used
- **Types:** TypeScript `strict` (`tsconfig.app.json`); paths `@/`, `@assets/`
- **Tests:** Vitest; **lint:** ESLint 9 + Prettier

Prefer features that meet **Baseline 2024**; document intentional exceptions and fallbacks.

## Cross-cutting rules

1. **Prefer the platform** over polyfills or libraries when Baseline 2024 covers the need (see MWG for specifics).
2. **No legacy module systems** in app code (`require`, IIFE bundles, global script tags for app logic).
3. **Accessibility by default:** keyboard, focus, labels, landmarks, meaningful names—not only color.
4. **Performance habits:** avoid layout thrashing, prefer `async`/`await`, lazy-load heavy routes/media when appropriate.
5. **Match existing conventions:** feature folders, `@/` imports, Spanish UI copy vs English internal names (`docs/CONVENTIONS.md`).

## HTML

- Use **semantic** elements (`header`, `nav`, `main`, `section`, `article`, `button`, `dialog`, `details`) instead of generic `div`/`span` for structure and controls.
- **One `h1` per document view**; heading levels do not skip.
- **Images:** `alt` text (empty `alt=""` only for decorative); `width`/`height` or aspect ratio to limit CLS when applicable.
- **Scripts:** app code via Vite entry (`type="module"`); defer non-critical third-party scripts; avoid inline handlers (`onclick="..."`).
- **Forms:** associate `<label>`, use native `input` types; prefer native validation attributes before custom JS.

## CSS

- **Layout:** Flexbox and Grid first; **container queries** for component-level responsiveness when breakpoints are local.
- **Logical properties:** `margin-inline`, `padding-block`, `inset-inline` instead of physical left/right/top/bottom when directionality matters.
- **Modern units:** `rem`/`em` for type; `dvh`/`svh` where mobile viewport height matters; avoid magic numbers when tokens exist.
- **Tailwind 4:** use utility composition and `@theme` / design tokens; avoid fighting utilities with long `!important` chains—fix structure or extract a module.
- **Motion:** respect `prefers-reduced-motion` (project accessibility feature already handles user prefs—stay consistent).
- **Avoid:** float layouts for page structure, excessive `@import` chains, deep selector wars.

## JavaScript

- **ES modules** only; top-level `await` only where Vite/async boundaries allow.
- **`async`/`await`** with `try`/`catch` at boundaries; prefer `Promise.all` for independent parallel work.
- **No `var`**; `const` by default, `let` when reassigned.
- **DOM:** prefer declarative React; direct DOM only in refs/effects when necessary.
- **Events:** listeners cleaned up in effects; passive listeners for scroll/touch when not calling `preventDefault`.
- **Avoid:** `document.write`, synchronous XHR patterns, mutating frozen props, implicit globals.

## TypeScript

- Honor **`strict`**: explicit types on public APIs; narrow unions with type guards.
- **Avoid `any`**; use `unknown` + narrowing, generics, or narrow casts at framework boundaries (e.g. new HTML attributes) with a short comment.
- **React:** typed props interfaces; `ReactNode` for children; event types from `React.*` handlers.
- **Imports:** type-only `import type` when appropriate; no unused symbols (`noUnusedLocals` / `noUnusedParameters`).
- **Avoid:** `// @ts-ignore` without justification; enums when `as const` objects suffice.

## Python

Used sparingly in tooling/scripts if added later; when editing Python:

- **3.10+** syntax; **`pathlib.Path`** over `os.path` string juggling.
- **Type hints** on public functions; `list[str]`, `dict[str, int]`, `X | None`.
- **`if __name__ == "__main__":`** for runnable scripts; context managers for files and locks.
- **Avoid:** bare `except:`, mutable default arguments, legacy `%` formatting for new code (prefer f-strings).

## Review checklist (quick)

- [ ] Baseline 2024–aligned or exception documented
- [ ] Semantic HTML and keyboard path
- [ ] TS strict—no stray `any`
- [ ] Tailwind/CSS consistent with layout approach
- [ ] UI platform detail delegated to MWG when non-trivial

## More examples

See [reference.md](reference.md) for old-vs-modern snippets.
