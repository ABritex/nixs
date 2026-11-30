import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Header, SiteFooter } from "#/components/layout/site-chrome";
import { GraphicArt, GraphicLightbox } from "#/components/interactive/graphic-lightbox";
import { pad } from "#/lib/format";
import { responsiveSrcSet } from "#/lib/responsive-image";
import { gsap } from "#/lib/gsap";
import { COLLECTIONS } from "./lib/collections";
import type { Collection, Graphic } from "./lib/collections";

/** One piece, either its real image or the placeholder art. */
function Frame({ g, i, contain }: { g: Graphic; i: number; contain?: boolean }) {
    if (g.image) {
        const srcSet = responsiveSrcSet(g.image);
        const src = srcSet ? g.image.replace(/\.webp$/, "-1200.webp") : g.image;
        return <img src={src} srcSet={srcSet} sizes="(max-width: 1024px) 100vw, 80vw" alt={g.title} decoding="async" className={`block size-full ${contain ? "object-contain" : "object-cover"}`} />;
    }
    return (
        <div className="relative size-full" style={{ background: g.bg, color: g.fg }}>
            <GraphicArt g={g} i={i} />
        </div>
    );
}

/**
 * Main image + the rest of its collection.
 * Click a thumbnail to swap the main image, click the main image for full screen.
 */
