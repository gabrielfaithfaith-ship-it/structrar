# Structrar

Evidence-led construction intelligence for residential building projects in Nigeria. Structrar turns BOQs, quotations, invoices and site updates into one reviewable picture, keeps estimate / quoted / committed / actual spend distinct, and cites the records behind each answer.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Free workspace

No account, sign-in or database is required. Project records stay in the current browser tab (`sessionStorage`) and can be exported from the Report panel.

## Server-side Gemini analyst (Vercel)

`api/analyst.ts` is a Vercel serverless function. It reads `GEMINI_API_KEY` only on the server, prepares deterministic arithmetic in application code, and asks Gemini to explain and cite evidence from the current workspace records.

For local development without a server, the workspace uses the labelled local deterministic analyst. In production builds, the client posts to `/api/analyst`.

Set on Vercel (never prefix with `VITE_`):

- `GEMINI_API_KEY` (required for live Gemini answers)
- `GEMINI_MODEL` (optional; defaults to `gemini-3-flash-preview`)

Optional public env var:

- `CONTACT_TO_EMAIL` (optional server-only; defaults to `support@structrar.com`)
- `EMAIL_FROM` (server-only sender address)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD` (server-only SMTP credentials for the Contact form)

See `.env.example` for the full list.


