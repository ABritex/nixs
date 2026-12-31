import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { Header, SiteFooter } from "#/components/layout/site-chrome";
import { WorkImageFrame } from "#/features/work/components/work-image-frame";
import { WORK_PROJECTS } from "#/features/work/constants/work-data";
import { SITE_URL, breadcrumbJsonLd, canonicalLink, safeJsonLd, seo, webPageJsonLd } from "#/lib/seo";
import { cn } from "#/lib/utils";

const PAGE_TITLE = "Work — Nicholas Abeleda";
const PAGE_DESCRIPTION = "Selected projects and case studies by Nicholas Abeleda — full-stack developer building web apps, mobile apps, and interactive experiences.";

const yearEnd = (period: string) => Math.max(...(period.match(/\d{4}/g) ?? ["0"]).map(Number));
const yearStart = (period: string) => Math.min(...(period.match(/\d{4}/g) ?? ["0"]).map(Number));
const SORTED_PROJECTS = [...WORK_PROJECTS].sort((a, b) => yearEnd(b.period) - yearEnd(a.period) || yearStart(b.period) - yearStart(a.period));

export const Route = createFileRoute("/work/")({
    head: () => ({
        meta: [
            ...seo({
                title: PAGE_TITLE,
                description: PAGE_DESCRIPTION,
                url: `${SITE_URL}/work`,
                keywords: "Nicholas Abeleda projects, portfolio, case studies, full-stack developer, web development",
            }),
        ],
        links: [canonicalLink("/work")],
        scripts: [
            {
                type: "application/ld+json",
                children: safeJsonLd(webPageJsonLd({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/work", type: "CollectionPage" })),
            },
            {
                type: "application/ld+json",
                children: safeJsonLd(
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Work", path: "/work" },
                    ]),
                ),
            },
        ],
    }),
    component: WorkPage,
});

function WorkPage() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            gsap.from(".wk-hero-line", {
                yPercent: 115,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.08,
                clearProps: "transform",
            });

            gsap.utils.toArray<HTMLElement>(".wk-project").forEach((project) => {
                const q = gsap.utils.selector(project);
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: project,
                        start: "top 78%",
                        once: true,
                    },
                });

                tl.from(q(".wk-frame"), { y: 48, opacity: 0, duration: 1, ease: "expo.out", clearProps: "transform,opacity" }, 0)
                    .from(q(".wk-meta"), { y: 20, opacity: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }, 0.08)
                    .from(q(".wk-title"), { yPercent: 110, duration: 1.05, ease: "expo.out", clearProps: "transform" }, 0.12)
                    .from(q(".wk-copy"), { y: 20, opacity: 0, duration: 0.75, ease: "power3.out", stagger: 0.07, clearProps: "transform,opacity" }, 0.24);
            });

            gsap.to(".wk-ghost", {
                xPercent: -30,
                ease: "none",
                scrollTrigger: { trigger: ".wk-cta", start: "top bottom", end: "bottom bottom", scrub: true },
            });
        }, ref);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={ref} id="top" className="font-sans bg-paper text-ink [--m:clamp(18px,3.2vw,48px)] [--gap:clamp(14px,2vw,30px)]">
            <Header />
            <main className="min-h-svh px-[var(--m)] pt-28 pb-24 md:pb-32">
                <div className="max-w-[1600px] mx-auto">
                    <header className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-8 items-end pb-14 md:pb-20 border-b border-ink/12">
                        <div className="col-span-12 lg:col-span-8">
                            <p className="overflow-hidden pb-1 mb-5">
                                <span className="wk-hero-line block text-[11px] font-semibold tracking-[0.28em] uppercase text-gold">Selected work</span>
                            </p>
                            <h1 className="font-extrabold leading-[0.86] tracking-[-0.065em]" style={{ fontSize: "clamp(3.5rem, 10.5vw, 11rem)" }}>
                                <span className="overflow-hidden block pb-[0.04em]">
                                    <span className="wk-hero-line block">Projects</span>
                                </span>
                                <span className="overflow-hidden block pb-[0.04em]">
                                    <span className="wk-hero-line block text-ink/30">that ship.</span>
                                </span>
                            </h1>
                        </div>
                        <div className="col-span-12 lg:col-span-4 lg:pb-3">
                            <p className="wk-hero-line text-base md:text-lg leading-relaxed text-ink/60 max-w-[34ch]">
                                Case studies across web apps, mobile systems, AI experiments, and product interfaces.
                            </p>
                            <div className="wk-hero-line mt-6 flex items-center gap-4 text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40">
                                <span>{String(SORTED_PROJECTS.length).padStart(2, "0")} Projects</span>
                                <span aria-hidden className="h-px flex-1 bg-ink/12" />
                                <span>2024–2026</span>
                            </div>
                            <Link
                                to="/gallery"
                                className="wk-hero-line cursor-target mt-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.08em] uppercase no-underline text-inherit hover:text-gold transition-colors"
                            >
                                <span>View gallery</span>
                                <span aria-hidden>↗</span>
                            </Link>
                        </div>
                    </header>

                    <div className="mt-12 md:mt-16 space-y-16 md:space-y-24">
                        {SORTED_PROJECTS.map((project, i) => {
                            const reverse = i % 2 === 1;
                            const index = i + 1;
                            return (
                                <article key={project.slug} className="wk-project grid grid-cols-12 gap-x-[var(--gap)] gap-y-8 items-center pb-16 md:pb-24 border-b border-ink/10">
                                    <Link
                                        to="/work/$slug"
                                        params={{ slug: project.slug }}
                                        className={cn("wk-frame group col-span-12 lg:col-span-7 block no-underline text-inherit", reverse && "lg:col-start-6")}
                                        aria-label={`View ${project.title} case study`}
                                    >
                                        <WorkImageFrame
                                            cover={project.cover}
                                            title={project.title}
                                            index={index}
                                            aspect="aspect-[16/10] md:aspect-[5/4]"
                                            className="bg-ink/[0.04]"
                                            imageClassName={cn("group-hover:scale-[1.035]", project.imageFit === "contain" && "object-contain bg-ink")}
                                            priority={i === 0}
                                        />
                                    </Link>

                                    <div className={cn("col-span-12 lg:col-span-4 flex flex-col", reverse ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-9")}>
                                        <div className="wk-meta flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40">
                                            <span className="text-gold">{String(index).padStart(2, "0")}</span>
                                            <span aria-hidden className="h-px w-8 bg-ink/15" />
                                            <span>{project.period}</span>
                                        </div>

                                        <Link to="/work/$slug" params={{ slug: project.slug }} className="group/title mt-5 no-underline text-inherit">
                                            <h2 className="overflow-hidden pb-[0.04em]">
                                                <span
                                                    className="wk-title block font-extrabold leading-[0.88] tracking-[-0.06em] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/title:translate-x-2"
                                                    style={{ fontSize: "clamp(2.75rem, 5.4vw, 5.75rem)" }}
                                                >
                                                    {project.title}
                                                </span>
                                            </h2>
                                        </Link>

                                        <p className="wk-copy mt-5 text-base md:text-lg leading-relaxed text-ink/62 max-w-[38ch]">{project.tagline}</p>

                                        <div className="wk-copy mt-7 flex flex-wrap gap-2">
                                            {project.tech.slice(0, 4).map((t) => (
                                                <span key={t} className="text-[11px] tracking-[0.06em] uppercase px-2.5 py-1 border border-ink/12 text-ink/50">
                                                    {t}
                                                </span>
                                            ))}
                                            {project.tech.length > 4 && <span className="text-[11px] tracking-[0.06em] uppercase px-2.5 py-1 text-ink/35">+{project.tech.length - 4}</span>}
                                        </div>

                                        <div className="wk-copy mt-10 flex flex-wrap items-center gap-4 text-sm font-semibold tracking-[0.08em] uppercase">
                                            <Link
                                                to="/work/$slug"
                                                params={{ slug: project.slug }}
                                                className="group/cta inline-flex items-center gap-3 no-underline text-inherit hover:text-gold transition-colors"
                                            >
                                                <span>View case study</span>
                                                <span aria-hidden className="text-lg leading-none transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1">
                                                    ↗
                                                </span>
                                            </Link>
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 border border-ink/15 px-4 py-2 no-underline text-ink/70 hover:text-gold hover:border-gold/40 transition-colors"
                                                >
                                                    Live site <span aria-hidden>↗</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </main>

            <section className="wk-cta relative overflow-hidden bg-deep px-[var(--m)] py-24 text-paper md:py-40">
                <span
                    aria-hidden
                    className="wk-ghost ghost-text pointer-events-none absolute -bottom-[0.12em] left-0 select-none whitespace-nowrap font-extrabold leading-none tracking-[-0.05em]"
                    style={{ fontSize: "26vw", WebkitTextStroke: "1.5px rgba(239,235,227,.18)" }}
                >
                    Hello
                </span>
                <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 items-end gap-x-[var(--gap)] gap-y-10">
                    <div className="col-span-12 lg:col-span-8">
                        <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-gold mb-5">Have a project in mind?</p>
                        <h2 className="text-balance font-extrabold leading-[0.9] tracking-[-0.06em]" style={{ fontSize: "clamp(2.75rem, 6.5vw, 6.5rem)" }}>
                            Let&apos;s build something sharp.
                        </h2>
                    </div>
                    <div className="col-span-12 lg:col-span-4 lg:flex lg:justify-end">
                        <Link to="/contact-me" data-cursor="Open" className="cursor-target group inline-flex items-center gap-4 no-underline text-inherit">
                            <span
                                aria-hidden
                                className="grid size-16 place-items-center rounded-full border border-current text-2xl transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
                            >
                                ↗
                            </span>
                            <span className="text-[15px] font-semibold">Start a project</span>
                        </Link>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
