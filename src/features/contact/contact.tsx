import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { ContactForm } from "./contact-form";
import { ContactDetails } from "./contact-details";

export default function Contact() {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".contact-rise", {
                y: 24,
                opacity: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: "power2.out",
                clearProps: "opacity,transform",
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} id="contact" className="bg-paper text-ink">
            <div className="max-w-[1400px] mx-auto px-[var(--m)] pt-28 sm:pt-32 pb-20 sm:pb-28 [--m:clamp(18px,3.2vw,48px)]">
                <div className="grid grid-cols-12 gap-x-[var(--gap)] gap-y-10 [--gap:clamp(12px,2vw,28px)]">
                    <div className="col-span-12 lg:col-span-7">
                        <p className="contact-rise text-[11px] font-semibold tracking-[0.28em] uppercase text-gold mb-5">Contact</p>
                        <h1 className="contact-rise font-extrabold leading-[0.92] tracking-[-0.055em] text-balance" style={{ fontSize: "clamp(3rem, 8vw, 7.5rem)" }}>
                            Let&apos;s build
                            <br />
                            something real.
                        </h1>
                        <p className="contact-rise mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-ink/65">
                            Have a project, collaboration, or opportunity in mind? Send the details and I&apos;ll get back to you directly.
                        </p>
                    </div>

                    <div className="contact-rise col-span-12 lg:col-span-5 lg:pt-24">
                        <div className="border-t border-ink/15 pt-5 flex flex-col gap-3 text-sm text-ink/60">
                            <p>
                                <span className="text-ink/40 mr-2">Location</span>Philippines
                            </p>
                            <p>
                                <span className="text-ink/40 mr-2">Availability</span>Open to opportunities
                            </p>
                            <p>
                                <span className="text-ink/40 mr-2">Response</span>Within 24–48 hours
                            </p>
                        </div>
                    </div>

                    <div className="contact-rise col-span-12 lg:col-span-7 mt-4">
                        <ContactForm />
                    </div>

                    <div className="contact-rise col-span-12 lg:col-span-5 mt-4 lg:pl-4">
                        <ContactDetails />
                    </div>
                </div>
            </div>
        </section>
    );
}
