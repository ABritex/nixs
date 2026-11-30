import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { pad } from "#/lib/format";
import { responsiveSrcSet } from "#/lib/responsive-image";
import type { Graphic } from "#/features/landing-page/constants/graphics";

type LenisLike = { stop: () => void; start: () => void };
const getLenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Real artwork if `image` is set, otherwise a labelled placeholder frame. Fills its (relative) parent. */
export function GraphicArt({ g, i, titleSize = "clamp(1.75rem, 3.2vw, 3rem)" }: { g: Graphic; i: number; titleSize?: string }) {
    if (g.image) {
        const srcSet = responsiveSrcSet(g.image);
        const src = srcSet ? g.image.replace(/\.webp$/, "-800.webp") : g.image;
        return <img src={src} srcSet={srcSet} sizes="(max-width: 640px) 80vw, 530px" alt={g.title} loading="lazy" decoding="async" className="size-full object-cover" />;
    }
    return (
        <>
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(128,128,128,.16)_0_9px,transparent_9px_18px)]" />
            <span className="absolute left-4 top-4 text-sm opacity-70">{pad(i + 1)}</span>
            <span className="absolute inset-x-4 bottom-4 font-extrabold leading-[0.9] tracking-[-0.05em]" style={{ fontSize: titleSize }}>
                {g.title}
            </span>
        </>
    );
}

type Props = {
    items: readonly Graphic[];
    index: number;
    onChange: (i: number) => void;
    onClose: () => void;
};

/** Full-screen viewer. Arrow keys or the side buttons move between pieces; Esc, the backdrop or Close leaves. */
export function GraphicLightbox({ items, index, onChange, onClose }: Props) {
    const root = useRef<HTMLDivElement>(null);
    const art = useRef<HTMLDivElement>(null);
    const closeBtn = useRef<HTMLButtonElement>(null);
    const n = items.length;
    const g = items[index];
    const go = (d: number) => onChange((index + d + n) % n);

    // open: pause smooth scroll, take focus, fade in. Close: give both back.
    useEffect(() => {
        const lenis = getLenis();
        lenis?.stop();
        const prev = document.activeElement as HTMLElement | null;
        closeBtn.current?.focus();
        if (!prefersReduced()) gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
        return () => {
            lenis?.start();
            prev?.focus();
        };
    }, []);

    // keyboard: re-bound every render so it always sees the current index
    useEffect(() => {
        const key = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowRight") go(1);
            else if (e.key === "ArrowLeft") go(-1);
            else if (e.key === "Tab") {
                const f = root.current?.querySelectorAll<HTMLElement>("button");
                if (!f?.length) return;
                const first = f[0];
                const last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener("keydown", key);
        return () => window.removeEventListener("keydown", key);
    });

    // each piece reveals with a soft wipe
    useEffect(() => {
        if (prefersReduced()) return;
        gsap.fromTo(
            art.current,
            { clipPath: "inset(8% 8% 8% 8%)", scale: 0.95, opacity: 0 },
            { clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1, duration: 0.8, ease: "expo.out", clearProps: "clipPath" },
        );
    }, [index]);

    const nav = "cursor-target absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-current text-xl transition-colors hover:bg-paper hover:text-ink";

    return (
        <div
            ref={root}
            role="dialog"
            aria-modal="true"
            aria-label={`${g.title}, ${g.kind} ${g.year}`}
            data-cursor="Close"
            onClick={onClose}
            className="fixed inset-0 z-[150] flex flex-col items-center justify-center gap-5 bg-ink/92 px-[var(--m)] py-8 text-paper"
        >
            <div className="absolute inset-x-[var(--m)] top-6 flex items-center justify-between text-sm">
                <span className="tabular-nums">
                    {pad(index + 1)} <span className="opacity-60">/ {pad(n)}</span>
                </span>
                <button ref={closeBtn} type="button" onClick={onClose} className="cursor-target border border-current px-4 py-2 font-semibold transition-colors hover:bg-paper hover:text-ink">
                    Close ✕
                </button>
            </div>

            {n > 1 && (
                <>
                    <button
                        type="button"
                        aria-label="Previous piece"
                        onClick={(e) => {
                            e.stopPropagation();
                            go(-1);
                        }}
                        className={`${nav} left-[var(--m)]`}
                    >
                        ←
                    </button>
                    <button
                        type="button"
                        aria-label="Next piece"
                        onClick={(e) => {
                            e.stopPropagation();
                            go(1);
                        }}
                        className={`${nav} right-[var(--m)]`}
                    >
                        →
                    </button>
                </>
            )}

            <div data-cursor="" onClick={(e) => e.stopPropagation()} className="flex flex-col items-center gap-5">
                <div ref={art} className="overflow-hidden">
                    {g.image ? (
                        (() => {
                            const srcSet = responsiveSrcSet(g.image);
                            const src = srcSet ? g.image.replace(/\.webp$/, "-1200.webp") : g.image;
                            return <img src={src} srcSet={srcSet} sizes="(max-width: 1024px) 100vw, 1200px" alt={g.title} className="block max-h-[72svh] max-w-[min(78vw,1200px)] object-contain" />;
                        })()
                    ) : (
                        <div className="relative aspect-[4/5] h-[min(72svh,860px)] max-w-[78vw]" style={{ background: g.bg, color: g.fg }}>
                            <GraphicArt g={g} i={index} titleSize="clamp(2.5rem, 6vw, 5rem)" />
                        </div>
                    )}
                </div>
                <p className="text-sm">
                    <span className="mr-3 text-gold">{pad(index + 1)}</span>
                    {g.title}
                    <span className="ml-3 opacity-70">
                        {g.kind}, {g.year}
                    </span>
                </p>
            </div>
        </div>
    );
}
