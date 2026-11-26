import { createFileRoute } from '@tanstack/react-router'
import { FeaturedWork, TechStack, ToolsGrid, GraphicsShowcase, LearningSection } from "@/features/showcase"
import { PROJECTS } from '#/features/showcase/constants'
import { SITE_URL, breadcrumbJsonLd, canonicalLink, seo, webPageJsonLd } from '#/lib/seo'

const PAGE_TITLE = 'Showcase — Nicholas Abeleda'
const PAGE_DESCRIPTION =
    'Explore projects, tech stack, tools, and graphic design work by Nicholas Abeleda — full-stack developer building web apps, bots, and interactive experiences.'

export const Route = createFileRoute('/show-case')({
    head: () => ({
        meta: [
            ...seo({
                title: PAGE_TITLE,
                description: PAGE_DESCRIPTION,
                url: `${SITE_URL}/show-case`,
                keywords:
                    'Nicholas Abeleda projects, portfolio showcase, React projects, TypeScript, full-stack developer, web development, graphic design',
            }),
        ],
        links: [canonicalLink('/show-case')],
        scripts: [
            {
                type: 'application/ld+json',
                children: JSON.stringify(
                    webPageJsonLd({
                        title: PAGE_TITLE,
                        description: PAGE_DESCRIPTION,
                        path: '/show-case',
                        type: 'CollectionPage',
                    }),
                ),
            },
            {
                type: 'application/ld+json',
                children: JSON.stringify(
                    breadcrumbJsonLd([
                        { name: 'Home', path: '/' },
                        { name: 'Showcase', path: '/show-case' },
                    ]),
                ),
            },
            {
                type: 'application/ld+json',
                children: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'ItemList',
                    name: 'Featured Projects by Nicholas Abeleda',
                    itemListElement: PROJECTS.map((project, index) => ({
                        '@type': 'ListItem',
                        position: index + 1,
                        item: {
                            '@type': 'CreativeWork',
                            name: project.title,
                            description: project.desc,
                            url: project.liveUrl ?? project.githubUrl ?? `${SITE_URL}/show-case`,
                            creator: {
                                '@type': 'Person',
                                name: 'Nicholas Abeleda',
                                url: SITE_URL,
                            },
                            keywords: project.techs.join(', '),
                        },
                    })),
                }),
            },
        ],
    }),
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <main className="w-full max-w-6xl mx-auto px-4 py-20 space-y-32">
            <FeaturedWork />
            <TechStack />
            <ToolsGrid />
            <GraphicsShowcase />
            <LearningSection />
        </main>
    )
}
