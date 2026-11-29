import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "#/lib/seo";

export const Route = createFileRoute("/robots.txt")({
    server: {
        handlers: {
            GET: async () => {
                const robots = `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /
Disallow: /api/

# AI crawlers - welcome
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

                return new Response(robots, {
                    headers: {
                        "Content-Type": "text/plain; charset=utf-8",
                        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
                    },
                });
            },
        },
    },
});
