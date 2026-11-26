import { createFileRoute } from '@tanstack/react-router'
import { Contact } from "@/features/contact"
import { SITE_URL, breadcrumbJsonLd, canonicalLink, seo, webPageJsonLd } from '#/lib/seo'

const PAGE_TITLE = 'Contact — Nicholas Abeleda'
const PAGE_DESCRIPTION =
  'Get in touch with Nicholas Abeleda for full-stack development, web projects, collaborations, or opportunities.'

export const Route = createFileRoute('/contact-me')({
  head: () => ({
    meta: [
      ...seo({
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        url: `${SITE_URL}/contact-me`,
        keywords:
          'contact Nicholas Abeleda, hire full-stack developer, web developer Philippines, React developer, collaboration',
      }),
    ],
    links: [canonicalLink('/contact-me')],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(
          webPageJsonLd({
            title: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            path: '/contact-me',
            type: 'ContactPage',
          }),
        ),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact-me' },
          ]),
        ),
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="w-full max-w-6xl mx-auto px-4 py-20">
      <Contact />
    </main>
  )
}
