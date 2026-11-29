import { ARTICLES } from "#/features/articles/data";
import { pad } from "#/lib/format";

export type Article = (typeof ARTICLES)[number];

/* Newest first. Numbering stays stable even when a topic filter is active. */
export const SORTED: Article[] = [...ARTICLES].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
export const TOPICS = Array.from(new Set(SORTED.flatMap((a) => a.tags)));

export const EASE_OUT = "ease-[cubic-bezier(.22,1,.36,1)]";
export const EASE_WIPE = "ease-[cubic-bezier(.7,0,.2,1)]";

export const numberOf = (article: Article) => pad(SORTED.indexOf(article) + 1);
export const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
