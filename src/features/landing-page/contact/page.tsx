import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { PERSON } from "#/constants/personal";
import { SOCIALS } from "#/constants/socials";
import { useSectionTheme } from "../use-section-theme";
import Magnet from "#/components/interactive/magnet";
import AboutStrip from "./components/about-strip";
import { ContactForm } from "#/features/contact/contact-form";

export default function ContactSection() {
    const ref = useRef<HTMLElement>(null);
    useSectionTheme(ref, "#0f2f2c", "#efebe3");

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 60%" }, defaults: { ease: "expo.out" } });
            tl.from(".c-line", { yPercent: 115, duration: 1.4, stagger: 0.12 }).from(".c-fade", { opacity: 0, y: 16, duration: 0.9, stagger: 0.06 }, 0.5);
            gsap.to(".c-ghost", { xPercent: -30, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true } });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} id="contact" className="relative min-h-svh flex flex-col justify-between overflow-hidden pt-28">
            <span
                aria-hidden
                className="c-ghost ghost-text pointer-events-none absolute bottom-10 left-0 whitespace-nowrap font-extrabold leading-none tracking-[-0.05em] select-none"
                style={{ fontSize: "30vw" }}
            >
                HELLO
            </span>
            <div className="relative grid grid-cols-12 gap-x-[var(--gap)] gap-y-12 px-[var(--m)] items-end">
                <div className="col-span-12 lg:col-span-5">
                    <h2 className="font-extrabold leading-[0.92] tracking-[-0.055em] mb-8" style={{ fontSize: "min(8vw,14svh)" }}>
                        {["Let's build", "something."].map((l) => (
                            <span key={l} className="block overflow-hidden pb-[0.06em]">
                                <span className="c-line block">{l}</span>
                            </span>
                        ))}
                    </h2>
                    <p className="c-fade max-w-md text-base sm:text-lg leading-relaxed text-paper/70 mb-8">
                        Have a project, collaboration, or opportunity in mind? Send the details and I’ll reply within 24–48 hours.
                    </p>
                    <Magnet padding={40} magnetStrength={4}>
                        <a
                            href={`mailto:${PERSON.email}`}
                            className="c-fade cursor-target group relative inline-block overflow-hidden pb-[0.16em] font-bold tracking-[-0.05em] leading-none"
                            style={{ fontSize: "min(3.2vw,7svh)" }}
                        >
                            {PERSON.email}
                            <u className="absolute inset-x-0 bottom-[0.04em] h-0.5 bg-gold origin-left scale-x-[0.18] group-hover:scale-x-100 transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)]" />
                        </a>
                    </Magnet>
                </div>
                <div className="c-fade col-span-12 lg:col-span-6 lg:col-start-7">
                    <ContactForm />
                </div>
            </div>
            <AboutStrip />
            <div className="relative flex justify-between items-center gap-4 mt-8 px-[var(--m)] pt-4 pb-6 border-t border-current/25 text-sm">
                <div className="flex gap-6">
                    {SOCIALS.map((s) => (
                        <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="cursor-target hover:text-gold transition-colors">
                            {s.label}
                        </a>
                    ))}
                </div>
                <span className="hidden sm:inline opacity-60">
                    © {new Date().getFullYear()} {PERSON.name}
                </span>
                <a href="#top" className="cursor-target border border-current px-4 py-2 font-semibold hover:bg-paper hover:text-deep transition-colors">
                    Back to top ↑
                </a>
            </div>
        </section>
    );
}
