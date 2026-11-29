const envSiteUrl = import.meta.env.VITE_SITE_URL?.trim();
export const SITE_URL = (envSiteUrl && envSiteUrl.length > 0 ? envSiteUrl : "https://nixs-portfolio.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Nicholas Abeleda";
export const SITE_BRAND = "Nicholas Abeleda — Full-Stack Developer & Designer";
export const SITE_TITLE = SITE_BRAND;
export const SITE_DESCRIPTION = "Full-stack developer specializing in React, TypeScript, Node.js, and modern web technologies. Building clean, performant web applications from the Philippines.";
export const SITE_OG_IMAGE = `${SITE_URL}/images/nicholas-1x1.png`;
export const SITE_TWITTER = "@ABr1tex";

type SeoOptions = {
    title: string;
    description: string;
    image?: string;
    url?: string;
    type?: "website" | "article" | "profile";
    keywords?: string;
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
};

export function seo({ title, description, image = SITE_OG_IMAGE, url, type = "website", keywords, publishedTime, modifiedTime, author = SITE_NAME, section }: SeoOptions) {
    const meta: Array<Record<string, string>> = [
        { title },
        { name: "title", content: title },
        { name: "description", content: description },
        { name: "author", content: author },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: type },
        { property: "og:site_name", content: SITE_BRAND },
        { property: "og:image", content: image },
        { property: "og:image:alt", content: title },
        { property: "og:locale", content: "en_US" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: SITE_TWITTER },
        { name: "twitter:creator", content: SITE_TWITTER },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: title },
    ];

    if (url) {
        meta.push({ property: "og:url", content: url });
    }

    if (keywords) {
        meta.push({ name: "keywords", content: keywords });
    }

    if (publishedTime) {
        meta.push({ property: "article:published_time", content: publishedTime });
    }

    if (modifiedTime) {
        meta.push({ property: "article:modified_time", content: modifiedTime });
    }

    if (section) {
        meta.push({ property: "article:section", content: section });
    }

    if (type === "article") {
        meta.push({ property: "article:author", content: author });
    }

    return meta;
}

export function canonicalLink(path: string) {
    const href = path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "/" : path}`;
    return { rel: "canonical", href };
}

export function absoluteUrl(path: string) {
    if (path.startsWith("http")) return path;
    return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}

export function safeJsonLd(value: unknown) {
    return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function webPageJsonLd({
    title,
    description,
    path,
    type = "WebPage",
}: {
    title: string;
    description: string;
    path: string;
    type?: "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage" | "AboutPage";
}) {
    return {
        "@context": "https://schema.org",
        "@type": type,
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: title,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        ...(type === "ProfilePage" ? { mainEntity: { "@id": `${SITE_URL}/#person` } } : {}),
        inLanguage: "en-US",
    };
}
