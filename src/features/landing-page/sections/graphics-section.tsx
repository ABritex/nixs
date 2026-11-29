import { useEffect, useRef, useState } from "react";
import { gsap, SplitText } from "#/lib/gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { pad } from "#/lib/format";
import { GRAPHICS } from "../constants/graphics";
import type { Graphic } from "../constants/graphics";
import { useSectionTheme } from "../use-section-theme";

const TILT = [-3, 4, -2, 5, -4, 2];
const tilt = (i: number) => TILT[i % TILT.length];
// each new piece wipes in from a different edge
const WIPE = ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 100%)", "inset(0% 0% 100% 0%)", "inset(0% 100% 0% 0%)"];

const ITEMS = GRAPHICS.filter((g) => g.group === "Featured Graphics");

type LenisLike = { scrollTo: (y: number, o?: { duration?: number }) => void; stop: () => void; start: () => void };
const getLenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;

/** Real artwork if `image` is set, otherwise a labelled placeholder frame. */
function Art({ g, i }: { g: Graphic; i: number }) {
    if (g.image) return <img src={g.image} alt={g.title} loading="lazy" decoding="async" className="size-full object-cover" />;
    return (
        <>
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(128,128,128,.16)_0_9px,transparent_9px_18px)]" />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm opacity-60">{pad(i + 1)}</span>
            <span className="absolute inset-x-4 bottom-4 font-extrabold leading-[0.9] tracking-[-0.05em]" style={{ fontSize: "min(9vw,8svh)" }}>
                {g.title}
            </span>
        </>
    );
}

/** Full-screen viewer for one piece. Esc, backdrop click or the button closes it. */
function Lightbox({ index, onClose }: { index: number; onClose: () => void }) {
    const root = useRef<HTMLDivElement>(null);
    const closeBtn = useRef<HTMLButtonElement>(null);
    const g = ITEMS[index];

    useEffect(() => {
        const lenis = getLenis();
        lenis?.stop();
        const prev = document.activeElement as HTMLElement | null;
        closeBtn.current?.focus();
        const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", key);

        gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
        gsap.fromTo(root.current!.querySelector(".g-lb-art"), { clipPath: "inset(10% 10% 10% 10%)", scale: 0.94 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.9, ease: "expo.out" });

        return () => {
            window.removeEventListener("keydown", key);
            lenis?.start();
            prev?.focus();
        };
    }, []);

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
            <button
                ref={closeBtn}
                type="button"
                onClick={onClose}
                className="cursor-target absolute right-[var(--m)] top-6 border border-current px-4 py-2 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink"
            >
                Close ✕
            </button>
            <div
                data-cursor=""
                onClick={(e) => e.stopPropagation()}
                className="g-lb-art relative aspect-[4/5] h-[min(76svh,880px)] max-w-full overflow-hidden"
                style={{ background: g.bg, color: g.fg }}
            >
                <Art g={g} i={index} />
            </div>
            <p className="text-sm">
                <span className="mr-3 text-gold">{pad(index + 1)}</span>
                {g.title}
                <span className="ml-3 opacity-60">
                    {g.kind}, {g.year}
                </span>
            </p>
        </div>
    );
}

