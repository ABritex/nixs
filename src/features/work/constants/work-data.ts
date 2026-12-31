export interface WorkProject {
    slug: string;
    title: string;
    tagline: string;
    role: string;
    period: string;
    liveUrl: string | null;
    githubUrl: string | null;
    githubUrls?: string[];
    cover: string | null;
    hero?: string | null;
    portrait?: string;
    imageFit?: "cover" | "contain";
    gallery?: readonly string[];
    tech: string[];
    problem: string;
    architecture: string[];
    tradeoffs: string;
    outcome: string;
}

export const WORK_PROJECTS: WorkProject[] = [
    {
        slug: "kysx",
        title: "KYSX",
        tagline: "An interactive keyboard guide with 3D switch models, sound comparisons and a virtual 70% keyboard.",
        role: "Independent developer",
        period: "2026",
        liveUrl: "https://kysx.vercel.app/",
        githubUrl: "https://github.com/ABritex/KYSX",
        cover: "/images/work-cover/kysx-cover.webp",
        hero: "/images/work-hero/kysx-hero.webp",
        portrait: "/images/work-detail-portrait/kysx-portrait.webp",
        imageFit: "contain",
        gallery: ["/images/workl-shot/kysx-shot-01.webp", "/images/workl-shot/kysx-shot-02.webp", "/images/workl-shot/kysx-shot-03.webp"],
        tech: ["Next.js", "React", "TypeScript", "Three.js", "Tailwind CSS"],
        problem:
            "Two keyboard switches can register a press at the same depth and still feel very different. I wanted people to see what moves under the keycap and hear how the switches sound before choosing one.",
        architecture: [
            "I built a Three.js viewer that lets people take apart ten switch designs and follow the parts as a key press registers.",
            "Explorer and Compare share the selected switches, so people can move from one mechanism to a side-by-side view of force, travel and reset.",
            "Switch Lab pairs recordings with optional foam filters. The virtual keyboard uses the same sound profiles so people can try a build while typing.",
            "The 3D views run in web workers where supported. On other browsers, the same scenes render on the main thread.",
        ],
        tradeoffs:
            "A recording captures one keyboard setup. A different case, desk or set of keycaps can change the sound. I labeled the simulated foam effects and identified where a switch uses a reference recording from another model.",
        outcome:
            "Visitors can compare a mechanical switch with a Hall effect switch, build a virtual 70% keyboard and take a typing test. On desktop, Aim Lab shows how movement settings affect a quick change of direction.",
    },
    {
        slug: "dan-eli-portfolio",
        title: "Dan Eli Portfolio",
        tagline: "Immersive portfolio with a story-driven landing experience and admin-managed content",
        role: "Full-stack developer",
        period: "2026",
        liveUrl: "https://dan-eli.vercel.app/",
        githubUrl: null,
        cover: "/images/work-cover/daneli-cover.webp",
        hero: "/images/work-hero/daneli-hero.webp",
        tech: ["Next.js", "GSAP", "Lenis", "Three.js", "Tailwind CSS", "NeonDB"],
        problem:
            "Dan Eli needed a portfolio that felt immersive and personal, not just a static list of projects. The site also needed a way to update content without touching code every time something changed.",
        architecture: [
            "Next.js app with GSAP and Lenis for smooth motion, transitions, and scroll-driven storytelling",
            "Three.js elements for depth and interactive visual moments across the landing experience",
            "Admin portal for editing site content, so updates can be made directly through the website",
            "NeonDB for persistent content/data storage behind the admin workflow",
            "Tailwind CSS for a responsive, consistent UI across the portfolio and admin views",
        ],
        tradeoffs:
            "An immersive, animation-heavy experience adds complexity and performance overhead, so motion and 3D elements had to be balanced carefully against load time and usability. A custom admin portal also takes more work up front than hardcoded content, but it gives long-term flexibility.",
        outcome: "Delivered a portfolio with an immersive, story-led landing page and an admin portal that lets the owner manage content directly, backed by NeonDB.",
    },
    {
        slug: "mindful-companion",
        title: "Mindful Companion",
        tagline: "Rule-based mental health chatbot with self-help tools for HEIs",
        role: "Capstone project — Nicholas Abeleda, Curt David Gamil & Luke Joseph Lomboy",
        period: "2025 – 2026",
        liveUrl: "https://mindful-companion-gamma.vercel.app",
        githubUrl: null,
        cover: "/images/work-cover/mindful-cover.webp",
        hero: "/images/work-hero/mindul-hero.webp",
        tech: ["Next.js", "PostgreSQL", "Drizzle ORM", "Supabase"],
        problem:
            "Started as a capstone project aimed at helping students access mental health support. During research, the scope expanded — higher education institutions as a whole needed a scalable, private, and stigma-free way to offer mental health resources.",
        architecture: [
            "Next.js App Router with React Server Components for fast initial load and SEO",
            "Drizzle ORM with PostgreSQL on Supabase — type-safe from schema to UI",
            "Custom studio with a node-based flowchart editor — admins link text, action, and rule-based question nodes to build conversation paths",
            "Event-trigger system that interrupts the chat flow based on user input — detecting distress keywords routes to crisis resources automatically",
            "Integrated self-help tools: micro meditation timers, guided breathing, journaling, and mood tracking",
            "Optional AI chat node — admins can attach an external AI endpoint for open-ended responses alongside the rule-based flow",
        ],
        tradeoffs:
            "Chose a rule-based engine over a pure AI chatbot because mental health conversations need guardrails. AI can hallucinate — a node-based system gives admins full control over every path. The AI node is opt-in and scoped, not the core.",
        outcome:
            "Evolved from a student capstone into a platform designed for higher education institutions. We defended the capstone on December 3, 2025, completed the book copy on March 17, 2026, and Mindful Companion was recognized as 3rd Best Research in STIRDC. It includes a customizable chatbot studio, self-help tools, and private mood/journal tracking.",
    },
    {
        slug: "minstrel",
        title: "Minstrel — Bot + Website",
        tagline: "Discord bot collects songs, SPA serves them — full pipeline",
        role: "Full-stack developer",
        period: "2025",
        liveUrl: "https://minstel-web-cnq.vercel.app/",
        githubUrl: "https://github.com/ABritex/minstrel-bot",
        githubUrls: ["https://github.com/ABritex/minstel-web-cnq", "https://github.com/ABritex/minstrel-bot"],
        cover: "/images/work-cover/minstrel-cover.webp",
        hero: "/images/work-hero/minstrel-hero.webp",
        tech: ["React", "SPA", "Discord.js", "Drizzle ORM", "Neon DB"],
        problem: "Discord servers accumulate shared songs across voice channels, but there's no way to organize, search, or replay them. Each server reinvents the wheel with manual playlists.",
        architecture: [
            "Two-service architecture: Discord.js bot (data collection) + React SPA (playback library)",
            "Website is a single-page app with authentication — users log in to access their server's song library",
            "Shared Neon DB — bot writes collected songs, website reads and serves them",
            "Drizzle ORM for type-safe queries across both services",
            "Custom audio player with search, queue management, and playback history",
        ],
        tradeoffs:
            "Split into two repos because the bot and website have different deploy cycles and dependencies. The shared database is the contract between them. The website is intentionally a SPA — no SSR needed since content is behind auth.",
        outcome: "Built a full data pipeline — from Discord voice channels to an authenticated web library. Users can now find and replay any song shared in their server.",
    },
    {
        slug: "sawa-ai-virtual-assistances",
        title: "Sawa — AI Virtual Assistances",
        tagline: "Live2D AI VTuber that reads YouTube chat and responds in real-time — inspired by Neuro-sama",
        role: "AI developer — Python, Live2D, chat integration",
        period: "2022",
        liveUrl: null,
        githubUrl: null,
        cover: null,
        tech: ["Python", "TensorFlow", "PyTorch", "Live2D", "YouTube API", "TTS", "Ollama", "Docker"],
        problem:
            "Live streaming is a one-way experience — viewers type in chat but the streamer can't respond to everyone. An AI-powered VTuber bridges the gap: it reads every chat message, processes them with language models, and responds with synchronized Live2D animation and TTS voice.",
        architecture: [
            "Python-based pipeline — YouTube chat reader ingests messages via the YouTube Data API and IRC",
            "TensorFlow/PyTorch models for message classification, sentiment analysis, and response generation",
            "Context-aware reply system — tracks conversation history to avoid repetitive answers",
            "Live2D model with expression states — idle, talking, thinking, reacting — toggled by emotion tags from the AI",
            "TTS engine for real-time voice synthesis — reads responses aloud with configurable voice and tone",
            "Dockerized service stack for modular deployment — chat reader, AI processor, TTS, and Live2D controller",
        ],
        tradeoffs:
            "Real-time responsiveness is the hardest constraint — the full pipeline needs to complete within a few seconds to feel natural. This means running smaller, faster models locally instead of larger cloud models.",
        outcome:
            "An interactive Live2D VTuber that reads YouTube chat, understands context, generates spoken responses, and expresses emotions through its avatar — all running on open-source Python tooling.",
    },
    {
        slug: "jndm-sari-sari-store",
        title: "JNDM Sari-Sari Store",
        tagline: "Mobile-first e-commerce & management for Philippine convenience stores",
        role: "Full-stack developer & client liaison",
        period: "2025",
        liveUrl: null,
        githubUrl: "https://github.com/ABritex/jndm-web",
        cover: "/images/work-cover/jndm-cover.webp",
        hero: "/images/work-hero/jndm-hero.webp",
        tech: ["Next.js", "Flutter", "Firebase", "Tailwind CSS"],
        problem:
            "JNDM is a sari-sari store based in Occidental Mindoro with plans to expand across Luzon. Running on paper receipts and memory doesn't scale. The owner needed a mobile-first e-commerce web app and a tablet POS — built to support multi-location growth.",
        architecture: [
            "Next.js 16 App Router with React 19 and experimental React Compiler for automatic memoization",
            "Mobile-first responsive layout — collapsible sticky header with scroll-driven animation, bottom tab nav on mobile, fixed top nav + sidebar + 5-column grid on desktop",
            "Firebase Auth (email/Google/Facebook) gated behind admin verification, cookie-based middleware for route protection",
            "Firestore service layer with singleton classes mirroring the companion Flutter app client",
            "Flutter tablet app for cashier — offline-first with sync on reconnect using Provider pattern",
        ],
        tradeoffs:
            "Chose Flutter over React Native because the client needed a specific tablet layout with custom receipt printing. Project paused due to client budget, but the architecture supports multi-location expansion.",
        outcome:
            "Designed the full system with direct client input. Architecture supports multi-location inventory, centralized analytics, and offline-first POS — ready to deploy when expansion funding resumes.",
    },
    {
        slug: "the-empire",
        title: "The Empire — Food Court Marketplace",
        tagline: "Native Android food-ordering marketplace with multi-vendor stalls and real-time chat",
        role: "Android developer — Kotlin, Jetpack Compose",
        period: "2024",
        liveUrl: null,
        githubUrl: "https://github.com/ABritex/The-Empire-App",
        cover: "/images/work-cover/empire-cover.webp",
        hero: "/images/work-hero/empire-hero.webp",
        tech: ["Kotlin", "Jetpack Compose", "Material 3", "Dagger Hilt", "Firebase"],
        problem:
            "Food courts have multiple independent stalls but no unified ordering system. Customers walk from stall to stall, wait in separate lines, and can't order ahead. The Empire needed a single app where users browse all stalls, customize items, cart across vendors, and chat with stall owners in real time.",
        architecture: [
            "100% Jetpack Compose UI with Material 3 — single-activity architecture with Navigation Compose and animated slide transitions",
            "Custom animated bottom navigation bar with a circular cutout Shape using bezier Path drawing and spring physics",
            "Dagger Hilt DI via KSP — repository classes wrapping a Firestore/Firebase Storage facade",
            "Generic ResourceState composable — every screen gets loading/error/empty/content for free",
            "Firestore transactions for cart operations and real-time addSnapshotListener for vendor chat",
        ],
        tradeoffs:
            "Chose serverless Firebase over a dedicated backend — Firestore doubles as DB and real-time engine. The custom nav bar Shape was built from scratch instead of using BottomNavigation.",
        outcome:
            "A production-ready Android food court marketplace with multi-vendor cart, item customization, real-time vendor chat, and a reusable generic state composable pattern across 10+ screens.",
    },
    {
        slug: "ojt-portfolio",
        title: "OJT Portfolio",
        tagline: "A web-based OJT narrative report documenting 504 hours at the LGU Bids and Awards Committee",
        role: "Web developer & designer",
        period: "2026",
        liveUrl: "https://e-portfolio-nics.vercel.app/",
        githubUrl: null,
        cover: "/images/work-cover/ojt-cover.webp",
        hero: "/images/work-hero/ojt-hero.webp",
        tech: ["Next.js", "React", "Tailwind CSS"],
        problem:
            "OJT requirements are usually submitted as static documents, which makes the experience harder to present and explore. I wanted to turn my OJT narrative report into a web portfolio that was easier to navigate and more engaging to read.",
        architecture: [
            "Next.js web app structured around the OJT narrative report, with sections for introduction, company profile, work experiences, assessment, and appendices",
            "Clear navigation and page structure so readers can move through the report like a website instead of a long document",
            "Visual documentation of OJT activities, including records processing, scanning, segregation, and BAC meeting proceedings",
            "Responsive layout for reading across desktop and mobile devices",
        ],
        tradeoffs: "Turning a narrative report into a website takes more effort than submitting a standard document, but it makes the work easier to present and gives the report a clearer structure.",
        outcome: "Created a web-based OJT portfolio that documents my 504-hour experience at the LGU Bids and Awards Committee in a more interactive and accessible format.",
    },
];

export function getWorkProject(slug: string) {
    return WORK_PROJECTS.find((p) => p.slug === slug);
}
