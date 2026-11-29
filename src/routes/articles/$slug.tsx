import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Header, SiteFooter } from "#/components/layout/site-chrome";
import { getArticle, ARTICLES } from "#/features/articles/data";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, canonicalLink, seo } from "#/lib/seo";

export const Route = createFileRoute("/articles/$slug")({
    loader: ({ params }) => {
        const article = getArticle(params.slug);
        if (!article) throw notFound();
        return article;
    },
    head: ({ loaderData }) => {
        if (!loaderData) return {};
        const title = `${loaderData.title} — Nicholas Abeleda`;
        const url = `${SITE_URL}/articles/${loaderData.slug}`;
        return {
            meta: [
                ...seo({
                    title,
                    description: loaderData.description,
                    url,
                    type: "article",
                    image: loaderData.image ? absoluteUrl(loaderData.image) : undefined,
                    keywords: loaderData.tags.join(", "),
                    publishedTime: loaderData.publishedAt,
                    modifiedTime: loaderData.modifiedAt,
                    section: "Web Development",
                }),
                ...loaderData.tags.map((tag) => ({ property: "article:tag", content: tag })),
            ],
            links: [canonicalLink(`/articles/${loaderData.slug}`)],
            scripts: [
                {
                    type: "application/ld+json",
                    children: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BlogPosting",
                        "@id": `${url}#article`,
                        headline: loaderData.title,
                        description: loaderData.description,
                        datePublished: loaderData.publishedAt,
                        dateModified: loaderData.modifiedAt,
                        author: { "@id": `${SITE_URL}/#person` },
                        publisher: { "@id": `${SITE_URL}/#person` },
                        mainEntityOfPage: { "@type": "WebPage", "@id": url },
                        isPartOf: { "@id": `${SITE_URL}/#website` },
                        ...(loaderData.image ? { image: absoluteUrl(loaderData.image) } : {}),
                        keywords: loaderData.tags.join(", "),
                        articleSection: "Web Development",
                        inLanguage: "en-US",
                        url,
                    }),
                },
                {
                    type: "application/ld+json",
                    children: JSON.stringify(
                        breadcrumbJsonLd([
                            { name: "Home", path: "/" },
                            { name: "Articles", path: "/articles" },
                            { name: loaderData.title, path: `/articles/${loaderData.slug}` },
                        ]),
                    ),
                },
            ],
        };
    },
    component: ArticlePage,
});

