import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "#/lib/gsap";
import { Header, SiteFooter } from "#/components/layout/site-chrome";
import { pad } from "#/lib/format";
import { SORTED } from "./lib/article-utils";
import { ArticleCard } from "./components/article-card";
import { FeaturedCard } from "./components/featured-card";
import { TopicFilter } from "./components/topic-filter";

export function ArticlesIndexPage() {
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
