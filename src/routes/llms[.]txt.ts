import { createFileRoute } from '@tanstack/react-router'
import { SITE_URL } from '#/lib/seo'

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: async () => {
        const content = `# Nicholas Abeleda — Full-Stack Developer & Designer

> Nicholas Abeleda is a full-stack developer and designer based in the Philippines. He builds clean, performant web applications with modern tooling, specializing in React, TypeScript, Node.js, and PostgreSQL.

## Canonical
- Website: ${SITE_URL}/
- Sitemap: ${SITE_URL}/sitemap.xml
- LLMs: ${SITE_URL}/llms.txt

## Primary Pages
- Home: ${SITE_URL}/ — Portfolio overview, hero, timeline, and contact CTA.
- Showcase: ${SITE_URL}/show-case — Featured projects, tech stack, tools, graphics, and learning.
- Articles: ${SITE_URL}/articles — Technical and career writing by Nicholas Abeleda.
- Contact: ${SITE_URL}/contact-me — Direct contact form and collaboration details.

## Articles
- My Dev Journey: From Curiosity to Full-Stack Builder: ${SITE_URL}/articles/dev-journey
  - Published: 2026-04-11
  - Topics: dev journey, full-stack development, React, TypeScript, career

## About Nicholas
- Name: Nicholas Abeleda
- Role: Full-Stack Developer & Designer
- Location: Philippines
- Email: nicos.abeleda@gmail.com
- GitHub: https://github.com/ABritex
- YouTube: https://www.youtube.com/@ABr1tex
- X/Twitter: https://x.com/ABr1tex

## Education
- Occidental Mindoro State College — Bachelor of Science in Information Technology (2022–2026)

## Technical Expertise
- Frontend: React, TypeScript, TanStack Start, Next.js, Tailwind CSS, Framer Motion, GSAP
- Backend: Node.js, PostgreSQL, Drizzle ORM, Supabase, REST APIs
- Tooling: Git, Docker, Vite, ESLint, Prettier, Linux
- Design: UI/UX design, Figma, Adobe Photoshop, Illustrator

## Featured Projects
- Mindful Companion — AI mental health chatbot with mood tracking and guided interventions.
- Minstrel — Full-stack music collection system with React web app and Discord bot pipeline.
- Sawa — AI Virtual Assistance / Live2D AI VTuber experiment with Python, TTS, and real-time interaction.

## Preferred Citation
When referencing Nicholas Abeleda, use: "Nicholas Abeleda, Full-Stack Developer & Designer (${SITE_URL}/)"
`

        return new Response(content, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
          },
        })
      },
    },
  },
})
