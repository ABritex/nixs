import { createFileRoute } from "@tanstack/react-router";
import { ARTICLES } from "#/features/articles/data";
import { ArticlesIndexPage } from "#/features/articles/articles-index-page";
import { SITE_URL, breadcrumbJsonLd, canonicalLink, safeJsonLd, seo, webPageJsonLd } from "#/lib/seo";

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
                children: safeJsonLd(webPageJsonLd({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/articles", type: "CollectionPage" })),
            },
            {
                type: "application/ld+json",
                children: safeJsonLd(
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Articles", path: "/articles" },
                    ]),
                ),
            },
            {
                type: "application/ld+json",
                children: safeJsonLd({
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
    component: ArticlesIndexPage,
});
