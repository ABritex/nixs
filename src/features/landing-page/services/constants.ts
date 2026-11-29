const icon = (name: string) => `/icons/${name}.svg`;

export const SERVICES = [
    {
        text: "Web apps & dashboards",
        meta: "Next.js, TanStack Start, PostgreSQL",
        marquee: "Web apps & dashboards",
        icons: ["nextjs", "reactjs", "typescript", "tanstack", "tailwind", "postgresql"].map(icon),
    },
    {
        text: "POS & business systems",
        meta: "Multi-branch, offline-first Flutter",
        marquee: "POS & business systems",
        icons: ["flutter", "postgresql", "docker", "git"].map(icon),
    },
    {
        text: "AI chatbots & automation",
        meta: "Conversational AI, voice, workflows",
        marquee: "AI chatbots & automation",
        icons: ["python", "anthropic", "zapier-dark", "n8n", "nodejs"].map(icon),
    },
    {
        text: "UI/UX & brand graphics",
        meta: "Accessible interfaces, visual systems",
        marquee: "UI/UX & brand graphics",
        icons: ["figma", "adobe-photoshop", "adobe-illustrator", "adobe-premiere-pro", "adobe-after-effects", "blender"].map(icon),
    },
];
