import { formatDate } from "../lib/article-utils";
import type { Article } from "../lib/article-utils";

export function ArticleMeta({ article, className = "" }: { article: Article; className?: string }) {
    return (
        <div className={`flex items-center gap-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${className}`}>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <span aria-hidden className="size-1 rounded-full bg-current opacity-40" />
            <span>{article.readingTime}</span>
        </div>
    );
}
