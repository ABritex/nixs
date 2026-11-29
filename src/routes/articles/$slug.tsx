import { createFileRoute, notFound } from "@tanstack/react-router";
import { getArticle } from "#/features/articles/data";
import { ArticleDetailPage } from "#/features/articles/article-detail-page";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, canonicalLink, safeJsonLd, seo } from "#/lib/seo";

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
                    children: safeJsonLd({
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
                    children: safeJsonLd(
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
    component: ArticleDetailRoute,
});

function ArticleDetailRoute() {
    const article = Route.useLoaderData();
    return <ArticleDetailPage article={article} />;
}
