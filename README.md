# M.H. Saboo Siddik College — LC Application

A responsive React + TypeScript frontend prototype for the college Leaving Certificate application.

## Routes

- `/login` — College-branded sign-in screen. Google sign-in is intentionally simulated.
- `/application` — Student details and required document upload form.
- All other paths redirect to `/login`; there is no homepage.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Prototype notes

- Authentication is bypassed: the Google button navigates directly to the application form.
- The form validates required student fields and accepts PDF uploads up to 10 MB each.
- Submitting displays a local confirmation only. No student information or documents are sent or persisted.
- Replace the placeholder MHSS mark with the official college logo when supplied.
- The interface uses reusable, shadcn-inspired UI primitives and Lucide icons, with design tokens in `src/styles.css`.
