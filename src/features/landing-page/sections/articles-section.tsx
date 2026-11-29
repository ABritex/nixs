import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { gsap } from "#/lib/gsap";
import { ARTICLES } from "#/features/articles/data";
import { pad } from "#/lib/format";
import { useSectionTheme } from "../use-section-theme";
import Magnet from "#/components/interactive/magnet";

const LATEST = [...ARTICLES].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)).slice(0, 2);

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

type Mover = { x: (v: number) => void; y: (v: number) => void };

export default function ArticlesSection() {
    const ref = useRef<HTMLElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const move = useRef<Mover | null>(null);
    const [active, setActive] = useState(0);
    useSectionTheme(ref, "#efebe3", "#0b0b0c");

    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const ctx = gsap.context(() => {
            // cursor-following image preview (desktop, mouse only)
            const el = previewRef.current;
            if (el) {
                gsap.set(el, { autoAlpha: 0, scale: 0.88, yPercent: -50 });
                move.current = {
                    x: gsap.quickTo(el, "x", { duration: reduce ? 0 : 0.55, ease: "power3.out" }),
                    y: gsap.quickTo(el, "y", { duration: reduce ? 0 : 0.55, ease: "power3.out" }),
                };
            }

            if (reduce) return;

            gsap.from(".ar-title", {
                yPercent: 110,
                duration: 1.4,
                ease: "expo.out",
                scrollTrigger: { trigger: ref.current, start: "top 65%" },
            });
            gsap.from(".ar-row", {
                y: 36,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "expo.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: ref.current, start: "top 60%" },
            });
        }, ref);

        return () => {
            move.current = null;
            ctx.revert();
        };
    }, []);

    const place = (e: ReactPointerEvent<HTMLElement>, jump = false) => {
        const el = previewRef.current;
        if (!el) return;
        const x = Math.min(e.clientX + 36, window.innerWidth - el.offsetWidth - 24);
        const y = e.clientY;
        if (jump) gsap.set(el, { x, y });
        else {
            move.current?.x(x);
            move.current?.y(y);
        }
    };

    const show = (i: number, e: ReactPointerEvent<HTMLElement>) => {
        const el = previewRef.current;
        if (e.pointerType !== "mouse" || !el) return;
        setActive(i);
        place(e, true);
        gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
    };

    const track = (e: ReactPointerEvent<HTMLElement>) => {
        if (e.pointerType === "mouse") place(e);
    };

    const hide = () => {
        const el = previewRef.current;
        if (el) gsap.to(el, { autoAlpha: 0, scale: 0.88, duration: 0.3, ease: "power3.out", overwrite: "auto" });
    };

    return (
        <section ref={ref} id="articles" className="relative pt-28 pb-20 sm:pb-24">
            {/* Header: same pattern as the services section */}
            <div className="flex justify-between items-baseline mx-[var(--m)] mb-4 text-[15px] font-semibold">
                <h2 className="overflow-hidden pb-[0.06em]">
                    <span className="ar-title block">Latest articles</span>
                </h2>
                <span className="text-sm opacity-60">
                    <span className="inline-block size-[0.6em] rounded-full bg-gold mr-2" />
                    {ARTICLES.length} published
                </span>
            </div>

            {/* Rows */}
            <div className="border-t border-current/20">
                {LATEST.map((article, i) => (
                    <Link
                        key={article.slug}
                        to="/articles/$slug"
                        params={{ slug: article.slug }}
                        data-cursor="Read"
                        onPointerEnter={(e) => show(i, e)}
                        onPointerMove={track}
                        onPointerLeave={hide}
                        className="ar-row cursor-target group relative block overflow-hidden border-b border-current/20 px-[var(--m)] no-underline text-inherit outline-none transition-colors duration-500 hover:text-paper focus-visible:text-paper"
                    >
                        {/* ink fill that rises from the bottom on hover */}
                        <span
                            aria-hidden
                            className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                        />

                        <div className="relative grid grid-cols-12 items-start gap-x-[var(--gap)] py-7 sm:py-10">
                            <span className="col-span-2 sm:col-span-1 pt-2 text-sm font-semibold tabular-nums opacity-60">{pad(i + 1)}</span>

                            <div className="col-span-10 sm:col-span-11 lg:col-span-7">
                                <h3 className="font-semibold leading-[0.98] tracking-[-0.05em] text-balance" style={{ fontSize: "clamp(1.9rem, 4.6vw, 4.75rem)" }}>
                                    {article.title}
                                </h3>
                                <p className="mt-4 max-w-[52ch] text-sm sm:text-base leading-relaxed opacity-60">{article.description}</p>

                                <div className="mt-4 flex items-center gap-3 text-sm opacity-60 lg:hidden">
                                    <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                                    <i aria-hidden className="size-1 rounded-full bg-current" />
                                    <span>{article.readingTime}</span>
                                </div>

                                {article.image && (
                                    <div className="mt-5 aspect-[1200/630] w-full overflow-hidden bg-ink/[0.02] lg:hidden">
                                        <img src={article.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                                    </div>
                                )}
                            </div>

                            <div className="hidden lg:flex col-span-3 flex-col gap-1 pt-3 text-sm">
                                <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                                <span className="opacity-60">{article.readingTime}</span>
                            </div>

                            <span
                                aria-hidden
                                className="hidden lg:grid col-span-1 justify-self-end size-11 place-items-center border border-current/30 text-lg transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink group-focus-visible:rotate-45 group-focus-visible:border-gold group-focus-visible:bg-gold group-focus-visible:text-ink"
                            >
                                ↗
                            </span>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mx-[var(--m)] mt-8 flex justify-end text-[15px] font-semibold">
                <Magnet padding={40} magnetStrength={3}>
                    <Link
                        to="/articles"
                        data-cursor="Open"
                        className="cursor-target inline-flex items-center gap-2 border border-current px-5 py-3 no-underline text-inherit hover:bg-ink hover:text-paper transition-colors"
                    >
                        All articles <span aria-hidden>↗</span>
                    </Link>
                </Magnet>
            </div>

            {/* Floating image preview that follows the cursor over a row (desktop) */}
            <div
                ref={previewRef}
                aria-hidden
                className="pointer-events-none fixed left-0 top-0 z-30 invisible opacity-0 hidden lg:block w-[clamp(240px,22vw,380px)] aspect-[1200/630] overflow-hidden border border-ink/15 bg-paper"
            >
                {LATEST.map((article, i) =>
                    article.image ? (
                        <img
                            key={article.slug}
                            src={article.image}
                            alt=""
                            decoding="async"
                            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
                        />
                    ) : null,
                )}
            </div>
        </section>
    );
}