export function CollectionViewer({ collection, onClose }: { collection: Collection; onClose: () => void }) {
    const { items, title } = collection;
    const [active, setActive] = useState(0);
    const [full, setFull] = useState(false);
    const closeBtn = useRef<HTMLButtonElement>(null);
    const current = items[active];

    const go = useCallback((d: number) => setActive((a) => (a + d + items.length) % items.length), [items.length]);

    useEffect(() => {
        const prevFocus = document.activeElement as HTMLElement | null;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeBtn.current?.focus();
        return () => {
            document.body.style.overflow = prevOverflow;
            prevFocus?.focus();
        };
    }, []);

    useEffect(() => {
        if (full) return; // the lightbox owns the keys while open
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowRight") go(1);
            else if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [full, go, onClose]);

    return (
        <div role="dialog" aria-modal="true" aria-label={`${title} collection`} data-lenis-prevent className="fixed inset-0 z-[90] flex flex-col bg-ink text-paper">
            {/* top bar */}
            <div className="flex items-baseline gap-4 px-[var(--m)] py-4 text-sm">
                <h2 className="text-lg font-extrabold tracking-[-0.03em] md:text-2xl">{title}</h2>
                <span className="text-paper/60">
                    {current.kind}, {current.year}
                </span>
                <span className="ml-auto tabular-nums text-paper/60">
                    {pad(active + 1)} / {pad(items.length)}
                </span>
                <button
                    ref={closeBtn}
                    type="button"
                    onClick={onClose}
                    className="cursor-target border border-paper/30 px-4 py-2 font-semibold transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-gold"
                >
                    Close
                </button>
            </div>

            <div className="grid min-h-0 flex-1 gap-[var(--gap)] px-[var(--m)] pb-[var(--m)] lg:grid-cols-[1fr_clamp(150px,16vw,240px)]">
                {/* main image */}
                <div className="relative min-h-0">
                    <button type="button" data-cursor="Expand" aria-label={`View ${current.title} full screen`} onClick={() => setFull(true)} className="cursor-target absolute inset-0 block">
                        <div key={active} className="size-full animate-[fadeUp_.5s_cubic-bezier(.22,1,.36,1)]">
                            <Frame g={current} i={active} contain />
                        </div>
                    </button>

                    {items.length > 1 && (
                        <>
                            <button
                                type="button"
                                aria-label="Previous image"
                                onClick={() => go(-1)}
                                className="cursor-target absolute left-0 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-ink/70 text-xl backdrop-blur transition-colors hover:bg-gold hover:text-ink"
                            >
                                ←
                            </button>
                            <button
                                type="button"
                                aria-label="Next image"
                                onClick={() => go(1)}
                                className="cursor-target absolute right-0 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-ink/70 text-xl backdrop-blur transition-colors hover:bg-gold hover:text-ink"
                            >
                                →
                            </button>
                        </>
                    )}
                </div>

                {/* the rest of the collection */}
                {items.length > 1 && (
                    <ul data-lenis-prevent className="m-0 flex list-none gap-3 overflow-x-auto p-0 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden">
                        {items.map((g, i) => (
                            <li key={`${g.title}-${i}`} className="w-24 shrink-0 lg:w-full">
                                <button
                                    type="button"
                                    aria-label={`Show ${g.title}`}
                                    aria-current={i === active}
                                    onClick={() => setActive(i)}
                                    className={`cursor-target block aspect-[4/5] w-full overflow-hidden bg-paper/10 outline-offset-2 transition-opacity focus-visible:outline-2 focus-visible:outline-gold ${
                                        i === active ? "opacity-100 outline outline-2 outline-gold" : "opacity-45 hover:opacity-90"
                                    }`}
                                >
                                    <Frame g={g} i={i} contain />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {full && <GraphicLightbox items={items} index={active} onChange={setActive} onClose={() => setFull(false)} />}
        </div>
    );
}

export function GalleryPage() {
    const [open, setOpen] = useState<Collection | null>(null);
    const ctaRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = gsap.context(() => {
            gsap.to(".gl-ghost", {
                xPercent: -30,
                ease: "none",
                scrollTrigger: { trigger: ctaRef.current, start: "top bottom", end: "bottom bottom", scrub: true },
            });
        }, ctaRef);
        return () => ctx.revert();
    }, []);

    return (
        <div id="top" className="font-sans bg-paper text-ink [--m:clamp(18px,3.2vw,48px)] [--gap:clamp(14px,2vw,30px)]">
            <Header />
            <main className="min-h-svh px-[var(--m)] pt-28 pb-24 md:pb-32">
                <div className="max-w-[1600px] mx-auto">
                    <header className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-8 items-end pb-14 md:pb-20 border-b border-ink/12">
                        <div className="col-span-12 lg:col-span-8">
                            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-gold mb-5">Visual work</p>
                            <h1 className="font-extrabold leading-[0.86] tracking-[-0.065em]" style={{ fontSize: "clamp(3.5rem, 10.5vw, 11rem)" }}>
                                <span className="block">Gallery</span>
                                <span className="block text-ink/30">of graphics.</span>
                            </h1>
                        </div>
                        <div className="col-span-12 lg:col-span-4 lg:pb-3">
                            <p className="text-base md:text-lg leading-relaxed text-ink/60 max-w-[34ch]">Posters, branding, photo edits, and visual explorations.</p>
                            <div className="mt-6 flex items-center gap-4 text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40">
                                <span>{String(COLLECTIONS.length).padStart(2, "0")} Collections</span>
                                <span aria-hidden className="h-px flex-1 bg-ink/12" />
                                <span>Selected</span>
                            </div>
                        </div>
                    </header>

                    <div className="mt-12 md:mt-16 columns-1 sm:columns-2 xl:columns-3 [column-gap:var(--gap)]">
                        {COLLECTIONS.map((collection, i) => {
                            const g = collection.cover;
                            return (
                                <button
                                    key={collection.key}
                                    type="button"
                                    data-cursor="View"
                                    onClick={() => setOpen(collection)}
                                    className="cursor-target group mb-[var(--gap)] block w-full break-inside-avoid overflow-hidden border border-ink/10 text-left transition-colors hover:border-ink/25"
                                >
                                    <div className="overflow-hidden bg-ink/[0.04]">
                                        {g.image ? (
                                            (() => {
                                                const srcSet = responsiveSrcSet(g.image);
                                                const src = srcSet ? g.image.replace(/\.webp$/, "-800.webp") : g.image;
                                                return (
                                                    <img
                                                        src={src}
                                                        srcSet={srcSet}
                                                        alt={g.title}
                                                        loading="lazy"
                                                        decoding="async"
                                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                        className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02]"
                                                    />
                                                );
                                            })()
                                        ) : (
                                            <div className="w-full" style={{ aspectRatio: "4 / 5", background: g.bg, color: g.fg }}>
                                                <GraphicArt g={g} i={i} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-5 sm:p-6 border-t border-ink/10">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/40 mb-2">{pad(i + 1)}</p>
                                                <h2 className="text-xl sm:text-2xl font-bold leading-[1] tracking-[-0.04em]">{collection.title}</h2>
                                                <p className="mt-2 text-sm text-ink/55">
                                                    {collection.items.length} {collection.items.length === 1 ? "piece" : "pieces"}
                                                </p>
                                            </div>
                                            <span
                                                aria-hidden
                                                className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/20 text-gold transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
                                            >
                                                ↗
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </main>

            <section ref={ctaRef} className="relative overflow-hidden bg-deep px-[var(--m)] py-24 text-paper md:py-40">
                <span
                    aria-hidden
                    className="gl-ghost ghost-text pointer-events-none absolute -bottom-[0.12em] left-0 select-none whitespace-nowrap font-extrabold leading-none tracking-[-0.05em]"
                    style={{ fontSize: "26vw", WebkitTextStroke: "1.5px rgba(239,235,227,.18)" }}
                >
                    Work
                </span>
                <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 items-end gap-x-[var(--gap)] gap-y-10">
                    <h2 className="col-span-12 text-balance font-extrabold leading-[0.9] tracking-[-0.06em] lg:col-span-8" style={{ fontSize: "clamp(2.75rem, 6.5vw, 6.5rem)" }}>
                        See the work behind the visuals.
                    </h2>
                    <div className="col-span-12 lg:col-span-4 lg:flex lg:justify-end">
                        <Link to="/work" data-cursor="Open" className="cursor-target group inline-flex items-center gap-4 no-underline text-inherit">
                            <span
                                aria-hidden
                                className="grid size-16 place-items-center rounded-full border border-current text-2xl transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
                            >
                                ↗
                            </span>
                            <span className="text-[15px] font-semibold">View case studies</span>
                        </Link>
                    </div>
                </div>
            </section>

            <SiteFooter />

            {open && <CollectionViewer collection={open} onClose={() => setOpen(null)} />}
        </div>
    );
}
