import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "#/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Cross-fades the page background/text colour while this section is centred in the viewport.
 * Also publishes --cursor-fg / --cursor-bg so the custom cursor always contrasts with the section.
 */
export function useSectionTheme(ref: RefObject<HTMLElement | null>, bg: string, fg: string) {
    useEffect(() => {
        const st = ScrollTrigger.create({
            trigger: ref.current,
            start: "top 50%",
            end: "bottom 50%",
            onToggle: (s) => {
                if (!s.isActive) return;
                const root = document.documentElement.style;
                root.setProperty("--cursor-fg", fg);
                root.setProperty("--cursor-bg", bg);
                gsap.to(document.body, { backgroundColor: bg, color: fg, duration: 0.7, ease: "power2.out", overwrite: "auto" });
                if (ref.current) gsap.to(ref.current, { backgroundColor: bg, color: fg, duration: 0.7, ease: "power2.out", overwrite: "auto" });
            },
        });
        return () => st.kill();
    }, [ref, bg, fg]);
}
