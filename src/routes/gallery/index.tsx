import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "#/features/gallery/gallery-page";
import { SITE_URL, breadcrumbJsonLd, canonicalLink, seo, webPageJsonLd } from "#/lib/seo";

const PAGE_TITLE = "Gallery — Nicholas Abeleda";
const PAGE_DESCRIPTION = "Graphic design, posters, branding, and visual work by Nicholas Abeleda — a gallery of selected graphics and creative explorations.";

export const Route = createFileRoute("/gallery/")({
    head: () => ({
        meta: [
            ...seo({
                title: PAGE_TITLE,
                description: PAGE_DESCRIPTION,
                url: `${SITE_URL}/gallery`,
                keywords: "Nicholas Abeleda graphics, design gallery, posters, branding, visual design, portfolio",
            }),
        ],
        links: [canonicalLink("/gallery")],
        scripts: [
            {
                type: "application/ld+json",
                children: JSON.stringify(webPageJsonLd({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/gallery", type: "CollectionPage" })),
            },
            {
                type: "application/ld+json",
                children: JSON.stringify(
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Gallery", path: "/gallery" },
                    ]),
                ),
            },
        ],
    }),
    component: GalleryPage,
});