export default function GraphicsSection() {
    const ref = useRef<HTMLElement>(null);
    const rows = useRef<(HTMLButtonElement | null)[]>([]);
    const dots = useRef<(HTMLSpanElement | null)[]>([]);
    const name = useRef<HTMLSpanElement>(null);
    const trigger = useRef<ScrollTrigger | null>(null);
    const active = useRef(0);
    const instant = useRef<((i: number) => void) | null>(null);
    const [open, setOpen] = useState<number | null>(null);
    useSectionTheme(ref, "#c8a664", "#0b0b0c");

    useEffect(() => {
        const n = ITEMS.length;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let last = -1;
        const setActive = (i: number) => {
            if (i === last) return;
            last = i;
            active.current = i;
            rows.current.forEach((r, j) => r?.setAttribute("data-active", String(j === i)));
            dots.current.forEach((d, j) => d?.setAttribute("data-active", String(j === i)));
            if (name.current) name.current.textContent = ITEMS[i].title;
        };

        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>(".g-card");
            gsap.set(cards, { rotate: (i: number) => tilt(i) });

            // Reduced motion: no pin, no scrub. The rows and dots swap the visible piece instantly.
            if (reduce) {
                const show = (i: number) => {
                    setActive(i);
                    gsap.set(cards, { opacity: (j: number) => (j === i ? 1 : 0), zIndex: (j: number) => (j === i ? n : j) });
                };
                instant.current = show;
                show(0);
                return;
            }

            // entrance: title letters rise, index rows follow, the whole stage lifts in.
            // The stage is a wrapper, so this never fights the scrub tweens that drive each card.
            const split = SplitText.create(".g-title", { type: "chars", charsClass: "inline-block" });
            gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 60%" }, defaults: { ease: "expo.out" } })
                .from(split.chars, { yPercent: 115, rotate: 8, transformOrigin: "0% 100%", duration: 1.4, stagger: 0.03 })
                .from(".g-row", { opacity: 0, y: 30, duration: 1, stagger: 0.07, clearProps: "opacity,transform" }, 0.3)
                .from(".g-stage", { yPercent: 12, opacity: 0, duration: 1.4, clearProps: "opacity,transform" }, 0.2);

            const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: ref.current,
                    start: "top top",
                    end: `+=${(n - 1) * 90}%`,
                    scrub: 0.8,
                    pin: true,
                    anticipatePin: 1,
                    refreshPriority: 1,
                    onUpdate: (s) => setActive(Math.round(s.progress * (n - 1))),
                    onRefresh: (s) => {
                        trigger.current = s;
                    },
                },
            });
            trigger.current = tl.scrollTrigger ?? null;

            tl.to(".g-ghost", { xPercent: -40, duration: n - 1 }, 0).to(".g-rail", { scaleX: 1, duration: n - 1 }, 0);

            // deck: the new piece wipes over the pile, older pieces fan back and fade
            cards.forEach((c, i) => {
                tl.to(".g-roll", { yPercent: -(i * 100) / n, ease: "power2.inOut", duration: 1 }, Math.max(i - 1, 0));
                if (!i) return;
                const at = i - 1;
                const side = i % 2 ? 1 : -1;
                tl.fromTo(c, { clipPath: WIPE[i % 4], scale: 1.1, rotate: tilt(i) + 10 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, rotate: tilt(i), ease: "power3.inOut", duration: 1 }, at);
                tl.fromTo(c.querySelector(".g-inner"), { scale: 1.35 }, { scale: 1, ease: "power3.inOut", duration: 1 }, at);
                tl.to(cards[i - 1], { scale: 0.88, xPercent: side * -9, yPercent: -3, rotate: tilt(i - 1) + side * -5, opacity: 0.6, ease: "power2.inOut", duration: 1 }, at);
                if (i > 1) tl.to(cards[i - 2], { scale: 0.8, opacity: 0, ease: "power2.inOut", duration: 1 }, at);
            });
        }, ref);
        setActive(0);
        return () => ctx.revert();
    }, []);

    // clicking an index row scrolls the pin to that piece (through Lenis, so the smoothing is not fought)
    const jump = (i: number) => {
        const s = trigger.current;
        if (!s) {
            instant.current?.(i);
            return;
        }
        const y = s.start + (i / (ITEMS.length - 1)) * (s.end - s.start);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(y, { duration: 1.4 });
        else window.scrollTo({ top: y });
    };

    return (
        <section ref={ref} id="graphics" className="relative h-svh overflow-hidden px-[var(--m)] pt-24 pb-10 grid grid-cols-12 gap-x-[var(--gap)] gap-y-4 items-center">
            <span
                aria-hidden
                className="g-ghost ghost-text pointer-events-none absolute bottom-[6svh] left-[30vw] whitespace-nowrap font-extrabold leading-none tracking-[-0.05em] select-none"
                style={{ fontSize: "28vw", WebkitTextStroke: "1.5px rgba(11,11,12,.26)" }}
            >
                Visual work
            </span>

            <div className="relative col-span-12 lg:col-span-5 flex flex-col justify-between gap-4 lg:h-full">
                <h2 className="overflow-hidden pb-[0.06em] font-extrabold leading-[0.9] tracking-[-0.055em]" style={{ fontSize: "min(11vw,17svh)" }}>
                    <span className="g-title block">Graphics</span>
                </h2>

                <div role="list" className="hidden lg:flex flex-col">
                    {ITEMS.map((g, i) => (
                        <button
                            key={g.title + i}
                            ref={(el) => {
                                rows.current[i] = el;
                            }}
                            role="listitem"
                            type="button"
                            data-active={i === 0}
                            onClick={() => jump(i)}
                            className="g-row cursor-target group relative flex items-baseline gap-4 overflow-hidden border-t border-current/30 px-3 py-[1.5svh] text-left opacity-60 transition-[opacity,color,translate] duration-500 hover:opacity-90 data-[active=true]:translate-x-3 data-[active=true]:text-paper data-[active=true]:opacity-100"
                        >
                            <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-data-[active=true]:scale-y-100" />
                            <span className="relative w-7 text-sm">{pad(i + 1)}</span>
                            <span className="relative font-bold leading-none tracking-[-0.045em]" style={{ fontSize: "clamp(22px,3vw,48px)" }}>
                                {g.title}
                            </span>
                            <span className="relative ml-auto text-sm">
                                {g.kind}, {g.year}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="flex items-end justify-between gap-6">
                    <div className="flex items-end gap-3">
                        <div className="h-[1em] overflow-hidden font-extrabold leading-none tracking-[-0.06em]" style={{ fontSize: "clamp(56px,8vw,128px)" }} aria-hidden>
                            <div className="g-roll flex flex-col">
                                {ITEMS.map((_, i) => (
                                    <span key={i} className="block h-[1em] leading-none">
                                        {pad(i + 1)}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <span className="pb-[0.6em] text-sm opacity-70">/ {pad(ITEMS.length)}</span>
                    </div>
                    <div className="max-w-[26ch] text-sm leading-relaxed">
                        <p className="hidden sm:block opacity-80">Posters, social posts, logos and photo edits.</p>
                        <p className="lg:hidden mt-1 font-bold">
                            <span ref={name}>{ITEMS[0].title}</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative col-span-12 lg:col-span-7 flex flex-col items-center justify-center gap-4">
                <div
                    role="button"
                    tabIndex={0}
                    aria-label="Open this piece full screen"
                    data-cursor="View"
                    onClick={() => setOpen(active.current)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setOpen(active.current);
                        }
                    }}
                    className="g-stage relative aspect-[4/5] h-[min(46svh,720px)] lg:h-[min(70svh,740px)] outline-offset-8 focus-visible:outline-2 focus-visible:outline-ink"
                >
                    {ITEMS.map((g, i) => (
                        <figure
                            key={g.title + i}
                            className="g-card absolute inset-0 m-0 overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,.55)]"
                            style={{ background: g.bg, color: g.fg, zIndex: i }}
                        >
                            <div className="g-inner absolute inset-0">
                                <Art g={g} i={i} />
                            </div>
                            <figcaption className="absolute inset-x-4 top-4 flex justify-end text-sm mix-blend-difference text-white">
                                <span>{pad(i + 1)}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>

                {/* small screens have no index list: dots show position, the hint explains the gesture */}
                <div className="lg:hidden flex flex-col items-center gap-2">
                    <div className="flex gap-2" aria-hidden>
                        {ITEMS.map((_, i) => (
                            <span
                                key={i}
                                ref={(el) => {
                                    dots.current[i] = el;
                                }}
                                data-active={i === 0}
                                className="block h-1 w-6 bg-current opacity-30 transition-opacity duration-300 data-[active=true]:opacity-100"
                            />
                        ))}
                    </div>
                    <p className="text-xs opacity-70">Scroll to flip through. Tap a piece to enlarge.</p>
                </div>
            </div>

            <div aria-hidden className="absolute inset-x-[var(--m)] bottom-4 h-px bg-current/25">
                <b className="g-rail block h-px origin-left scale-x-0 bg-current" />
            </div>

            {open !== null && <Lightbox index={open} onClose={() => setOpen(null)} />}
        </section>
    );
}
