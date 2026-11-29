import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSON } from "#/constants/personal";
import { trackEvent } from "#/lib/analytics";
import { useSectionTheme } from "../use-section-theme";
import Magnet from "#/components/interactive/magnet";
import TechProximityText from "#/components/interactive/tech-proximity-text";
import { heroDelay } from "#/components/layout/preloader";
import { ROLES } from "./constants";

export default function HeroSection() {
    const ref = useRef<HTMLElement>(null);
    useSectionTheme(ref, "#efebe3", "#0b0b0c");

    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const ctx = gsap.context(() => {
            // one entrance sequence
            gsap.timeline({ delay: heroDelay(), defaults: { ease: "expo.out" } })
                .from(".h-cons", { scaleY: 0, transformOrigin: "top", duration: 1.6, stagger: 0.08 })
                .from(".h-char", { yPercent: 115, rotate: 8, transformOrigin: "0% 100%", duration: 1.5, stagger: 0.03 }, 0.2)
                .from(".h-fade", { opacity: 0, y: 14, duration: 0.9, stagger: 0.06 }, 0.9)
                .from(".h-ticker", { yPercent: 100, duration: 1.1 }, 0.7);

            gsap.to(".h-name", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });

            if (reduce) return;

            // role ticker: speeds up and skews with scroll velocity
            const loop = gsap.to(".h-track", { xPercent: -50, duration: 20, ease: "none", repeat: -1 });
            ScrollTrigger.create({
                trigger: document.body,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (s) => {
                    const v = s.getVelocity();
                    const speed = 1 + Math.min(Math.abs(v) / 200, 8);
                    const dir = v < 0 ? -1 : 1;
                    gsap.fromTo(loop, { timeScale: dir * speed }, { timeScale: 1, duration: 1.2, ease: "power3.out", overwrite: true });
                    gsap.fromTo(".h-track", { skewX: gsap.utils.clamp(-10, 10, -v / 350) }, { skewX: 0, duration: 0.8, ease: "power3.out", overwrite: "auto" });
                },
            });
        }, ref);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} id="top" className="relative min-h-svh flex flex-col justify-end overflow-hidden">
            <div aria-hidden className="absolute inset-0 pointer-events-none flex justify-between">
                {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="h-cons w-px bg-current/20" />
                ))}
            </div>

            <div className="relative flex items-end justify-between gap-6 px-[var(--m)] mb-[clamp(14px,2.4vw,36px)]">
                <div>
                    <p className="h-fade font-medium tracking-[-0.025em] leading-[1.3] max-w-[22ch]" style={{ fontSize: "clamp(20px,2.4vw,36px)" }}>
                        Web apps, mobile apps and the graphics around them.
                    </p>
                    <div className="h-fade flex flex-wrap gap-3 mt-5 text-[15px] font-semibold">
                        <Magnet padding={50} magnetStrength={3}>
                            <a
                                href="#contact"
                                className="cursor-target inline-flex items-center gap-2.5 bg-ink text-paper border border-ink px-5 py-3 hover:bg-transparent hover:text-ink transition-colors"
                            >
                                <i className="size-[7px] rounded-full bg-gold" />
                                Start a project
                            </a>
                        </Magnet>
                        <Magnet padding={50} magnetStrength={3}>
                            <a href="#work" className="cursor-target inline-flex border border-current px-5 py-3 hover:bg-ink hover:text-paper transition-colors">
                                View work
                            </a>
                        </Magnet>
                        <Magnet padding={50} magnetStrength={3}>
                            <a
                                href="/resume-abeleda-nicholas.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackEvent("file_download", { file_name: "resume-abeleda-nicholas.pdf", link_text: "Resume" })}
                                className="cursor-target inline-flex items-center gap-2 border border-current px-5 py-3 hover:bg-ink hover:text-paper transition-colors"
                            >
                                Resume <span aria-hidden>↗</span>
                            </a>
                        </Magnet>
                    </div>
                </div>
                <p className="h-fade hidden md:block text-[13px] leading-snug text-right">
                    <span className="inline-block size-[0.6em] rounded-full bg-gold mr-2" />
                    Open for projects
                    <br />
                    <span className="opacity-60">Next.js, Flutter, Python</span>
                </p>
            </div>

            <h1 className="sr-only">{PERSON.name} — Full-Stack Developer &amp; Designer</h1>
            <div className="h-name relative z-10 ml-[calc(var(--m)-0.05em)] mr-[var(--m)] flex flex-col" aria-hidden="true" style={{ height: "min(42vw,52svh)" }}>
                {PERSON.name
                    .toUpperCase()
                    .split(" ")
                    .map((word, i, words) => (
                        <div key={word} className="relative flex-1 min-h-0">
                            {/* bleed lets dragged / kicked letters travel past the word's box without being clipped.
                                Each word gets room for the rows above / below it: the upper word needs more at the bottom, the lower word more at the top. */}
                            <TechProximityText
                                text={word}
                                fontWeight={500}
                                peakWeight={900}
                                proximityRadius={240}
                                fontSize={420}
                                letterSpacing={-0.04}
                                color="currentColor"
                                accentColor="var(--gold, #c8a664)"
                                align="left"
                                intro="metrics"
                                introDuration={1.8}
                                reveal="letter"
                                reach={180}
                                softness={0.7}
                                specks={10}
                                selection
                                labels={false}
                                guides={false}
                                draggable
                                bounce={0.35}
                                clickKick
                                sweep={false}
                                idleWave
                                proximity
                                bleed={{ top: 600 + i * 300, right: 60, bottom: 140 + (words.length - 1 - i) * 300, left: 60 }}
                            />
                        </div>
                    ))}
            </div>

            <div aria-hidden className="h-ticker relative mt-[clamp(10px,1.6vw,24px)] overflow-hidden bg-ink text-paper">
                <div className="h-track flex w-max">
                    {[0, 1].map((k) => (
                        <div key={k} className="flex shrink-0">
                            {[...ROLES, ...ROLES].map((r, i) => (
                                <span key={i} className="flex items-center gap-8 pr-8 py-3 whitespace-nowrap font-semibold" style={{ fontSize: "clamp(16px,1.6vw,22px)" }}>
                                    {r}
                                    <i className="size-2 rounded-full bg-gold" />
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
