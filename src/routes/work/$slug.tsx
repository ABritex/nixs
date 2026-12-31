import { Link, createFileRoute, notFound, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "#/lib/gsap";
import { useScrollToNext } from "#/features/work/hooks/use-scroll-to-next";
import { Header } from "#/components/layout/site-chrome";
import { WorkImageFrame } from "#/features/work/components/work-image-frame";
import { responsiveSrcSet } from "#/lib/responsive-image";

import { getWorkProject, WORK_PROJECTS } from "#/features/work/constants/work-data";
import { SITE_URL, breadcrumbJsonLd, canonicalLink, safeJsonLd, seo, webPageJsonLd } from "#/lib/seo";

export const Route = createFileRoute("/work/$slug")({
    loader: ({ params }) => {
        if (params.slug === "daneli") {
            throw redirect({ to: "/work/$slug", params: { slug: "dan-eli-portfolio" }, search: true, statusCode: 301 });
        }

        const project = getWorkProject(params.slug);
        if (!project) throw notFound();
        return project;
    },
    head: ({ loaderData }) => {
        if (!loaderData) return {};
        const title = `${loaderData.title} — Nicholas Abeleda`;
        const url = `${SITE_URL}/work/${loaderData.slug}`;
        return {
            meta: [...seo({ title, description: loaderData.tagline, url, keywords: loaderData.tech.join(", ") })],
            links: [canonicalLink(`/work/${loaderData.slug}`)],
            scripts: [
                {
                    type: "application/ld+json",
                    children: safeJsonLd(
                        webPageJsonLd({
                            title,
                            description: loaderData.tagline,
                            path: `/work/${loaderData.slug}`,
                            type: "WebPage",
                        }),
                    ),
                },
                {
                    type: "application/ld+json",
                    children: safeJsonLd(
                        breadcrumbJsonLd([
                            { name: "Home", path: "/" },
                            { name: "Work", path: "/work" },
                            { name: loaderData.title, path: `/work/${loaderData.slug}` },
                        ]),
                    ),
                },
            ],
        };
    },
    component: WorkDetailPage,
});

const CASE_SECTIONS = [
    { id: "problem", label: "The problem" },
    { id: "architecture", label: "Architecture" },
    { id: "tradeoffs", label: "Tradeoffs" },
    { id: "outcome", label: "Outcome" },
] as const;

function WorkDetailPage() {
    const project = Route.useLoaderData();
    const navigate = useNavigate();
    const router = useRouter();
    const ref = useRef<HTMLDivElement>(null);
    const nextRef = useRef<HTMLDivElement>(null);
    const nextProgressRef = useRef<SVGCircleElement>(null);
    const navigatedRef = useRef(false);
    const idx = WORK_PROJECTS.findIndex((p) => p.slug === project.slug);
    const next = WORK_PROJECTS[(idx + 1) % WORK_PROJECTS.length];
    const index = idx + 1;
    const [activeId, setActiveId] = useState<(typeof CASE_SECTIONS)[number]["id"]>(CASE_SECTIONS[0].id);
    const [readProgress, setReadProgress] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(".wd-page", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", clearProps: "transform,opacity" });
            gsap.from(".wd-reveal", {
                y: 28,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.08,
                clearProps: "transform,opacity",
            });

            gsap.utils.toArray<HTMLElement>(".wd-section").forEach((section) => {
                gsap.from(section, {
                    y: 40,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: section, start: "top 82%", once: true },
                    clearProps: "transform,opacity",
                });
            });
        }, ref);

        return () => ctx.revert();
    }, [project.slug]);

    const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    useEffect(() => {
        navigatedRef.current = false;
        const progress = nextProgressRef.current;
        if (progress) {
            progress.style.strokeDasharray = `${CIRCUMFERENCE}`;
            progress.style.strokeDashoffset = `${CIRCUMFERENCE}`;
        }
        window.scrollTo(0, 0);
    }, [CIRCUMFERENCE, project.slug]);

    useEffect(() => {
        setActiveId(CASE_SECTIONS[0].id);
        setReadProgress(0);
    }, [project.slug]);

    useEffect(() => {
        const headings = CASE_SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => Boolean(el));
        if (!headings.length) return;
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
                    .at(0);
                if (visible) {
                    const id = CASE_SECTIONS.find((s) => s.id === visible.target.id)?.id;
                    if (id) setActiveId(id);
                }
            },
            { rootMargin: "-15% 0px -70% 0px", threshold: [0, 1] },
        );
        headings.forEach((h) => observer.observe(h));
        return () => observer.disconnect();
    }, [project.slug]);

    useEffect(() => {
        const onScroll = () => {
            const el = ref.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = el.offsetHeight - window.innerHeight * 0.6;
            const passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
            setReadProgress(Math.min(1, Math.max(0, passed / Math.max(total, 1))));
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [project.slug]);

    useEffect(() => {
        const section = nextRef.current;
        if (!section) return;

        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                io.disconnect();
                void router.preloadRoute({ to: "/work/$slug", params: { slug: next.slug } });
                const nextImage = next.hero ?? next.cover;
                if (typeof nextImage === "string") {
                    const img = new Image();
                    img.decoding = "async";
                    img.src = nextImage;
                }
            },
            { rootMargin: "100% 0px" },
        );
        io.observe(section);
        return () => io.disconnect();
    }, [next.cover, next.slug, project.slug, router]);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        const lenis = (window as Window & { __lenis?: { scrollTo: (t: HTMLElement, o?: { offset?: number }) => void } }).__lenis;
        if (lenis) lenis.scrollTo(el, { offset: -120 });
        else el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    useScrollToNext({
        enabled: !reduceMotion,
        resetKey: project.slug,
        onProgress: (p) => {
            const el = nextProgressRef.current;
            if (el) el.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - p)}`;
        },
        onComplete: () => {
            if (navigatedRef.current) return;
            navigatedRef.current = true;
            gsap.to(".wd-page", {
                opacity: 0,
                y: -16,
                duration: 0.35,
                ease: "power2.in",
                overwrite: true,
                onComplete: () => {
                    void navigate({ to: "/work/$slug", params: { slug: next.slug } });
                },
            });
        },
    });

    return (
        <div ref={ref} id="top" className="font-sans bg-paper text-ink [--m:clamp(18px,3.2vw,48px)] [--gap:clamp(14px,2vw,30px)]">
            <Header />
            <main className="wd-page min-h-svh px-[var(--m)] pt-28 pb-10 md:pb-14">
                <Link
                    to="/work"
                    className="fixed top-[22px] right-[5.5rem] sm:right-[8.75rem] z-[70] mix-blend-difference text-white inline-flex min-h-11 min-w-11 items-center justify-center sm:justify-start gap-2 text-sm font-semibold tracking-[0.08em] uppercase leading-none no-underline hover:opacity-70 transition-opacity"
                    aria-label="Back to work"
                >
                    <span aria-hidden>←</span>
                    <span className="hidden sm:inline">Back</span>
                </Link>
                <article className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-8 items-end">
                        <div className="col-span-12 lg:col-span-8">
                            <p className="wd-reveal text-sm font-semibold tracking-[0.22em] uppercase text-gold mb-5">
                                {String(index).padStart(2, "0")} / {String(WORK_PROJECTS.length).padStart(2, "0")}
                            </p>
                            <h1 className="wd-reveal font-extrabold leading-[0.84] tracking-[-0.065em] max-w-[11ch]" style={{ fontSize: "clamp(56px,10vw,168px)" }}>
                                {project.title}
                            </h1>
                        </div>
                        <div className="col-span-12 lg:col-span-4 lg:pb-4">
                            <p className="wd-reveal text-lg md:text-xl leading-relaxed opacity-72 max-w-[38ch]">{project.tagline}</p>
                        </div>
                    </div>

                    <div className="wd-reveal mt-12 md:mt-16">
                        <WorkImageFrame
                            cover={project.hero ?? project.cover}
                            title={project.title}
                            index={index}
                            aspect="aspect-[16/10] md:aspect-[16/8]"
                            priority
                            imageClassName={project.imageFit === "contain" ? "object-contain bg-ink" : undefined}
                            label={project.imageFit === "contain" ? undefined : (project.hero ?? project.cover) ? "Case study" : "Project visual"}
                            className="bg-ink/[0.04]"
                        />
                    </div>

                    <div className="wd-section grid grid-cols-2 md:grid-cols-12 gap-x-[var(--gap)] gap-y-8 mt-12 md:mt-16 py-8 md:py-10 border-y border-current/15">
                        <div className="md:col-span-3">
                            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-45 mb-2">Role</p>
                            <p className="text-sm md:text-base font-semibold leading-relaxed">{project.role}</p>
                        </div>
                        <div className="md:col-span-2">
                            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-45 mb-2">Period</p>
                            <p className="text-sm md:text-base font-semibold leading-relaxed">{project.period}</p>
                        </div>
                        <div className="col-span-2 md:col-span-3">
                            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-45 mb-2">Stack</p>
                            <p className="text-sm md:text-base font-semibold leading-relaxed">{project.tech.join(", ")}</p>
                        </div>
                        <div className="md:col-span-1">
                            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-45 mb-2">Read</p>
                            <p className="text-sm md:text-base font-semibold leading-relaxed tabular-nums">{Math.round(readProgress * 100)}%</p>
                        </div>
                        <div className="col-span-2 md:col-span-3 flex flex-wrap gap-x-5 gap-y-2 md:justify-end items-start">
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-semibold tracking-[0.06em] uppercase text-gold hover:opacity-70 transition-opacity no-underline"
                                >
                                    Live ↗
                                </a>
                            )}
                            {(project.githubUrls?.length ? project.githubUrls : project.githubUrl ? [project.githubUrl] : []).map((url, i, arr) => (
                                <a
                                    key={url}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-semibold tracking-[0.06em] uppercase hover:text-gold transition-colors no-underline text-inherit"
                                >
                                    GitHub{arr.length > 1 ? ` ${i + 1}` : ""} ↗
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 md:mt-24 grid grid-cols-12 gap-x-[var(--gap)] gap-y-12">
                        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2">
                            <nav aria-label="Case study sections" className="sticky top-28">
                                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-ink/40 mb-5">On this page</p>
                                <div className="relative pl-5">
                                    <span aria-hidden className="absolute left-0 top-0 bottom-0 w-px bg-ink/10" />
                                    <span
                                        aria-hidden
                                        className="absolute left-0 top-0 w-px bg-gold transition-transform duration-150 origin-top"
                                        style={{ height: "100%", transform: `scaleY(${readProgress})` }}
                                    />
                                    <ul className="flex flex-col gap-1">
                                        {CASE_SECTIONS.map((section, i) => {
                                            const active = activeId === section.id;
                                            return (
                                                <li key={section.id}>
                                                    <button
                                                        type="button"
                                                        onClick={() => scrollTo(section.id)}
                                                        className={`cursor-target group flex w-full items-start gap-3 py-2 text-left text-sm leading-snug transition-colors ${active ? "text-ink" : "text-ink/45 hover:text-ink/75"}`}
                                                    >
                                                        <span className={`text-[10px] tracking-[0.12em] tabular-nums mt-0.5 ${active ? "text-gold" : "text-ink/30"}`}>
                                                            {String(i + 1).padStart(2, "0")}
                                                        </span>
                                                        <span className={active ? "font-semibold" : "font-medium"}>{section.label}</span>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </nav>
                        </aside>

                        <div className="col-span-12 lg:col-span-9 xl:col-span-9 xl:col-start-4">
                            <nav aria-label="Case study sections" className="lg:hidden mb-12 border border-ink/12 bg-ink/[0.015] p-5 sm:p-6">
                                <div className="flex items-center justify-between gap-4 mb-4">
                                    <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-ink/40">On this page</p>
                                    <span className="text-[11px] text-ink/40 tabular-nums">{Math.round(readProgress * 100)}%</span>
                                </div>
                                <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                                    {CASE_SECTIONS.map((section, i) => (
                                        <li key={section.id}>
                                            <button
                                                type="button"
                                                onClick={() => scrollTo(section.id)}
                                                className={`cursor-target flex w-full items-start gap-2 py-1.5 text-left text-sm transition-colors ${activeId === section.id ? "text-gold font-semibold" : "text-ink/55 hover:text-ink"}`}
                                            >
                                                <span className="text-[10px] tabular-nums text-ink/35 mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                                                <span>{section.label}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <div className="space-y-0">
                                <section id="problem" className="wd-section scroll-mt-28 grid grid-cols-12 gap-x-[var(--gap)] gap-y-8">
                                    <div className="col-span-12 md:col-span-7">
                                        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold/80 mb-4">01 / The problem</p>
                                        <p className="text-2xl md:text-3xl leading-[1.35] tracking-[-0.025em] text-balance max-w-[24ch]">{project.problem}</p>
                                    </div>
                                    <div className="col-span-12 md:col-span-5">
                                        <WorkImageFrame
                                            cover={project.portrait ?? null}
                                            title={project.title}
                                            index={index}
                                            aspect="aspect-[4/5] md:aspect-[5/6]"
                                            imageClassName={project.imageFit === "contain" ? "object-contain bg-ink" : undefined}
                                            label={project.portrait ? undefined : "Detail image slot"}
                                            className="bg-ink/[0.04]"
                                        />
                                    </div>
                                </section>

                                <section id="architecture" className="wd-section scroll-mt-28 pt-14 sm:pt-16 mt-14 sm:mt-16 border-t border-ink/10">
                                    <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold/80 mb-5">02 / Architecture</p>
                                    <ul className="space-y-0 m-0 p-0 list-none">
                                        {project.architecture.map((item, itemIndex) => (
                                            <li key={item} className="grid grid-cols-[auto_1fr] gap-x-5 md:gap-x-8 border-t border-ink/10 py-5 first:border-t-0 first:pt-0">
                                                <span className="text-sm font-semibold text-gold tabular-nums">{String(itemIndex + 1).padStart(2, "0")}</span>
                                                <span className="text-base md:text-lg leading-relaxed text-ink/75">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>

                                <div className="wd-section pt-14 sm:pt-16 mt-14 sm:mt-16 border-t border-ink/10 grid grid-cols-12 gap-x-[var(--gap)] gap-y-12">
                                    <section id="tradeoffs" className="scroll-mt-28 col-span-12 md:col-span-6">
                                        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold/80 mb-4">03 / Tradeoffs</p>
                                        <p className="text-base md:text-lg leading-[1.8] text-ink/72">{project.tradeoffs}</p>
                                    </section>
                                    <section id="outcome" className="scroll-mt-28 col-span-12 md:col-span-6">
                                        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold/80 mb-4">04 / Outcome</p>
                                        <p className="text-base md:text-lg leading-[1.8] text-ink font-medium">{project.outcome}</p>
                                    </section>
                                    <div className="col-span-12">
                                        {project.gallery?.length ? (
                                            <div className="wd-section">
                                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold/80 mb-5">Project gallery</p>
                                                <div className="columns-1 sm:columns-2 xl:columns-3 [column-gap:var(--gap)]">
                                                    {project.gallery.map((src, i) => (
                                                        <figure key={src} className="mb-[var(--gap)] break-inside-avoid">
                                                            <div className="group/frame relative overflow-hidden border border-current/15 bg-ink/[0.03]">
                                                                {(() => {
                                                                    const srcSet = responsiveSrcSet(src);
                                                                    const imgSrc = srcSet ? src.replace(/\.webp$/, "-960.webp") : src;
                                                                    return (
                                                                        <img
                                                                            src={imgSrc}
                                                                            srcSet={srcSet}
                                                                            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                                                            alt={`${project.title} gallery image ${i + 1}`}
                                                                            loading="lazy"
                                                                            decoding="async"
                                                                            className="block w-full h-auto transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/frame:scale-[1.02]"
                                                                        />
                                                                    );
                                                                })()}
                                                                <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-current/10" />
                                                            </div>
                                                        </figure>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            <WorkImageFrame
                                                cover={null}
                                                title={`${project.title} interface`}
                                                index={index}
                                                aspect="aspect-[16/9]"
                                                label="Additional image slot"
                                                className="bg-ink/[0.04]"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <section ref={nextRef} className="wd-section relative mt-20 md:mt-28 border-t border-current/15 min-h-svh flex flex-col justify-end gap-14 md:gap-20 pt-14 md:pt-20 pb-10 md:pb-14">
                        <div className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-8 items-end">
                            <div className="col-span-12 md:col-span-8">
                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold mb-5">Have a project in mind?</p>
                                <h2 className="font-extrabold leading-[0.9] tracking-[-0.06em]" style={{ fontSize: "clamp(36px,5.5vw,88px)" }}>
                                    Let&apos;s build something sharp.
                                </h2>
                            </div>
                            <div className="col-span-12 md:col-span-4 md:flex md:justify-end">
                                <Link
                                    to="/contact-me"
                                    className="cursor-target inline-flex items-center gap-3 px-7 py-4 bg-ink text-paper text-sm font-semibold tracking-[0.08em] uppercase no-underline hover:bg-gold hover:text-ink transition-colors"
                                >
                                    <span>Start a project</span>
                                    <span aria-hidden>↗</span>
                                </Link>
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-10 items-end pt-10">
                            <Link to="/work/$slug" params={{ slug: next.slug }} className="group col-span-12 md:col-span-9 block no-underline text-inherit hover:text-gold transition-colors">
                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-55 mb-5">Next project</p>
                                <p
                                    className="font-extrabold leading-[0.88] tracking-[-0.06em] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-3"
                                    style={{ fontSize: "clamp(44px,7vw,112px)" }}
                                >
                                    {next.title}
                                </p>
                                <p className="mt-6 text-sm md:text-base opacity-60 max-w-[42ch]">{next.tagline}</p>
                            </Link>

                            <div className="col-span-12 md:col-span-3 md:justify-self-end flex items-center gap-5">
                                <div className="relative h-24 w-24 shrink-0" aria-hidden>
                                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                                        <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
                                        <circle
                                            ref={nextProgressRef}
                                            cx="60"
                                            cy="60"
                                            r="54"
                                            fill="none"
                                            stroke="var(--color-gold)"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeDasharray="339.292"
                                            strokeDashoffset="339.292"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center text-gold text-2xl">↗</div>
                                </div>
                                <div className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-55 leading-relaxed">
                                    <p>Keep scrolling</p>
                                    <p>to open next</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </article>
            </main>
        </div>
    );
}
