import { ARTICLES } from "#/features/articles/data";

export const LATEST = [...ARTICLES].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)).slice(0, 2);
