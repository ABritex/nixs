import { createFileRoute } from '@tanstack/react-router'
import { Hero } from "@/features/landing-page"
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, canonicalLink, seo, webPageJsonLd } from '#/lib/seo'

export const Route = createFileRoute('/')({
    head: () => ({
        meta: [
            ...seo({
                title: SITE_TITLE,
                description: SITE_DESCRIPTION,
                url: `${SITE_URL}/`,
                type: 'profile',
                keywords:
                    'Nicholas Abeleda, full-stack developer, web developer, React, TypeScript, Node.js, PostgreSQL, TanStack Start, portfolio, Philippines',
            }),
        ],
        links: [canonicalLink('/')],
        scripts: [
            {
                type: 'application/ld+json',
                children: JSON.stringify(
                    webPageJsonLd({
                        title: SITE_TITLE,
                        description: SITE_DESCRIPTION,
                        path: '/',
                        type: 'ProfilePage',
                    }),
                ),
            },
        ],
    }),
    component: Home,
})

function Home() {
    return (
        <div className="text-foreground font-mono">
            <Hero />
        </div>
    )
}
