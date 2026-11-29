import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "#/lib/gsap";
import { Header, SiteFooter } from "#/components/layout/site-chrome";
import { ARTICLES } from "#/features/articles/data";
import { SITE_URL, breadcrumbJsonLd, canonicalLink, seo, webPageJsonLd } from "#/lib/seo";

const PAGE_TITLE = "Articles — Nicholas Abeleda";
const PAGE_DESCRIPTION = "Articles by Nicholas Abeleda on full-stack development, tools, projects, and lessons learned building for the web.";

export const Route = createFileRoute("/articles/")({
    head: () => ({
        meta: [
            ...seo({
                title: PAGE_TITLE,
                description: PAGE_DESCRIPTION,
                url: `${SITE_URL}/articles`,
                keywords: "Nicholas Abeleda articles, web development blog, full-stack developer, React, TypeScript, Philippines developer",
            }),
        ],
        links: [canonicalLink("/articles")],
        scripts: [
            {
                type: "application/ld+json",
                children: JSON.stringify(webPageJsonLd({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/articles", type: "CollectionPage" })),
            },
            {
                type: "application/ld+json",
                children: JSON.stringify(
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Articles", path: "/articles" },
                    ]),
                ),
            },
            {
                type: "application/ld+json",
                children: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "ItemList",
                    name: "Articles by Nicholas Abeleda",
                    description: PAGE_DESCRIPTION,
                    itemListElement: [...ARTICLES]
                        .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
                        .map((article, index) => ({
                            "@type": "ListItem",
                            position: index + 1,
                            url: `${SITE_URL}/articles/${article.slug}`,
                            name: article.title,
                        })),
                }),
            },
        ],
    }),
    component: ArticlesPage,
});

type Article = (typeof ARTICLES)[number];

/* Newest first. Numbering stays stable even when a topic filter is active. */
const SORTED: Article[] = [...ARTICLES].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
const TOPICS = Array.from(new Set(SORTED.flatMap((a) => a.tags)));

const EASE_OUT = "ease-[cubic-bezier(.22,1,.36,1)]";
const EASE_WIPE = "ease-[cubic-bezier(.7,0,.2,1)]";

const pad = (n: number) => String(n).padStart(2, "0");
const numberOf = (article: Article) => pad(SORTED.indexOf(article) + 1);
const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

function ArticleMeta({ article, className = "" }: { article: Article; className?: string }) {
    return (
        <div className={`flex items-center gap-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${className}`}>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <span aria-hidden className="size-1 rounded-full bg-current opacity-40" />
            <span>{article.readingTime}</span>
        </div>
    );
}

function TagList({ tags, tone, max, className = "" }: { tags: string[]; tone: "dark" | "card"; max?: number; className?: string }) {
    const shown = max ? tags.slice(0, max) : tags;
    const hidden = tags.length - shown.length;
    const pill =
        tone === "dark"
            ? "border-paper/20 text-paper/70"
            : "border-ink/20 text-ink/60 group-hover:border-paper/25 group-hover:text-paper/75 group-focus-visible:border-paper/25 group-focus-visible:text-paper/75";
    const more = tone === "dark" ? "text-paper/50" : "text-ink/45 group-hover:text-paper/55 group-focus-visible:text-paper/55";

    return (
        <ul className={`m-0 p-0 list-none flex flex-wrap gap-2 ${className}`}>
            {shown.map((tag) => (
                <li key={tag} className={`text-[11px] tracking-[0.04em] px-2.5 py-1 border transition-colors duration-300 ${pill}`}>
                    {tag}
                </li>
            ))}
            {hidden > 0 && <li className={`text-[11px] px-1.5 py-1 transition-colors duration-300 ${more}`}>+{hidden}</li>}
        </ul>
    );
}

function TopicFilter({ active, onChange, className = "" }: { active: string | null; onChange: (topic: string | null) => void; className?: string }) {
    const base = "cursor-target px-4 py-2 text-[12px] font-semibold tracking-[0.06em] border transition-colors duration-300";
    const on = "bg-ink text-paper border-ink";
    const off = "bg-transparent text-ink/65 border-ink/20 hover:border-ink hover:text-ink";

    return (
        <div role="group" aria-label="Filter articles by topic" className={`flex flex-wrap items-center gap-2 ${className}`}>
            <button type="button" aria-pressed={active === null} onClick={() => onChange(null)} className={`${base} ${active === null ? on : off}`}>
                All
            </button>
            {TOPICS.map((topic) => (
                <button key={topic} type="button" aria-pressed={active === topic} onClick={() => onChange(active === topic ? null : topic)} className={`${base} ${active === topic ? on : off}`}>
                    {topic}
                </button>
            ))}
        </div>
    );
}

