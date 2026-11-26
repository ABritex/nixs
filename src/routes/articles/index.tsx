import { Link, createFileRoute } from '@tanstack/react-router'
import { SITE_URL, breadcrumbJsonLd, canonicalLink, seo, webPageJsonLd } from '#/lib/seo'

const ARTICLES = [
  {
    slug: 'dev-journey',
    title: 'My Dev Journey: From Curiosity to Full-Stack Builder',
    description:
      'How I got into development, the tools that shaped my workflow, and what I am building as a full-stack developer in the Philippines.',
    publishedAt: '2026-04-11',
    readingTime: '5 min read',
    tags: ['Dev Journey', 'Full-Stack', 'Career'],
  },
] as const

const PAGE_TITLE = 'Articles — Nicholas Abeleda'
const PAGE_DESCRIPTION =
  'Articles by Nicholas Abeleda on full-stack development, tools, projects, and lessons learned building for the web.'

export const Route = createFileRoute('/articles/')({
  head: () => ({
    meta: [
      ...seo({
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        url: `${SITE_URL}/articles`,
        keywords:
          'Nicholas Abeleda articles, web development blog, full-stack developer, React, TypeScript, Philippines developer',
      }),
    ],
    links: [canonicalLink('/articles')],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(
          webPageJsonLd({
            title: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            path: '/articles',
            type: 'CollectionPage',
          }),
        ),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Articles', path: '/articles' },
          ]),
        ),
      },
    ],
  }),
  component: ArticlesPage,
})

function ArticlesPage() {
  const articleListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Articles — Nicholas Abeleda',
    description:
      'Articles by Nicholas Abeleda on full-stack development, tools, projects, and lessons learned building for the web.',
    url: `${SITE_URL}/articles`,
    author: {
      '@type': 'Person',
      name: 'Nicholas Abeleda',
      url: SITE_URL,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ARTICLES.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/articles/${article.slug}`,
        name: article.title,
      })),
    },
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 py-20 font-mono">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleListJsonLd) }}
      />

      <header className="max-w-3xl mb-16 space-y-4">
        <p className="text-[11px] tracking-[0.25em] text-muted-foreground/60 uppercase">
          <span className="text-accent">$</span> ls ./articles
        </p>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground text-balance">
          Articles &amp; notes
        </h1>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Writing about development, tools, projects, and the lessons I pick up while building
          things for the web.
        </p>
      </header>

      <section aria-label="Article list" className="max-w-3xl space-y-4">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="group rounded-2xl border border-border/40 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/30 hover:bg-card/70 transition-all"
          >
            <Link to="/articles/$slug" params={{ slug: article.slug }} className="block no-underline">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground/60 mb-3">
                <time dateTime={article.publishedAt}>
                  {new Date(article.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                <span aria-hidden="true">•</span>
                <span>{article.readingTime}</span>
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-3 text-balance">
                {article.title}
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {article.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] tracking-wide px-2 py-1 rounded-md border border-border/40 bg-muted/20 text-muted-foreground/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </article>
        ))}
      </section>
    </main>
  )
}
