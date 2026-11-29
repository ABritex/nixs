import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "#/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ lerp: 0.1, anchors: true });
        (window as Window & { __lenis?: Lenis }).__lenis = lenis;
        if (document.documentElement.dataset.scrollLocked === "true") lenis.stop();
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        return () => {
            gsap.ticker.remove(tick);
            if ((window as Window & { __lenis?: Lenis }).__lenis === lenis) {
                delete (window as Window & { __lenis?: Lenis }).__lenis;
            }
            lenis.destroy();
        };
    }, []);
    return null;
}
