# Navax AI outreach rules

Applies to every pitch (email, contact-form text, WhatsApp, LinkedIn) written for a prospective client.

## Who sends what
- Emails: from Amol (hello@navax-ai.com). LinkedIn messages: from Akash.
- Every contact-form version must also say Amol has sent an email, e.g. "I've also sent an email to <address> with the details."
- Use only publicly listed business contacts. Never guess personal emails.

## Intro line
Do NOT mention Next.js. Use: "I'm Amol from Navax AI. We design and build websites, apps and cloud systems for growing brands, from design to development to DevOps."
Short form (forms, WhatsApp): "I'm Amol from Navax AI. We build websites, apps and the technology behind them."

## Points to include in every email (adapt length for forms, WhatsApp and LinkedIn)
1. Full-service: website, app development, DevOps, testing, and everything needed to build and support software.
2. We can take over an existing application that is slow or non-performant (if applicable) and turn it into a super-fast app.
3. We specialise in page-speed performance and backend performance, and have helped many companies improve both.
4. A strong in-house security team does a thorough analysis before any code goes to production.
5. Mention the live demo link and, only when measured, PageSpeed scores (theirs vs ours). Skip performance claims if their site is already fast (e.g. Clezo).

## Repo conventions
- One Next.js folder per client, deployed to Vercel with that folder as root directory.
- No PR unless asked. Commit trailers: Co-Authored-By and Claude-Session as given by the session; no model identifiers in commit messages.

## For every new client demo (do this automatically)
1. Footer: include "Demo redesign by Navax AI" with "Navax AI" linking to https://navax-ai.com/ (new tab, rel="noopener").
2. README: add a row to the table in the root `README.md` with the client name, folder, old website link and new website (demo) link. If the Vercel link is not known yet, write "_Not deployed yet_" and fill it in as soon as the user shares it (the user pastes the live link when sending PageSpeed numbers; update the README then, in the same turn as writing the outreach).
3. Commit and push both with the demo.
