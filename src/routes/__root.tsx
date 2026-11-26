import { HeadContent, Scripts, createRootRoute, useRouterState, useLocation } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import appCss from '../styles.css?url'
import { Providers } from '#/components/providers'
import { cn } from '#/lib/utils'
import { SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE, SITE_TITLE, SITE_TWITTER, SITE_URL } from '#/lib/seo'
import Footer from '#/components/footer'
import Header from '#/components/header'
import { SmoothScroll } from '#/components/smooth-scroll'
import { ScrollReveal } from '#/components/scroll-reveal'
import ShapeGrid from '#/components/shape-grid'
import { LazyTargetCursor } from '#/components/lazy-cursor'
import { ErrorBoundary } from '#/components/error-boundary'
import { RouteLoader } from '#/components/route-loader'

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
            { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#ffffff' },
            { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#0f0f0f' },
            { name: 'color-scheme', content: 'light dark' },
            { name: 'application-name', content: SITE_NAME },
            { name: 'author', content: SITE_NAME },
            { name: 'creator', content: SITE_NAME },
            { name: 'publisher', content: SITE_NAME },
            { name: 'format-detection', content: 'telephone=no' },
            { property: 'og:site_name', content: SITE_NAME },
            { property: 'og:locale', content: 'en_US' },
            { property: 'og:image:type', content: 'image/jpeg' },
            { property: 'og:image:width', content: '1920' },
            { property: 'og:image:height', content: '1080' },
            { name: 'twitter:card', content: 'summary_large_image' },
            { name: 'twitter:site', content: SITE_TWITTER },
            { name: 'twitter:creator', content: SITE_TWITTER },
        ],
        links: [
            { rel: 'icon', type: 'image/png', href: '/logo192.png' },
            { rel: 'apple-touch-icon', href: '/logo192.png' },
            { rel: 'manifest', href: '/manifest.json' },
            { rel: 'sitemap', type: 'application/xml', title: 'Sitemap', href: '/sitemap.xml' },
            { rel: 'author', href: '/llms.txt' },
            { rel: 'stylesheet', href: appCss },
        ],
        scripts: [
            {
                type: 'application/ld+json',
                children: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'WebSite',
                    '@id': `${SITE_URL}/#website`,
                    name: SITE_NAME,
                    url: SITE_URL,
                    description: SITE_DESCRIPTION,
                    inLanguage: 'en-US',
                    publisher: {
                        '@id': `${SITE_URL}/#person`,
                    },
                }),
            },
            {
                type: 'application/ld+json',
                children: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Person',
                    '@id': `${SITE_URL}/#person`,
                    name: SITE_NAME,
                    url: SITE_URL,
                    image: SITE_OG_IMAGE,
                    jobTitle: 'Full-Stack Developer & Designer',
                    description: SITE_DESCRIPTION,
                    email: 'mailto:nicos.abeleda@gmail.com',
                    address: {
                        '@type': 'PostalAddress',
                        addressCountry: 'PH',
                    },
                    sameAs: [
                        'https://github.com/ABritex',
                        'https://www.youtube.com/@ABr1tex',
                        'https://x.com/ABr1tex',
                    ],
                    alumniOf: {
                        '@type': 'CollegeOrUniversity',
                        name: 'Occidental Mindoro State College',
                    },
                    knowsAbout: [
                        'React',
                        'TypeScript',
                        'Node.js',
                        'PostgreSQL',
                        'Next.js',
                        'TanStack Start',
                        'Tailwind CSS',
                        'Full-Stack Development',
                        'UI/UX Design',
                    ],
                }),
            },
        ],
    }),
    shellComponent: RootDocument,
})

function FloatingThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => { setMounted(true) }, [])
    if (!mounted) return <div className="fixed bottom-4 left-4 z-50 h-10 w-10" />
    const isDark = resolvedTheme === 'dark'
    return (
        <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="cursor-target fixed bottom-4 left-4 z-50 flex items-center justify-center h-10 w-10 rounded-xl border border-border/40 bg-card/80 backdrop-blur-md text-muted-foreground hover:text-foreground transition-colors shadow-sm"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
    )
}

function RootDocument({ children }: { children: React.ReactNode }) {
    const isLoading = useRouterState({ select: (s) => s.isLoading });
    const { pathname } = useLocation();
    const isHeroDemo = pathname === '/hero-demo';

    return (
        <html lang="en" className={cn("h-full", "antialiased")} suppressHydrationWarning>
            <head>
                <HeadContent />
            </head>
            <body>
                <RouteLoader isLoading={isLoading} />
                <LazyTargetCursor />
                <SmoothScroll />
                <ScrollReveal />
                <Providers>
                {!isHeroDemo && <div className="fixed inset-0 z-0">
                    <ShapeGrid speed={0.3} squareSize={40} shape="square" direction="diagonal" hoverTrailAmount={5} />
                </div>}
                    {isHeroDemo ? (
                        <main className="min-h-screen">
                            {children}
                        </main>
                    ) : (
                        <>
                            <Header />
                            <main className="pt-16">
                                <ErrorBoundary>
                                    {children}
                                </ErrorBoundary>
                            </main>
                            <Footer />
                        </>
                    )}
                    <Scripts />
                    <FloatingThemeToggle />
                </Providers>
            </body>
        </html>
    )
}