function ArticlePage() {
    const article = Route.useLoaderData();
    const [activeId, setActiveId] = useState(article.sections[0]?.id ?? "");
    const [progress, setProgress] = useState(0);
    const articleRef = useRef<HTMLElement>(null);

    useEffect(() => {
        setActiveId(article.sections[0]?.id ?? "");
        setProgress(0);
    }, [article.slug, article.sections]);

    useEffect(() => {
        const headings = article.sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => Boolean(el));
        if (!headings.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
                    .at(0);
                if (visible) setActiveId(visible.target.id);
            },
            { rootMargin: "-15% 0px -70% 0px", threshold: [0, 1] },
        );

        headings.forEach((h) => observer.observe(h));
        return () => observer.disconnect();
    }, [article.slug, article.sections]);

    useEffect(() => {
        const onScroll = () => {
            const el = articleRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = el.offsetHeight - window.innerHeight * 0.6;
            const passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
            setProgress(Math.min(1, Math.max(0, passed / Math.max(total, 1))));
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [article.slug]);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        const lenis = (window as Window & { __lenis?: { scrollTo: (t: HTMLElement, o?: { offset?: number }) => void } }).__lenis;
        if (lenis) lenis.scrollTo(el, { offset: -120 });
        else el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const index = ARTICLES.findIndex((a) => a.slug === article.slug);
    const next = ARTICLES.at(index + 1) ?? null;

    return (
        <div id="top" className="font-sans bg-paper text-ink [--m:clamp(18px,3.2vw,48px)] [--gap:clamp(14px,2vw,28px)]">
            <Header />
            <Link
                to="/articles"
                className="fixed top-[22px] right-[5.5rem] sm:right-[8.75rem] z-[70] mix-blend-difference text-white inline-flex min-h-11 min-w-11 items-center justify-center sm:justify-start gap-2 text-sm font-semibold tracking-[0.08em] uppercase leading-none no-underline hover:opacity-70 transition-opacity"
                aria-label="Back to articles"
            >
                <span aria-hidden>←</span>
                <span className="hidden sm:inline">Back</span>
            </Link>

            <main className="px-[var(--m)] pt-28 sm:pt-32 pb-20 sm:pb-28">
                <div className="max-w-[1600px] mx-auto">
                    <header className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-8 pb-12 sm:pb-16 border-b border-ink/12">
                        <div className="col-span-12 lg:col-span-8">
                            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-gold mb-6">Article</p>
                            <h1 className="font-extrabold leading-[0.9] tracking-[-0.06em] text-balance max-w-[12ch]" style={{ fontSize: "clamp(3rem, 7.5vw, 8.5rem)" }}>
                                {article.title}
                            </h1>
                        </div>
                        <div className="col-span-12 lg:col-span-4 lg:pb-2 flex flex-col justify-end gap-6">
                            <p className="text-base sm:text-lg leading-relaxed text-ink/62 max-w-[36rem]">{article.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {article.tags.map((tag) => (
                                    <span key={tag} className="text-[11px] tracking-[0.08em] uppercase px-2.5 py-1 border border-ink/15 text-ink/55">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="col-span-12 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-ink/10 text-sm">
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40 mb-2">Author</p>
                                <Link to="/" className="text-ink/75 hover:text-gold transition-colors no-underline font-medium">
                                    {article.author}
                                </Link>
                            </div>
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40 mb-2">Published</p>
                                <time dateTime={article.publishedAt} className="text-ink/75">
                                    {new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                                </time>
                            </div>
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40 mb-2">Reading time</p>
                                <p className="text-ink/75">{article.readingTime}</p>
                            </div>
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40 mb-2">Progress</p>
                                <p className="text-ink/75 tabular-nums">{Math.round(progress * 100)}%</p>
                            </div>
                        </div>
                    </header>

                    {article.image && (
                        <figure className="mt-10 sm:mt-14 overflow-hidden border border-ink/10 bg-ink/[0.02]">
                            <img src={article.image} alt={article.title} loading="eager" decoding="async" className="block w-full h-auto" />
                        </figure>
                    )}

                    <div className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-12 pt-12 sm:pt-16">
                        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2">
                            <nav aria-label="On this page" className="sticky top-28">
                                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-ink/40 mb-5">On this page</p>
                                <div className="relative pl-5">
                                    <span aria-hidden className="absolute left-0 top-0 bottom-0 w-px bg-ink/10" />
                                    <span
                                        aria-hidden
                                        className="absolute left-0 top-0 w-px bg-gold transition-transform duration-150 origin-top"
                                        style={{ height: "100%", transform: `scaleY(${progress})` }}
                                    />
                                    <ul className="flex flex-col gap-1">
                                        {article.sections.map((section, i) => {
                                            const active = activeId === section.id;
                                            return (
                                                <li key={section.id}>
                                                    <button
                                                        type="button"
                                                        onClick={() => scrollTo(section.id)}
                                                        className={`cursor-target group flex w-full items-start gap-3 py-2 text-left text-sm leading-snug transition-colors ${
                                                            active ? "text-ink" : "text-ink/45 hover:text-ink/75"
                                                        }`}
                                                    >
                                                        <span className={`text-[10px] tracking-[0.12em] tabular-nums mt-0.5 ${active ? "text-gold" : "text-ink/30"}`}>
                                                            {String(i + 1).padStart(2, "0")}
                                                        </span>
                                                        <span className={active ? "font-semibold" : "font-medium"}>{section.heading}</span>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </nav>
                        </aside>

                        <article ref={articleRef} className="col-span-12 lg:col-span-8 lg:col-start-4 xl:col-span-7 xl:col-start-4">
                            <nav aria-label="On this page" className="lg:hidden mb-14 border border-ink/12 bg-ink/[0.015] p-5 sm:p-6">
                                <div className="flex items-center justify-between gap-4 mb-4">
                                    <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-ink/40">On this page</p>
                                    <span className="text-[11px] text-ink/40 tabular-nums">{Math.round(progress * 100)}%</span>
                                </div>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                    {article.sections.map((section, i) => (
                                        <li key={section.id}>
                                            <button
                                                type="button"
                                                onClick={() => scrollTo(section.id)}
                                                className={`cursor-target flex w-full items-start gap-2 py-1.5 text-left text-sm transition-colors ${activeId === section.id ? "text-gold font-semibold" : "text-ink/55 hover:text-ink"}`}
                                            >
                                                <span className="text-[10px] tabular-nums text-ink/35 mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                                                <span>{section.heading}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <div className="space-y-0">
                                {article.sections.map((section, i) => (
                                    <section key={section.id} id={section.id} className={`scroll-mt-28 ${i > 0 ? "pt-14 sm:pt-16 mt-14 sm:mt-16 border-t border-ink/10" : ""}`}>
                                        <div className="grid grid-cols-12 gap-x-6 gap-y-4 mb-6">
                                            <p className="col-span-12 sm:col-span-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-gold/80 pt-2">{String(i + 1).padStart(2, "0")}</p>
                                            <h2 className="col-span-12 sm:col-span-10 text-[clamp(1.75rem,3vw,3rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink text-balance">
                                                {section.heading}
                                            </h2>
                                        </div>
                                        <div className="grid grid-cols-12 gap-x-6">
                                            <div className="col-span-12 sm:col-span-10 sm:col-start-3 space-y-6 text-[1.0625rem] sm:text-lg leading-[1.8] text-ink/72">
                                                {section.paragraphs.map((p, pi) => (
                                                    <p key={pi}>{p}</p>
                                                ))}
                                            </div>
                                        </div>
                                    </section>
                                ))}
                            </div>

                            <div className="mt-16 sm:mt-20 pt-10 border-t border-ink/12">
                                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-ink/40 mb-6">Continue reading</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Link
                                        to="/contact-me"
                                        className="cursor-target group flex items-center justify-between gap-4 border border-ink/15 px-6 py-5 no-underline text-inherit hover:border-gold/50 hover:bg-ink/[0.02] transition-colors"
                                    >
                                        <div>
                                            <p className="text-sm font-semibold text-ink">Get in touch</p>
                                            <p className="text-sm text-ink/50 mt-1">Start a project or say hello</p>
                                        </div>
                                        <span aria-hidden className="text-gold text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                                            ↗
                                        </span>
                                    </Link>
                                    {next ? (
                                        <Link
                                            to="/articles/$slug"
                                            params={{ slug: next.slug }}
                                            className="cursor-target group flex items-center justify-between gap-4 border border-ink/15 px-6 py-5 no-underline text-inherit hover:border-gold/50 hover:bg-ink/[0.02] transition-colors"
                                        >
                                            <div>
                                                <p className="text-[11px] tracking-[0.16em] uppercase text-ink/40 mb-1">Next article</p>
                                                <p className="text-sm font-semibold text-ink leading-snug">{next.title}</p>
                                            </div>
                                            <span aria-hidden className="text-gold text-lg transition-transform group-hover:translate-x-1">
                                                →
                                            </span>
                                        </Link>
                                    ) : (
                                        <Link
                                            to="/articles"
                                            className="cursor-target group flex items-center justify-between gap-4 border border-ink/15 px-6 py-5 no-underline text-inherit hover:border-gold/50 hover:bg-ink/[0.02] transition-colors"
                                        >
                                            <div>
                                                <p className="text-sm font-semibold text-ink">All articles</p>
                                                <p className="text-sm text-ink/50 mt-1">Back to writing</p>
                                            </div>
                                            <span aria-hidden className="text-gold text-lg transition-transform group-hover:translate-x-1">
                                                →
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
            </main>
            <SiteFooter />
        </div>
    );
}
