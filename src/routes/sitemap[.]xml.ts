import { createFileRoute } from "@tanstack/react-router";
import { ARTICLES } from "#/features/articles/data";
import { WORK_PROJECTS } from "#/features/work/constants/work-data";
import { SITE_URL } from "#/lib/seo";

type SitemapEntry = {
    path: string;
    changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
    priority: number;
    lastmod?: string;
};

function buildSitemapEntries(): SitemapEntry[] {
    const staticRoutes: SitemapEntry[] = [
        { path: "/", changefreq: "weekly", priority: 1.0 },
        { path: "/work", changefreq: "weekly", priority: 0.9 },
        { path: "/gallery", changefreq: "weekly", priority: 0.8 },
        { path: "/articles", changefreq: "weekly", priority: 0.8 },
        { path: "/contact-me", changefreq: "monthly", priority: 0.7 },
    ];

    const workRoutes: SitemapEntry[] = WORK_PROJECTS.map((project) => ({
        path: `/work/${project.slug}`,
        changefreq: "monthly",
        priority: 0.8,
    }));

    const articleRoutes: SitemapEntry[] = ARTICLES.map((article) => ({
        path: `/articles/${article.slug}`,
        changefreq: "monthly",
        priority: 0.7,
        lastmod: article.modifiedAt || article.publishedAt,
    }));

    return [...staticRoutes, ...workRoutes, ...articleRoutes];
}

export const Route = createFileRoute("/sitemap.xml")({
    server: {
        handlers: {
            GET: async () => {
                const entries = buildSitemapEntries();
                const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
    .map(
        (route) => `  <url>
    <loc>${SITE_URL}${route.path}</loc>${route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : ""}
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`,
    )
    .join("\n")}
</urlset>`;

                return new Response(sitemap, {
                    headers: {
                        "Content-Type": "application/xml; charset=utf-8",
                        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
                    },
                });
            },
        },
    },
});
