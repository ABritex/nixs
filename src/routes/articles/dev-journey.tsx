import { Link, createFileRoute } from '@tanstack/react-router'
import { SITE_URL, canonicalLink, seo } from '#/lib/seo'

const ARTICLE = {
  slug: 'dev-journey',
  title: 'My Dev Journey: From Curiosity to Full-Stack Builder',
  description:
    'How I got into development, the tools that shaped my workflow, and what I am building as a full-stack developer in the Philippines.',
  publishedAt: '2026-04-11',
  modifiedAt: '2026-04-11',
  readingTime: '5 min read',
  author: 'Nicholas Abeleda',
  tags: ['Dev Journey', 'Full-Stack', 'Career', 'React', 'TypeScript'],
} as const

export const Route = createFileRoute('/articles/dev-journey')({
  head: () => ({
    meta: [
      ...seo({
        title: `${ARTICLE.title} — Nicholas Abeleda`,
        description: ARTICLE.description,
        url: `${SITE_URL}/articles/${ARTICLE.slug}`,
        type: 'article',
        keywords:
          'Nicholas Abeleda dev journey, full-stack developer Philippines, React TypeScript developer, portfolio, web development career',
        publishedTime: ARTICLE.publishedAt,
        modifiedTime: ARTICLE.modifiedAt,
        section: 'Dev Journey',
      }),
    ],
    links: [canonicalLink(`/articles/${ARTICLE.slug}`)],
  }),
  component: DevJourneyArticle,
})

function DevJourneyArticle() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: ARTICLE.title,
    description: ARTICLE.description,
    datePublished: ARTICLE.publishedAt,
    dateModified: ARTICLE.modifiedAt,
    author: {
      '@type': 'Person',
      name: ARTICLE.author,
      url: SITE_URL,
      jobTitle: 'Full-Stack Developer & Designer',
      sameAs: [
        'https://github.com/ABritex',
        'https://www.youtube.com/@ABr1tex',
        'https://x.com/ABr1tex',
      ],
    },
    publisher: {
      '@type': 'Person',
      name: ARTICLE.author,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/articles/${ARTICLE.slug}`,
    },
    image: `${SITE_URL}/images/bg.jpg`,
    keywords: ARTICLE.tags.join(', '),
    articleSection: 'Dev Journey',
    inLanguage: 'en-US',
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/articles` },
      {
        '@type': 'ListItem',
        position: 3,
        name: ARTICLE.title,
        item: `${SITE_URL}/articles/${ARTICLE.slug}`,
      },
    ],
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 py-20 font-mono">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 text-[11px] text-muted-foreground/60">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-foreground transition-colors no-underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/articles" className="hover:text-foreground transition-colors no-underline">
                Articles
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-muted-foreground">Dev Journey</li>
          </ol>
        </nav>

        <header className="mb-12 space-y-5">
          <p className="text-[11px] tracking-[0.25em] text-muted-foreground/60 uppercase">
            <span className="text-accent">$</span> cat ./articles/dev-journey.md
          </p>

          <div className="flex flex-wrap gap-2">
            {ARTICLE.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] tracking-wide px-2 py-1 rounded-md border border-border/40 bg-muted/20 text-muted-foreground/70"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground text-balance">
            {ARTICLE.title}
          </h1>

          <p className="text-base text-muted-foreground leading-relaxed">{ARTICLE.description}</p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground/60 border-y border-border/30 py-4">
            <span>
              By{' '}
              <Link to="/" className="text-foreground hover:text-primary transition-colors no-underline">
                {ARTICLE.author}
              </Link>
            </span>
            <span aria-hidden="true">•</span>
            <time dateTime={ARTICLE.publishedAt}>
              {new Date(ARTICLE.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span aria-hidden="true">•</span>
            <span>{ARTICLE.readingTime}</span>
          </div>
        </header>

        <div className="space-y-10 text-sm md:text-base leading-relaxed text-muted-foreground">
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Where it started</h2>
            <p>
              I&apos;m Nicholas Abeleda, a full-stack developer and designer based in the Philippines.
              My path into development started with curiosity — the kind where you take something
              apart just to understand how it works, then end up building your own version.
            </p>
            <p>
              I&apos;m currently finishing my Bachelor of Science in Information Technology at
              Occidental Mindoro State College (2022–2026). Along the way, I&apos;ve learned that
              building good software isn&apos;t just about making things work — it&apos;s about making them
              clear, reliable, and worth using.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Learning by building</h2>
            <p>
              Most of my growth came from shipping projects. I didn&apos;t wait until I knew everything
              — I built things, broke them, fixed them, and learned what mattered in the process.
              That hands-on loop taught me more than any single tutorial ever could.
            </p>
            <p>
              Some projects shaped me more than others. <strong className="text-foreground">Mindful Companion</strong>{' '}
              pushed me to think about trust and tone in UI, not just functionality.{' '}
              <strong className="text-foreground">Minstrel</strong> taught me how to connect a web
              frontend, backend, and Discord bot into one pipeline.{' '}
              <strong className="text-foreground">Sawa</strong> was an early experiment in Python,
              AI, and real-time interaction that made me comfortable exploring unfamiliar territory.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-foreground">The stack I reach for</h2>
            <p>
              Today, my go-to stack is centered around <strong className="text-foreground">React</strong>,{' '}
              <strong className="text-foreground">TypeScript</strong>,{' '}
              <strong className="text-foreground">Node.js</strong>, and{' '}
              <strong className="text-foreground">PostgreSQL</strong>. I like tools that give me
              strong primitives and let me move fast without sacrificing quality.
            </p>
            <p>
              On the frontend, I work with TanStack Start, Next.js, Tailwind CSS, and motion
              libraries like Framer Motion and GSAP when the interaction needs it. On the backend, I
              care about clean data models, predictable APIs, and systems that are easy to reason
              about.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Beyond the code</h2>
            <p>
              My design background influences how I build. I care about spacing, typography,
              hierarchy, and the small details that make an interface feel intentional. A product
              can be technically solid and still feel rough — I try to avoid that gap.
            </p>
            <p>
              I also spend time in Linux, tweak my tooling, and keep learning. Right now I&apos;m
              exploring machine learning, and I have my eye on Rust, Go, and deeper systems work.
              The goal isn&apos;t to collect technologies — it&apos;s to become a better builder.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-foreground">What I&apos;m looking for</h2>
            <p>
              I&apos;m open to opportunities where I can build real products, work with thoughtful
              people, and keep sharpening my craft. If you&apos;re looking for a developer who cares
              about both the engineering and the experience, I&apos;d love to connect.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact-me"
                className="inline-flex px-5 py-2.5 rounded-full bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity no-underline"
              >
                Get in touch
              </Link>
              <Link
                to="/show-case"
                className="inline-flex px-5 py-2.5 rounded-full border border-border/50 bg-card text-foreground text-xs hover:bg-foreground/10 transition-colors no-underline"
              >
                View projects
              </Link>
            </div>
          </section>
        </div>
      </article>
    </main>
  )
}
