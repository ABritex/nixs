import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap, SplitText } from "#/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../../constants/projects";

type Args = {
    ref: RefObject<HTMLElement | null>;
    track: RefObject<HTMLDivElement | null>;
    cnt: RefObject<HTMLSpanElement | null>;
    fills: RefObject<(HTMLElement | null)[]>;
    tabs: RefObject<(HTMLButtonElement | null)[]>;
    skip: RefObject<HTMLButtonElement | null>;
    pin: RefObject<ScrollTrigger | null>;
};

export function useWorkPan({ ref, track, cnt, fills, tabs, skip, pin }: Args) {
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
    }, [cnt, fills, pin, ref, skip, tabs, track]);
}
