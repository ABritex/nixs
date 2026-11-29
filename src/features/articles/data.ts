export interface ArticleSection {
    id: string;
    heading: string;
    paragraphs: string[];
}

export interface Article {
    slug: string;
    title: string;
    description: string;
    publishedAt: string;
    modifiedAt: string;
    readingTime: string;
    author: string;
    tags: string[];
    /** Optional cover image path, e.g. "/images/articles/dev-journey.webp". */
    image?: string;
    sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
    {
        slug: "dev-journey",
        title: "My Dev Journey: From Curiosity to Full-Stack Builder",
        description: "How I got into development, the tools that shaped my workflow, and what I am building as a full-stack developer in the Philippines.",
        publishedAt: "2026-04-11",
        modifiedAt: "2026-11-28",
        readingTime: "8 min read",
        author: "Nicholas Abeleda",
        tags: ["Dev Journey", "Full-Stack", "Career", "React", "TypeScript", "Freelance"],
        image: "/images/articles/dev-journey.webp",
        sections: [
            {
                id: "where-it-started",
                heading: "Where it started",
                paragraphs: [
                    "I'm Nicholas Abeleda, a full-stack developer and designer based in the Philippines. I've always been the kind of person who gets curious about something and just keeps going until I figure it out. If one thing catches my interest, I really try to push myself to learn it.",
                    "My first real encounter with coding was back in grade school at Divine Word College of San Jose. One time, they taught us how to use Photoshop and basic HTML. That was the first time I got to try coding, and it felt exciting at first. After a while the excitement cooled down, but it never really left me. Around Grade 9, they also taught us Arduino, and we had Arduino again in senior high, though that time it was online because of COVID.",
                ],
            },
            {
                id: "picking-a-course",
                heading: "Picking a course in college",
                paragraphs: [
                    "When it was time to pick a course in college, I honestly didn't have a strong passion for coding yet. At first, I thought I wanted to become some kind of engineer. I ended up choosing IT because people said it was easier since there was no board exam. I really had no idea what coding was going to be like.",
                    'Then I met Java, my first real programming language. That one line, System.out.println("Hello World");, brought back my curiosity. It made me want to learn more and search deeper into how coding actually works. By my second day of class, I was already showing Java input examples. I kept going further into OOP, and one of the biggest guides that helped me through all of that was SDPT on YouTube. It also helped me a lot in my C++ subject.',
                ],
            },
            {
                id: "learning-by-building",
                heading: "Learning by building",
                paragraphs: [
                    "My first project was a terminal-only school examination system where I used a .txt file as my database. I searched a lot while building it. At that time, I had no idea about using AI to help write code, so it was really tough, but finishing it felt really good.",
                    "Around that same time, I also learned how to create a Discord bot. That pushed me to learn Python through SDPT and by reading the Discord documentation. I ended up creating a gacha game bot because I really liked gacha games. From there, I also got curious about machine learning. I kept watching and learning until I was able to make a simple project where you could draw numbers from 0 to 9 as input. That’s where I paused that goal for a while.",
                    "Then around 2023, I saw Neuro-sama and got really intrigued. I tried making my own AI bot inspired by her. It could only work properly in one-on-one conversations, but it even had voice input, and I built it all in Python. That project made me more comfortable exploring things I didn’t fully understand yet and just building anyway.",
                    "At first, I never really wanted to be a web developer. I saw myself more on the backend side. But there was one person who told me to try making a website using Angular and React. I gave it a shot, and that’s what pushed me into web development. Now here I am, building as a web developer.",
                ],
            },
            {
                id: "the-stack-i-reach-for",
                heading: "The stack I reach for",
                paragraphs: [
                    "Today, my go-to stack is centered around React, TypeScript, Node.js, and PostgreSQL. I like tools that give me strong primitives and let me move fast without sacrificing quality.",
                    "On the frontend, I work with TanStack Start, Next.js, Tailwind CSS, and motion libraries like Framer Motion and GSAP when the interaction needs it. On the backend, I care about clean data models, predictable APIs, and systems that are easy to reason about.",
                ],
            },
            {
                id: "beyond-the-code",
                heading: "Beyond the code",
                paragraphs: [
                    "My design background influences how I build. I care about spacing, typography, hierarchy, and the small details that make an interface feel intentional. A product can be technically solid and still feel rough — I try to avoid that gap.",
                    "I also spend time in Linux, tweak my tooling, and keep learning. Right now I'm exploring machine learning, and I have my eye on Rust, Go, and deeper systems work. The goal isn't to collect technologies — it's to become a better builder.",
                ],
            },
            {
                id: "freelancer-tip",
                heading: "A note if you want a website",
                paragraphs: [
                    "If you're planning to hire me or any freelancer to build a website, make sure you have a ready-made storyboard or at least a clear idea of what you want. It doesn't need to be perfect, but having references, the pages you need, and the goal of the website helps a lot. It makes the process faster and avoids confusion on both sides.",
                ],
            },
            {
                id: "what-im-looking-for",
                heading: "What I'm looking for",
                paragraphs: [
                    "I'm open to freelance projects and opportunities where I can build real products, work with thoughtful people, and keep sharpening my craft. If you're looking for a developer who cares about both the engineering and the experience, I'd love to connect.",
                ],
            },
        ],
    },
    {
        slug: "building-mindful-companion",
        title: "Building Mindful Companion: My Capstone Journey",
        description:
            "The story behind Mindful Companion, our capstone mental health platform for higher education institutions — why we built it, how we designed it, and what I learned along the way.",
        publishedAt: "2026-03-17",
        modifiedAt: "2026-11-29",
        readingTime: "7 min read",
        author: "Nicholas Abeleda",
        tags: ["Capstone", "Mental Health", "Next.js", "Case Study", "Full-Stack"],
        image: "/images/articles/mindful-article.webp",
        sections: [
            {
                id: "why-we-built-it",
                heading: "Why we built it",
                paragraphs: [
                    "Mindful Companion started as our capstone project at Occidental Mindoro State College. I worked on it with Curt David T. Gamil and Luke Joseph V. Lomboy, with Dr. Maricris M. Usita as our adviser.",
                    "We wanted to build something that actually mattered. Mental health is a real issue in higher education, and a lot of students, faculty, and staff don't always have easy access to support. Some people don't know where to start, some are worried about stigma, and some just need something they can use right away. That became the heart of Mindful Companion.",
                ],
            },
            {
                id: "what-mindful-companion-is",
                heading: "What Mindful Companion is",
                paragraphs: [
                    "Mindful Companion is a web-based mental health platform with a rule-based chatbot and self-help tools. The goal wasn't to replace professionals. It was to give people a safe, simple, and private space where they can check in with themselves and get guided support.",
                    "Inside the platform, users can talk to the chatbot, do guided breathing and micro-meditation, track their mood, write journal entries, and see their progress through a dashboard. On the admin side, there are tools for managing assessments, chatbot content, user monitoring, analytics, and system settings. We wanted it to be useful not just for individual users, but also for institutions that need a better way to support their community.",
                ],
            },
            {
                id: "why-rule-based",
                heading: "Why we chose rule-based",
                paragraphs: [
                    "One of the biggest decisions we made was keeping the chatbot rule-based. AI chatbots are powerful, but when it comes to mental health, I think control and safety matter a lot. A rule-based flow gave us more guardrails. We could plan the conversation paths, make the responses more predictable, and avoid the risk of the chatbot saying something harmful or confusing.",
                    "That doesn't mean we closed the door on AI completely. The idea was to build a strong foundation first — something structured, clear, and responsible. For a mental health platform, especially in a school setting, trust is more important than trying to make it sound smart.",
                ],
            },
            {
                id: "how-we-built-it",
                heading: "How we built it",
                paragraphs: [
                    "We used Rapid Application Development (RAD), which fit us well because we needed to prototype, get feedback, and improve fast. I was involved in the full-stack side of the project, helping turn ideas into actual features and making sure the experience felt clear and usable.",
                    "The stack we used included Next.js, Tailwind CSS, Supabase with PostgreSQL, and tools like Figma, Adobe Illustrator, Adobe Photoshop, and Visual Studio Code. We focused on making the system simple to use, while still handling the important parts like assessments, privacy, admin controls, and user experience.",
                ],
            },
            {
                id: "milestones",
                heading: "Milestones",
                paragraphs: [
                    "We defended our capstone on December 3, 2025, and completed the capstone copy of the book on March 17, 2026. Those were big moments for us after all the work we put in.",
                    "Mindful Companion was also recognized as the 3rd Best Research in STIRDC. That recognition meant a lot to our team, especially knowing we built something with real purpose.",
                ],
            },
            {
                id: "what-i-learned",
                heading: "What I learned",
                paragraphs: [
                    "This project taught me that building software isn't just about making features work. When you're building something related to mental health, the tone, flow, privacy, and small details really matter. A button, a word, or a confusing screen can change how safe or comfortable a person feels.",
                    "After testing and evaluation with 35 stakeholders, including mental health staff, guidance counselors, faculty, and IT professionals, Mindful Companion got a mean score of 4.54, which was rated as excellent. That meant a lot to us, but more than the score, I was proud that we built something with purpose.",
                    "Mindful Companion reminded me why I like building in the first place. It's not just about code. It's about making something people can actually use, and hopefully, something that can help them even in a small way.",
                ],
            },
        ],
    },
    {
        slug: "starting-versabyte",
        title: "Starting VersaByte with My Friends",
        description: "How me, Dave Bueno, and Justin Castrence started VersaByte — a small, early-stage outsourcing team we’re building as IT students while figuring out what comes after graduation.",
        publishedAt: "2026-05-09",
        modifiedAt: "2026-05-09",
        readingTime: "4 min read",
        author: "Nicholas Abeleda",
        tags: ["VersaByte", "Business", "Freelance", "UI/UX", "Graphic Design"],
        image: "/images/articles/versabyte-article.webp",
        sections: [
            {
                id: "how-it-started",
                heading: "How it started",
                paragraphs: [
                    "VersaByte started with simple conversations. After class or during lunch breaks, me, Dave Bueno, and Justin Castrence would usually go to a coffee shop and talk about what we wanted to become after graduation. We’re all IT students, and we kept coming back to the same idea: instead of just waiting for opportunities, why not start building something together now?",
                    "Around May 9, we decided to take that idea more seriously and started VersaByte. It’s still in the early stage and not officially registered yet, but it’s real to us. It’s our way of learning, working, and figuring things out as a team.",
                ],
            },
            {
                id: "getting-a-push",
                heading: "Getting a push to pursue it",
                paragraphs: [
                    "Around May, we also got contacted through a school TBID opportunity to pursue our business idea. That gave us a push. It made VersaByte feel less like just a random plan we talked about over coffee and more like something we should actually try.",
                    "We’re still starting small, but that kind of encouragement matters. It reminded us that even while we’re still students, we can already take steps toward building something of our own.",
                ],
            },
            {
                id: "what-versabyte-does",
                heading: "What VersaByte does",
                paragraphs: [
                    "For now, VersaByte is a small outsourcing team. We accept coding projects, graphic design, and UI/UX work. The goal is to help clients with the things we’re already passionate about and keep improving through real projects.",
                    "We’re still learning as we go, but that’s part of the process. If you want to follow what we’re building, you can check out our Facebook page: https://www.facebook.com/profile.php?id=61589530827378.",
                ],
            },
        ],
    },
];

export function getArticle(slug: string) {
    return ARTICLES.find((a) => a.slug === slug);
}
