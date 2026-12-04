# Blueprint Co.

This is my submission for the Next.js Developer Internship task: a one-page homepage for a made-up design agency.

I wanted the site to look like what the agency says it does: plan first, build second. So the whole page is styled like an architect's drawing set. The hero is a building elevation that draws itself line by line, the portfolio shows mockups of made-up client work, and each project card has a little title block like the corner of a drawing sheet. Hovering a card tells you what the agency did for that client. Dark mode is the classic white-on-blue blueprint; light mode is drafting paper.

## Running it

You need Node 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` and then `npm start`.

## What I used

- Next.js 14 with the App Router and TypeScript
- Tailwind CSS 3
- `next/font` (Barlow and Barlow Condensed) and `next/image`
- No templates or component libraries

## How the code is organised

```
app/               layout (fonts, SEO metadata), page, global styles
components/        one file per section, plus small reusable pieces
  Hero, Services, Portfolio, Contact     the four sections
  ServiceCard, SectionHeading            reused inside the sections
  HeroDrawing, ThemeToggle, ContactForm  the interactive or animated bits
data/content.ts    all the text, so the components only deal with layout
public/portfolio/  the six project previews (SVG mockups)
```

Only `ContactForm` and `ThemeToggle` are client components. Everything else is rendered on the server.

## Things worth knowing

- **Dark mode** remembers your choice and follows your system setting the first time. A tiny script in `layout.tsx` applies it before the page paints, so there is no white flash.
- **Contact form** checks the name, the email format and the message length, and shows a success message. It does not send anything anywhere because the task has no backend. In a real project the submit handler would call an API route.
- **Animation:** there is only one, the hero drawing. It is switched off if the visitor has "reduce motion" turned on.
- **Content is made up:** the agency, the projects and the client names are placeholders. The previews are SVG mockups I drew, not real client work. They use `unoptimized` on `next/image` because SVGs are already tiny vector files.

## Deploying

Push the repo to GitHub, import it on Vercel and keep the default settings.
