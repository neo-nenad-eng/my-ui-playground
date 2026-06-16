# my-ui-playground

A hands-on **Tailwind CSS v4 component playground** built with React + TypeScript + Vite. It serves two purposes: a live demo app that showcases Tailwind patterns and reusable components, and a Storybook + Vitest component library for development and testing.

---

## What's inside

### Demo app (`npm run dev`)

A single-page showcase with a sticky navbar and anchor-linked sections:

| Section | What it shows |
|---|---|
| **Workshop** | Experimental / in-progress work area |
| **Custom theme** | Tailwind v4 CSS-based theme customisation (`@theme`) |
| **Utilities** | Custom utility classes defined via `@utility` |
| **Typography** | Font sizes, weights, tracking, and line heights |
| **Gradients** | Text and background gradient patterns |
| **Effects** | Shadows, blur, ring, and transition effects |
| **Buttons** | Button variants and sizes |
| **Inputs** | Text input and form input styles |
| **Cards** | Card layout patterns |
| **Forms** | Full form compositions |

### Component library (`npm run storybook`)

Reusable, typed components with Storybook stories and Vitest browser tests:

| Component | Stories |
|---|---|
| `Button` | Default, variants, sizes |
| `Card` | Default, with image, clickable |
| `Checkbox` | Default, checked, disabled |
| `Input` | Default, with label, error state |

---

## Getting started

```bash
npm install
```

### Run the demo app

```bash
npm run dev
# → http://localhost:5173
```

### Run Storybook

```bash
npm run storybook
# → http://localhost:6006
```

### Run component tests

Tests run in a real Chromium browser via Playwright, driven by Vitest:

```bash
npx vitest
```

### Lint & format

```bash
npm run lint          # ESLint
npx prettier --write . # Prettier (Tailwind class sorting included)
```

### Build

```bash
npm run build          # Production build
npm run build-storybook # Static Storybook export
```

---

## Stack

| Tool | Role |
|---|---|
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite 8](https://vite.dev) | Dev server + bundler |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling — CSS-first config via `@theme` |
| [Storybook 10](https://storybook.js.org) | Component development & docs |
| [Vitest 4](https://vitest.dev) + [Playwright](https://playwright.dev) | Browser-based component tests |
| [Prettier](https://prettier.io) + `prettier-plugin-tailwindcss` | Formatting + automatic class sorting |
