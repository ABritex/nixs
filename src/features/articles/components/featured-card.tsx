import { Link } from "@tanstack/react-router";
import { EASE_OUT, numberOf } from "../lib/article-utils";
import type { Article } from "../lib/article-utils";
import { ArticleMeta } from "./article-meta";
import { TagList } from "./tag-list";

/* Full-bleed: no horizontal container, content is padded by --m so it lines up with the header. */
export function FeaturedCard({ article }: { article: Article }) {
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
