import { Link } from "@tanstack/react-router";
import { EASE_OUT, EASE_WIPE, numberOf } from "../lib/article-utils";
import type { Article } from "../lib/article-utils";
import { ArticleMeta } from "./article-meta";
import { TagList } from "./tag-list";

/* Edge-to-edge cell. Dividers come from the <li> borders in the grid, so there is no outer frame. */
export function ArticleCard({ article }: { article: Article }) {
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
