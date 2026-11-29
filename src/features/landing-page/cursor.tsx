import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";

/**
 * Custom cursor ring + label.
 * - `.cursor-target`        -> ring grows
 * - `data-cursor="View"`    -> ring grows, fills, and shows the label
 *
 * Colours come from --cursor-fg / --cursor-bg, which useSectionTheme sets per section,
 * so the ring is ink on paper/gold and paper on ink/deep (no blend-mode colour shifts).
 * Keeps the native cursor visible.
 */
export default function Cursor() {
    const wrap = useRef<HTMLDivElement>(null);
    const ring = useRef<HTMLDivElement>(null);
    const label = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const fine = window.matchMedia("(pointer: fine)").matches;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!fine || reduce) return;

        const wx = gsap.quickTo(wrap.current, "x", { duration: 0.45, ease: "power3" });
        const wy = gsap.quickTo(wrap.current, "y", { duration: 0.45, ease: "power3" });
        let shown = false;

        const move = (e: PointerEvent) => {
            if (!shown) {
                shown = true;
                gsap.to(wrap.current, { opacity: 1, duration: 0.3 });
            }
            wx(e.clientX);
            wy(e.clientY);

            const el = e.target as HTMLElement;
            const hit = el.closest(".cursor-target, [data-cursor]");
            const text = el.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "";
            gsap.to(ring.current, { scale: text ? 3.4 : hit ? 1.8 : 1, duration: 0.5, ease: "expo.out", overwrite: "auto" });
            ring.current?.setAttribute("data-filled", String(!!text));
            if (label.current) label.current.textContent = text;
        };
        const leave = () => {
            shown = false;
            gsap.to(wrap.current, { opacity: 0, duration: 0.3 });
        };

        window.addEventListener("pointermove", move);
        document.documentElement.addEventListener("pointerleave", leave);
        return () => {
            window.removeEventListener("pointermove", move);
            document.documentElement.removeEventListener("pointerleave", leave);
        };
    }, []);

    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[200] transition-colors duration-500" style={{ color: "var(--cursor-fg, #0b0b0c)" }}>
            <div ref={wrap} className="absolute left-0 top-0 opacity-0">
                <div ref={ring} className="absolute -left-[18px] -top-[18px] size-9 rounded-full border border-current transition-colors duration-300 data-[filled=true]:bg-current" />
                <span ref={label} className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[11px] font-semibold" style={{ color: "var(--cursor-bg, #efebe3)" }} />
            </div>
        </div>
    );
}
