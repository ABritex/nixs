export type Project = {
    slug: string;
    title: string;
    role: string;
    year: string;
    stack: string;
    status: string;
    liveUrl?: string | null;
    shots: readonly string[];
    /** Optional real screenshots (same order as `shots`). Falls back to a hatched placeholder frame. */
    images?: readonly string[];
};

export const PROJECTS: readonly Project[] = [
    {
        slug: "dan-eli-portfolio",
        title: "Dan Eli Portfolio",
        role: "Full-stack developer",
        year: "2026",
        stack: "Next.js · GSAP · Three.js · NeonDB",
        status: "Live",
        liveUrl: "https://dan-eli.vercel.app/",
        shots: ["Story-driven landing", "Immersive project showcase", "Admin content portal"],
        images: ["/images/workl-shot/daneli-shot-01.webp", "/images/workl-shot/daneli-shot-02.webp", "/images/workl-shot/daneli-shot-03.webp"],
    },
    {
        slug: "jndm-sari-sari-store",
        title: "JNDM Sari-Sari Store",
        role: "Lead developer",
        year: "2026 – present",
        stack: "Next.js · Flutter · PostgreSQL",
        status: "In progress",
        liveUrl: null,
        shots: ["Analytics dashboard", "Cashier tablet app", "Multi-branch inventory"],
        images: ["/images/workl-shot/jdnm-shot-01.webp", "/images/workl-shot/jdnm-shot-02.webp", "/images/workl-shot/jdnm-shot-03.webp"],
    },
    {
        slug: "mindful-companion",
        title: "Mindful Companion",
        role: "Full-stack + UI/UX",
        year: "2025 – 2026",
        stack: "Next.js · PostgreSQL",
        status: "Live",
        liveUrl: "https://mindful-companion-gamma.vercel.app",
        shots: ["Calm landing screen", "Chat with self-help tools", "Mood check-in"],
        images: ["/images/workl-shot/mindful-shot-01.webp", "/images/workl-shot/mindful-shot-02.webp", "/images/workl-shot/mindful-shot-03.webp"],
    },
];
