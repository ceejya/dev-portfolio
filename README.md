# John Ojasanya — Portfolio

A single-page portfolio built with Next.js App Router, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then run it with `npm run start`.
Set `NEXT_PUBLIC_SITE_URL` to the deployed site origin before building to produce absolute social sharing image URLs.

## Update portfolio content

Edit `src/data/portfolio.ts` to update the biography, experience, project details, technology groups and profile links. The project list is the sole source for the four project cards.

## Add or replace the CV

Place the verified PDF at `public/John-Ojasanya-CV.pdf`. The portfolio links directly to that file for download. The source CV was provided as `Updated_CV_Ojasanya_John.pdf` in the project root.

## Contact email

The contact form sends messages from the server through Gmail SMTP. Set `EMAIL_USER` and `EMAIL_PASS` in `.env.local` for local development and as server-only environment variables in production. `.env.local` is ignored by Git; `.env.example` lists the required names. The form uses the sender address as the destination and sets the visitor's address as `Reply-To`.

The provided password is a Gmail app password, not a Resend API key. Resend SMTP requires a Resend API key and a verified sending domain. If switching to Resend, replace the mail transport and configure its API key as a server-only environment variable.
