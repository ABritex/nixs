import { HeadContent, Scripts, createRootRoute, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import appCss from "../styles.css?url";

import { cn } from "#/lib/utils";
import { SITE_BRAND, SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE, SITE_TWITTER, SITE_URL, safeJsonLd } from "#/lib/seo";

import { ErrorBoundary } from "#/components/layout/error-boundary";
import { NotFound } from "#/components/layout/not-found";
import { RouteLoader } from "#/components/layout/route-loader";
import { CustomScrollbar } from "#/components/layout/custom-scrollbar";
import Noise from "#/components/effects/noise";
import SplashCursor from "#/components/splash-cursor";

export const Route = createRootRoute({
    notFoundComponent: NotFound,
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
            { name: "theme-color", content: "#efebe3" },
            { name: "color-scheme", content: "light" },
            { name: "application-name", content: SITE_NAME },
            { name: "author", content: SITE_NAME },
            { name: "creator", content: SITE_NAME },
            { name: "publisher", content: SITE_NAME },
            { name: "format-detection", content: "telephone=no" },
            { property: "og:site_name", content: SITE_BRAND },
            { property: "og:locale", content: "en_US" },
            { property: "og:image:type", content: "image/png" },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:site", content: SITE_TWITTER },
            { name: "twitter:creator", content: SITE_TWITTER },
        ],
        links: [
            { rel: "icon", type: "image/png", href: "/logo192.png" },
            { rel: "apple-touch-icon", href: "/logo192.png" },
            { rel: "manifest", href: "/manifest.json" },
            { rel: "sitemap", type: "application/xml", title: "Sitemap", href: "/sitemap.xml" },
            { rel: "author", href: "/llms.txt" },
            { rel: "stylesheet", href: appCss },
        ],
        scripts: [
            {
                src: "https://www.googletagmanager.com/gtm.js?id=GTM-5KJHDL5T",
                async: true,
            },
            {
                children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
            },
            {
                type: "application/ld+json",
                children: safeJsonLd({
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    "@id": `${SITE_URL}/#website`,
                    name: SITE_BRAND,
                    alternateName: SITE_NAME,
                    url: SITE_URL,
                    description: SITE_DESCRIPTION,
                    inLanguage: "en-US",
                    publisher: {
                        "@id": `${SITE_URL}/#person`,
                    },
                }),
            },
            {
                type: "application/ld+json",
                children: safeJsonLd({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    "@id": `${SITE_URL}/#person`,
                    name: SITE_NAME,
                    url: SITE_URL,
                    image: SITE_OG_IMAGE,
                    jobTitle: "Full-Stack Developer & Designer",
                    description: SITE_DESCRIPTION,
                    email: "mailto:nicos.abeleda@gmail.com",
                    address: {
                        "@type": "PostalAddress",
                        addressCountry: "PH",
                    },
                    sameAs: ["https://github.com/ABritex", "https://www.youtube.com/@nyxi4m", "https://www.linkedin.com/in/nixs/", "https://x.com/ABr1tex"],
                    alumniOf: {
                        "@type": "CollegeOrUniversity",
                        name: "Occidental Mindoro State College",
                    },
                    knowsAbout: ["React", "TypeScript", "Node.js", "PostgreSQL", "Next.js", "TanStack Start", "Tailwind CSS", "Full-Stack Development", "UI/UX Design"],
                }),
            },
        ],
    }),
    shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
        if (hash) return;
        const lenis = (window as Window & { __lenis?: { scrollTo: (target: number | string, opts?: { immediate?: boolean }) => void } }).__lenis;
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }, [pathname, hash]);
    const [showSplash, setShowSplash] = useState(false);
    useEffect(() => {
        const finePointer = window.matchMedia("(pointer: fine)");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setShowSplash(finePointer.matches && !reducedMotion.matches);
        update();
        finePointer.addEventListener("change", update);
        reducedMotion.addEventListener("change", update);
        return () => {
            finePointer.removeEventListener("change", update);
            reducedMotion.removeEventListener("change", update);
        };
    }, []);

    const isCustomChrome = pathname === "/" || pathname.startsWith("/work") || pathname.startsWith("/articles") || pathname === "/gallery" || pathname === "/contact-me";

    return (
        <html lang="en" className={cn("h-full", "antialiased")} suppressHydrationWarning>
            <head>
                <HeadContent />
            </head>
            <body>
                <RouteLoader />
                <CustomScrollbar />
                {showSplash ? <SplashCursor rainbow size={1.6} force={0.4} swirl={11} trail={1.6} intensity={0.36} shading={0.08} opacity={0.38} blendMode="soft-light" zIndex={55} /> : null}
                <Noise fixed opacity={0.1} size={1} fps={30} blendMode="soft-light" contrast={0.25} colored dust={0} scratches={0} scanlines={0} flicker={0} zIndex={70} />
                {!isCustomChrome && <div className="fixed inset-0 z-0"></div>}
                {isCustomChrome ? (
                    <main className="min-h-svh">
                        <ErrorBoundary>{children}</ErrorBoundary>
                    </main>
                ) : (
                    <main className="pt-16">
                        <ErrorBoundary>{children}</ErrorBoundary>
                    </main>
                )}
                <Scripts />
            </body>
        </html>
    );
}
