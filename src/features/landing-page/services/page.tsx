import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "#/lib/gsap";
import { useSectionTheme } from "../use-section-theme";
import FlowingMenu from "#/components/interactive/flowing-menu";
import { SERVICES } from "./constants";

export default function ServicesSection() {
    const ref = useRef<HTMLElement>(null);
    useSectionTheme(ref, "#efebe3", "#0b0b0c");

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".sv-title", {
                yPercent: 110,
                duration: 1.4,
                ease: "expo.out",
                scrollTrigger: { trigger: ref.current, start: "top 65%" },
            });
        }, ref);

        // Layout settles late after a client-side navigation (fonts, pin-spacers), so refresh a few times.
        // FlowingMenu re-measures itself when its layout changes, so it no longer needs to be remounted.
        const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
        const t1 = setTimeout(() => ScrollTrigger.refresh(), 300);
        const t2 = setTimeout(() => ScrollTrigger.refresh(), 900);

        return () => {
            cancelAnimationFrame(raf);
            clearTimeout(t1);
            clearTimeout(t2);
            ctx.revert();
        };
    }, []);

    return (
        <section ref={ref} id="services" className="relative h-svh flex flex-col pt-28 pb-8">
            <div className="flex justify-between items-baseline mx-[var(--m)] mb-4 text-[15px] font-semibold">
                <h2 className="overflow-hidden pb-[0.06em]">
                    <span className="sv-title block">What I can build for you</span>
                </h2>
                <span className="text-sm opacity-60">Taking projects for 2026</span>
            </div>
            <div className="flex-1 min-h-0 border-t border-current/20">
                <FlowingMenu
                    items={SERVICES}
                    align="left"
                    showIndex
                    showArrow
                    dimInactive
                    dividers
                    intro
                    speed={55}
                    bgColor="transparent"
                    textColor="currentColor"
                    marqueeBgColor="#0b0b0c"
                    marqueeTextColor="#efebe3"
                    borderColor="rgba(11,11,12,0.2)"
                />
            </div>
        </section>
    );
}
