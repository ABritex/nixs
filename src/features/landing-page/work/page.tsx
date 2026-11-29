import { useRef } from "react";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../constants/projects";
import { useSectionTheme } from "../use-section-theme";
import { WorkSlide } from "./components/work-slide";
import { WorkEndSlide } from "./components/work-end-slide";
import { useWorkPan } from "./hooks/use-work-pan";

export default function WorkSection() {
    const ref = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const cnt = useRef<HTMLSpanElement>(null);
    const fills = useRef<(HTMLElement | null)[]>([]);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const skip = useRef<HTMLButtonElement>(null);
    const pin = useRef<ScrollTrigger | null>(null);
    useSectionTheme(ref, "#0b0b0c", "#efebe3");

    // jump to a point in the pan (0 = first project, 1 = end of the strip)
    const goTo = (p: number) => {
        const s = pin.current;
        if (s) window.scrollTo({ top: s.start + p * (s.end - s.start) });
    };

    // leave the section entirely: land on the next one
    const skipAll = () => {
        const s = pin.current;
        if (s) window.scrollTo({ top: s.end + window.innerHeight });
    };

    useWorkPan({ ref, track, cnt, fills, tabs, skip, pin });

    return (
        <section ref={ref} id="work" className="relative h-svh overflow-hidden bg-ink text-paper">
            <div
                aria-hidden
                className="w-ghost absolute left-[2vw] top-1/2 -translate-y-1/2 whitespace-nowrap font-extrabold leading-none tracking-[-0.05em] pointer-events-none select-none z-0"
                style={{ fontSize: "34vw", color: "transparent", WebkitTextStroke: "1px rgba(239,235,227,.5)" }}
            >
                Selected
            </div>
            <div ref={track} className="relative z-[1] flex h-full w-max">
                {PROJECTS.map((p, i) => (
                    <WorkSlide key={p.slug} project={p} index={i} />
                ))}
                <WorkEndSlide />
            </div>
            <div className="absolute inset-x-[var(--m)] bottom-6 z-10 flex items-end gap-6 text-sm">
                <span ref={cnt} className="w-20 shrink-0 font-semibold tabular-nums">
                    1 / {PROJECTS.length}
                </span>
                <div className="flex flex-1 gap-3">
                    {PROJECTS.map((p, j) => (
                        <button
                            key={p.slug}
                            ref={(el) => {
                                tabs.current[j] = el;
                            }}
                            type="button"
                            data-active={j === 0}
                            aria-label={`Go to ${p.title}`}
                            onClick={() => goTo(j / PROJECTS.length)}
                            className="cursor-target flex-1 py-3 sm:pb-0 sm:pt-2 text-left opacity-40 transition-opacity duration-500 data-[active=true]:opacity-100"
                        >
                            <span className="mb-2 hidden truncate sm:block">
                                <span className="mr-2 text-gold">{String(j + 1).padStart(2, "0")}</span>
                                {p.title}
                            </span>
                            <span className="block h-0.5 bg-current/25">
                                <b
                                    ref={(el) => {
                                        fills.current[j] = el;
                                    }}
                                    className="block h-0.5 origin-left scale-x-0 bg-gold"
                                />
                            </span>
                        </button>
                    ))}
                </div>
                <button
                    ref={skip}
                    type="button"
                    onClick={skipAll}
                    className="cursor-target shrink-0 border border-current px-4 py-2 font-semibold transition-[opacity,background-color,color] duration-500 hover:bg-paper hover:text-ink"
                >
                    Skip work ↓
                </button>
            </div>
        </section>
    );
}
