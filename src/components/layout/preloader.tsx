import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { PERSON } from "#/constants/personal";
import { Monogram } from "./monogram";

const KEY = "na:preloader-played";
type LenisLike = { stop: () => void; start: () => void };
const getLenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;

/** True once the full preloader has played in this tab. */
export function preloaderSeen() {
    try {
        return sessionStorage.getItem(KEY) === "1";
    } catch {
        return false;
    }
}

/**
 * Seconds the hero waits before its entrance.
 * First visit: the length of the preloader. Later visits: the route transition is covering the screen,
 * so wait until it starts to lift.
 */
export function heroDelay() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0.2;
    return preloaderSeen() ? 0.9 : 2.3;
}

export function Preloader() {
    const root = useRef<HTMLDivElement>(null);
    const pc = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;

        // Once per tab session, and never for reduced motion. Coming back to home uses the route transition instead.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || preloaderSeen()) {
            gsap.set(root.current, { display: "none" });
            return;
        }

        const lock = () => {
            html.dataset.scrollLocked = "true";
            html.style.overflow = "hidden";
            body.style.overflow = "hidden";
            getLenis()?.stop();
        };
        const unlock = () => {
            delete html.dataset.scrollLocked;
            html.style.overflow = "";
            body.style.overflow = "";
            getLenis()?.start();
        };

        lock();
        const fill = root.current!.querySelector<HTMLElement>(".mono-fill");
        const o = { v: 0 };
        const tl = gsap.timeline({
            onComplete: () => {
                unlock();
                try {
                    sessionStorage.setItem(KEY, "1");
                } catch {
                    /* private mode: the preloader simply plays again next time */
                }
            },
        });
        // the outline fills from the bottom in step with the counter, then the gold full stop lands, then the screen lifts
        tl.to(o, {
            v: 100,
            duration: 1.45,
            ease: "power2.inOut",
            onUpdate: () => {
                if (pc.current) pc.current.textContent = `${Math.round(o.v)}%`;
                if (fill) fill.style.clipPath = `inset(${100 - o.v}% 0% 0% 0%)`;
            },
        })
            .from(".pre-line", { scaleY: 0, transformOrigin: "top", duration: 1.2, stagger: 0.08, ease: "expo.out" }, 0)
            .from(".pre-rise", { yPercent: 105, duration: 1.1, ease: "expo.out" }, 0.1)
            .to(".pre-bar", { scaleX: 1, duration: 1.45, ease: "power2.inOut" }, 0)
            .from(".pre-meta", { opacity: 0, y: 10, duration: 0.6, ease: "power2.out", stagger: 0.08 }, 0.15)
            .fromTo(".mono-dot", { scale: 0 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,.45)" }, 1.3)
            .to(root.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 1.6)
            .set(root.current, { display: "none" });

        return () => {
            tl.kill();
            unlock();
        };
    }, []);

    return (
        <div ref={root} aria-hidden className="fixed inset-0 z-[100] bg-ink text-paper flex flex-col justify-between px-[var(--m)] py-6 [--m:clamp(18px,3.2vw,48px)]">
            {/* the same five hairlines as the hero, so the page they lead into feels continuous */}
            <div aria-hidden className="pointer-events-none absolute inset-0 flex justify-between">
                {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="pre-line w-px bg-paper/15" />
                ))}
            </div>

            <div className="pre-meta relative flex items-center justify-between text-[11px] sm:text-xs tracking-[0.22em] uppercase text-paper/60">
                <span>{PERSON.name}</span>
                <span>Portfolio</span>
            </div>

            <div className="relative">
                <p className="pre-meta mb-5 text-[11px] sm:text-xs tracking-[0.28em] uppercase text-gold">Full-Stack Developer · Freelancer</p>
                <div className="overflow-hidden pb-[0.04em]">
                    <Monogram size="min(40vw,52svh)" className="pre-rise" />
                </div>
                <div className="mt-6 flex items-center gap-4">
                    <i className="pre-bar block h-0.5 flex-1 bg-gold origin-left scale-x-0" />
                    <span ref={pc} className="pre-meta block text-right text-sm tabular-nums text-paper/70 min-w-[4ch]">
                        0%
                    </span>
                </div>
            </div>
        </div>
    );
}