/* Full-bleed: no horizontal container, content is padded by --m so it lines up with the header. */
function FeaturedCard({ article }: { article: Article }) {
    return (
        <Link
            to="/articles/$slug"
            params={{ slug: article.slug }}
            className="cursor-target group relative isolate block w-full overflow-hidden bg-ink text-paper no-underline px-[var(--m)] py-10 sm:py-14 lg:py-20 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
        >
            {article.image && (
                <>
                    <img
                        src={article.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02]"
                    />
                    <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/45" />
                </>
            )}
            <span
                aria-hidden
                className={`pointer-events-none absolute right-[var(--m)] -top-8 sm:-top-16 select-none font-extrabold leading-none tracking-[-0.08em] text-paper/[0.05] transition-all duration-700 ${EASE_OUT} group-hover:-translate-y-3 group-hover:text-gold/[0.14]`}
                style={{ fontSize: "clamp(10rem, 34vw, 38rem)" }}
            >
                {numberOf(article)}
            </span>

            <div className="relative flex min-h-[26rem] sm:min-h-[min(40rem,75svh)] flex-col justify-between gap-16">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                    <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-gold">
                        <span aria-hidden className="size-1.5 rounded-full bg-gold animate-pulse" />
                        Latest article
                    </span>
                    <ArticleMeta article={article} className="text-paper/55" />
                </div>

                <div className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-10 items-end">
                    <div className="col-span-12 lg:col-span-9">
                        <h2 className="font-extrabold leading-[0.9] tracking-[-0.06em] text-balance max-w-[20ch]" style={{ fontSize: "clamp(2.75rem, 8vw, 8.5rem)" }}>
                            {article.title}
                        </h2>
                        <p className="mt-6 sm:mt-8 text-base md:text-lg lg:text-xl leading-relaxed text-paper/65 max-w-[56ch]">{article.description}</p>
                        <TagList tags={article.tags} tone="dark" className="mt-8" />
                    </div>

                    <div className="col-span-12 lg:col-span-3 flex items-center gap-5 lg:justify-end">
                        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-paper/55 transition-colors duration-300 group-hover:text-paper lg:order-first">Read article</span>
                        <span
                            aria-hidden
                            className={`grid size-16 sm:size-24 shrink-0 place-items-center rounded-full border border-paper/25 text-2xl sm:text-3xl text-gold transition-all duration-500 ${EASE_OUT} group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink group-focus-visible:rotate-45 group-focus-visible:border-gold group-focus-visible:bg-gold group-focus-visible:text-ink`}
                        >
                            ↗
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

/* Edge-to-edge cell. Dividers come from the <li> borders in the grid, so there is no outer frame. */
function ArticleCard({ article }: { article: Article }) {
    return (
        <Link
            to="/articles/$slug"
            params={{ slug: article.slug }}
            className="cursor-target group relative isolate flex h-full min-h-[24rem] flex-col overflow-hidden no-underline text-inherit outline-none transition-colors duration-500 hover:text-paper focus-visible:text-paper"
        >
            <span
                aria-hidden
                className={`absolute inset-0 -z-10 bg-ink origin-bottom scale-y-0 transition-transform duration-500 ${EASE_WIPE} group-hover:scale-y-100 group-focus-visible:scale-y-100`}
            />

            {article.image && (
                <div className="relative aspect-[1200/630] overflow-hidden border-b border-ink/15 bg-ink/[0.02]">
                    <img
                        src={article.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                    />
                </div>
            )}

            <div className="flex flex-1 flex-col justify-between gap-12 px-[var(--m)] py-8 sm:py-10">
                <div className="flex items-start justify-between gap-4">
                    <span className="text-sm font-semibold tabular-nums text-ink/35 transition-colors duration-300 group-hover:text-gold group-focus-visible:text-gold">{numberOf(article)}</span>
                    <span
                        aria-hidden
                        className={`grid size-12 shrink-0 place-items-center rounded-full border border-ink/20 text-lg text-gold transition-all duration-500 ${EASE_OUT} group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink group-focus-visible:rotate-45 group-focus-visible:border-gold group-focus-visible:bg-gold group-focus-visible:text-ink`}
                    >
                        ↗
                    </span>
                </div>

                <div>
                    <ArticleMeta article={article} className="mb-4 text-ink/45 group-hover:text-paper/55 group-focus-visible:text-paper/55" />
                    <h3 className="font-bold leading-[1] tracking-[-0.04em] text-balance" style={{ fontSize: "clamp(1.75rem, 2.6vw, 2.75rem)" }}>
                        {article.title}
                    </h3>
                    <p className="mt-4 text-sm md:text-base leading-relaxed line-clamp-3 max-w-[48ch] text-ink/60 transition-colors duration-300 group-hover:text-paper/70 group-focus-visible:text-paper/70">
                        {article.description}
                    </p>
                    <TagList tags={article.tags} tone="card" max={3} className="mt-6" />
                </div>
            </div>
        </Link>
    );
}

function ArticlesPage() {
    const rootRef = useRef<HTMLDivElement>(null);
    const [topic, setTopic] = useState<string | null>(null);

    const visible = useMemo(() => (topic ? SORTED.filter((a) => a.tags.includes(topic)) : SORTED), [topic]);
    const featured = visible.at(0);
    const rest = visible.slice(1);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = gsap.context(() => {
            gsap.from(".ar-reveal", {
                y: 32,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.08,
                clearProps: "transform,opacity",
            });
        }, rootRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={rootRef} id="top" className="font-sans bg-paper text-ink overflow-x-clip [--m:clamp(18px,3.2vw,56px)] [--gap:clamp(14px,2vw,30px)]">
            <Header />
            <main className="pt-28">
                {/* Intro: full-width display title, content padded to --m */}
                <header className="px-[var(--m)] mb-12 sm:mb-16">
                    <div className="ar-reveal flex items-center justify-between border-b border-ink/15 pb-4 text-[11px] font-semibold tracking-[0.22em] uppercase">
                        <span className="text-gold">Writing</span>
                        <span className="text-ink/45 tabular-nums">
                            {pad(SORTED.length)} {SORTED.length === 1 ? "Article" : "Articles"}
                        </span>
                    </div>

                    <h1 className="ar-reveal pt-8 sm:pt-12 font-extrabold leading-[0.8] tracking-[-0.07em]" style={{ fontSize: "clamp(3.5rem, 18vw, 28rem)" }}>
                        Articles<span className="text-gold">.</span>
                    </h1>

                    <div className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-8 items-end mt-10 sm:mt-14">
                        <p className="ar-reveal col-span-12 lg:col-span-4 text-base sm:text-lg leading-relaxed text-ink/60 max-w-[34rem]">
                            Notes on development, tools, projects, and lessons learned while building for the web.
                        </p>
                        {SORTED.length > 1 && (
                            <div className="ar-reveal col-span-12 lg:col-span-8">
                                <TopicFilter active={topic} onChange={setTopic} className="lg:justify-end" />
                            </div>
                        )}
                    </div>
                </header>

                {featured ? (
                    <div className="ar-reveal">
                        <FeaturedCard key={featured.slug} article={featured} />
                    </div>
                ) : (
                    <p className="ar-reveal mx-[var(--m)] border-y border-ink/15 py-16 text-center text-ink/55">Nothing published yet.</p>
                )}

                {rest.length > 0 && (
                    <section aria-labelledby="more-writing" className="ar-reveal">
                        <div className="flex items-end justify-between border-b border-ink/15 px-[var(--m)] py-5">
                            <h2 id="more-writing" className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold">
                                More writing
                            </h2>
                            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase tabular-nums text-ink/45">{pad(rest.length)}</span>
                        </div>
                        {/* overflow-hidden + -mr-px clips the last column's right border */}
                        <div className="overflow-hidden">
                            <ul className="m-0 p-0 list-none -mr-px grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                                {rest.map((article) => (
                                    <li key={article.slug} className="border-r border-b border-ink/15">
                                        <ArticleCard article={article} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}
            </main>
            <SiteFooter />
        </div>
    );
}
