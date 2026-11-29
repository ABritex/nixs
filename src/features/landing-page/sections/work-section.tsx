import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { gsap, SplitText } from "#/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../constants/projects";
import { useSectionTheme } from "../use-section-theme";

export default function WorkSection() {
    const ref = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const cnt = useRef<HTMLSpanElement>(null);
    const fills = useRef<(HTMLElement | null)[]>([]);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const skip = useRef<HTMLButtonElement>(null);
    const pin = useRef<ScrollTrigger | null>(null);
    useSectionTheme(ref, "#0b0b0c", "#efebe3");

    // jump to a point in the pan (0 = first project, 1 = end of the strip)
    const goTo = (p: number) => {
        const s = pin.current;
        if (s) window.scrollTo({ top: s.start + p * (s.end - s.start) });
    };
    // leave the section entirely: land on the next one
    const skipAll = () => {
        const s = pin.current;
        if (s) window.scrollTo({ top: s.end + window.innerHeight });
    };

    useEffect(() => {
        const N = PROJECTS.length;
        const ctx = gsap.context(() => {
            const el = track.current!;
            const dist = () => el.scrollWidth - window.innerWidth;
            const st = { trigger: ref.current, start: "top top", end: () => `+=${dist()}`, scrub: 1, invalidateOnRefresh: true };

            const pan = gsap.to(el, {
                x: () => -dist(),
                ease: "none",
                scrollTrigger: {
                    ...st,
                    pin: true,
                    anticipatePin: 1,
                    refreshPriority: 2,
                    onUpdate: (s) => {
                        const i = Math.round(s.progress * N);
                        if (cnt.current) cnt.current.textContent = i >= N ? "All work" : `${i + 1} / ${N}`;
                        // each segment fills while its project is the one on screen
                        fills.current.forEach((f, j) => {
                            if (f) f.style.transform = `scaleX(${gsap.utils.clamp(0, 1, s.progress * N - j)})`;
                        });
                        tabs.current.forEach((t, j) => t?.setAttribute("data-active", String(j === Math.min(i, N - 1))));
                        // skip fades out once there is nothing left to skip
                        if (skip.current) {
                            const done = s.progress > 0.97;
                            skip.current.style.opacity = done ? "0" : "1";
                            skip.current.style.pointerEvents = done ? "none" : "auto";
                        }
                    },
                },
            });
            pin.current = pan.scrollTrigger ?? null;

            // background word drifts, and its outline fills in as the pan completes
            gsap.to(".w-ghost", { xPercent: -45, ease: "none", scrollTrigger: st });
            gsap.fromTo(".w-ghost", { opacity: 0.55 }, { opacity: 1, ease: "none", scrollTrigger: st });

            // where a slide's entrance fires: first slide on arrival, the rest as they slide in
            const when = (slide: HTMLElement, first: boolean) =>
                first ? { trigger: ref.current, start: "top 60%" } : { trigger: slide, containerAnimation: pan, start: "left 72%", toggleActions: "play none none reverse" };

            // continuous scrub tied to a slide's own travel across the viewport
            const travel = (slide: HTMLElement, start: string, end: string) => ({ trigger: slide, containerAnimation: pan, start, end, scrub: true });

            gsap.utils.toArray<HTMLElement>(".w-slide").forEach((a, i) => {
                const q = gsap.utils.selector(a);
                const first = i === 0;
                const split = SplitText.create(q(".w-h")[0], { type: "chars", charsClass: "inline-block" });

                // entrance: one orchestrated sequence per project
                gsap.timeline({ scrollTrigger: when(a, first), delay: first ? 0.15 : 0, defaults: { ease: "expo.out" } })
                    .from(q(".w-num"), { opacity: 0, x: -24, duration: 0.8 })
                    .from(split.chars, { yPercent: 115, rotate: 7, transformOrigin: "0% 100%", duration: 1.4, stagger: 0.025 }, 0.05)
                    .from(q(".w-rule"), { scaleX: 0, transformOrigin: "left", duration: 1.6 }, 0.25)
                    .from(q(".w-meta dl > *, .w-meta > div"), { opacity: 0, x: 28, duration: 0.9, stagger: 0.05 }, 0.3)
                    .fromTo(
                        q(".w-frame"),
                        { clipPath: "inset(0 100% 0 0)", y: 60, filter: "blur(14px)" },
                        { clipPath: "inset(0 0% 0 0)", y: 0, filter: "blur(0px)", duration: 1.5, stagger: 0.14, clearProps: "filter" },
                        0.35,
                    )
                    .from(q(".w-cap"), { opacity: 0, y: 14, duration: 0.8, stagger: 0.14 }, 0.9);

                // exit: the heading blurs and recedes, the screenshots shrink away
                gsap.to(q(".w-head"), { opacity: 0.1, x: -140, filter: "blur(10px)", ease: "none", scrollTrigger: travel(a, "left 0%", "right 0%") });
                gsap.to(q(".w-shots"), { opacity: 0.25, scale: 0.9, ease: "none", scrollTrigger: travel(a, "left 0%", "right 0%") });

                // depth: each screenshot drifts at its own speed while the slide crosses the screen
                q(".w-fig").forEach((f, k) => {
                    if (window.innerWidth < 640) return;
                    gsap.fromTo(f, { x: (k + 1) * 10 }, { x: (k + 1) * -10, ease: "none", scrollTrigger: travel(a, "left right", "right left") });
                });
            });

            // closing slide
            const end = gsap.utils.toArray<HTMLElement>(".w-end")[0];
            const split = SplitText.create(".w-end-h", { type: "chars", charsClass: "inline-block" });
            gsap.timeline({ scrollTrigger: { trigger: end, containerAnimation: pan, start: "left 65%", toggleActions: "play none none reverse" }, defaults: { ease: "expo.out" } })
                .from(split.chars, { yPercent: 115, rotate: 6, transformOrigin: "0% 100%", duration: 1.4, stagger: 0.04 })
                .from(".w-end-btn", { scale: 0, rotate: -120, duration: 1.2 }, 0.3)
                .from(".w-end-t", { opacity: 0, x: -16, duration: 0.9 }, 0.5);
        }, ref);
        requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} id="work" className="relative h-svh overflow-hidden bg-ink text-paper">
            <div
                aria-hidden
                className="w-ghost absolute left-[2vw] top-1/2 -translate-y-1/2 whitespace-nowrap font-extrabold leading-none tracking-[-0.05em] pointer-events-none select-none z-0"
                style={{ fontSize: "34vw", color: "transparent", WebkitTextStroke: "1px rgba(239,235,227,.5)" }}
            >
                Selected
            </div>
            <div ref={track} className="relative z-[1] flex h-full w-max">
                {PROJECTS.map((p, i) => (
                    <article key={p.slug} className="w-slide w-screen h-full shrink-0 px-[var(--m)] pt-20 sm:pt-28 pb-20 grid grid-cols-12 gap-x-[var(--gap)] gap-y-5 md:gap-y-8 content-center">
                        <div className="w-head col-span-12 md:col-span-8">
                            <p className="w-num text-sm text-gold mb-3">{String(i + 1).padStart(2, "0")}</p>
                            <h2 className="w-h overflow-hidden pb-[0.08em] font-extrabold leading-[0.94] tracking-[-0.045em]" style={{ fontSize: "clamp(40px,5.4vw,92px)" }}>
                                {p.title}
                            </h2>
                            <span className="w-rule mt-4 block h-0.5 w-24 bg-gold" />
                        </div>
                        <div className="w-meta w-head col-span-12 md:col-span-4 self-end">
                            <dl className="text-sm grid grid-cols-[4.5rem_1fr] sm:grid-cols-2 gap-y-1">
                                <dt className="opacity-50">Role</dt>
                                <dd>{p.role}</dd>
                                <dt className="opacity-50">Stack</dt>
                                <dd>{p.stack}</dd>
                                <dt className="opacity-50 max-sm:[@media(max-height:700px)]:hidden">Year</dt>
                                <dd className="max-sm:[@media(max-height:700px)]:hidden">{p.year}</dd>
                                <dt className="opacity-50">Status</dt>
                                <dd className="text-gold">{p.status}</dd>
                            </dl>
                            <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                                <Link
                                    to="/work/$slug"
                                    params={{ slug: p.slug }}
                                    className="cursor-target inline-flex items-center gap-2 border border-current/35 px-4 py-2 no-underline text-inherit hover:bg-paper hover:text-ink transition-colors"
                                >
                                    Case study <span aria-hidden>↗</span>
                                </Link>
                                {p.liveUrl && (
                                    <a
                                        href={p.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="cursor-target inline-flex items-center gap-2 border border-gold/60 text-gold px-4 py-2 no-underline hover:bg-gold hover:text-ink transition-colors"
                                    >
                                        Live site <span aria-hidden>↗</span>
                                    </a>
                                )}
                            </div>
                        </div>
                        <div className="w-shots col-span-12 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-[var(--gap)]">
                            {p.shots.map((s, k) => (
                                <figure key={s} className={`w-fig m-0 min-w-0 ${k === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                                    <Link
                                        to="/work/$slug"
                                        params={{ slug: p.slug }}
                                        data-cursor="View"
                                        className={`w-frame group/shot relative block aspect-video ${k === 0 ? "max-sm:max-h-[22svh]" : "max-sm:max-h-[11svh]"} overflow-hidden border border-current/25 no-underline text-inherit`}
                                        aria-label={`View ${p.title} case study`}
                                    >
                                        {p.images?.[k] ? (
                                            <img
                                                src={p.images[k]}
                                                alt={s}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-pan absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
                                            />
                                        ) : (
                                            <div className="w-pan absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(128,128,128,.2)_0_9px,transparent_9px_18px)]" />
                                        )}
                                    </Link>
                                    <figcaption className="w-cap hidden sm:flex gap-3 mt-2.5 pt-2 border-t border-current text-sm">
                                        <b className="text-gold font-semibold">{String(k + 1).padStart(2, "0")}</b>
                                        {s}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </article>
                ))}

                <a href="/work" data-cursor="Open" className="w-end cursor-target group w-screen h-full shrink-0 px-[var(--m)] flex flex-col items-start justify-center gap-6">
                    <span className="w-end-h block overflow-hidden font-extrabold leading-[0.9] tracking-[-0.055em] pb-[0.06em]" style={{ fontSize: "min(13vw,24svh)" }}>
                        All work
                    </span>
                    <span className="flex items-center gap-4 text-[15px]">
                        <span className="w-end-btn grid size-14 place-items-center rounded-full border border-current text-xl transition-all duration-500 group-hover:bg-gold group-hover:text-ink group-hover:border-gold group-hover:rotate-45">
                            ↗
                        </span>
                        <span className="w-end-t">Every project and case study</span>
                    </span>
                </a>
            </div>
            <div className="absolute inset-x-[var(--m)] bottom-6 z-10 flex items-end gap-6 text-sm">
                <span ref={cnt} className="w-20 shrink-0 font-semibold tabular-nums">
                    1 / {PROJECTS.length}
                </span>
                <div className="flex flex-1 gap-3">
                    {PROJECTS.map((p, j) => (
                        <button
                            key={p.slug}
                            ref={(el) => {
                                tabs.current[j] = el;
                            }}
                            type="button"
                            data-active={j === 0}
                            aria-label={`Go to ${p.title}`}
                            onClick={() => goTo(j / PROJECTS.length)}
                            className="cursor-target flex-1 py-3 sm:pb-0 sm:pt-2 text-left opacity-40 transition-opacity duration-500 data-[active=true]:opacity-100"
                        >
                            <span className="mb-2 hidden truncate sm:block">
                                <span className="mr-2 text-gold">{String(j + 1).padStart(2, "0")}</span>
                                {p.title}
                            </span>
                            <span className="block h-0.5 bg-current/25">
                                <b
                                    ref={(el) => {
                                        fills.current[j] = el;
                                    }}
                                    className="block h-0.5 origin-left scale-x-0 bg-gold"
                                />
                            </span>
                        </button>
                    ))}
                </div>
                <button
                    ref={skip}
                    type="button"
                    onClick={skipAll}
                    className="cursor-target shrink-0 border border-current px-4 py-2 font-semibold transition-[opacity,background-color,color] duration-500 hover:bg-paper hover:text-ink"
                >
                    Skip work ↓
                </button>
            </div>
        </section>
    );
}
