import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSON } from "#/constants/personal";
import { SOCIALS } from "#/constants/socials";
import { StaggeredMenu } from "#/components/interactive/staggered-menu";
import Magnet from "#/components/interactive/magnet";

export function Header() {
    const bar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const st = ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (s) => {
                if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
            },
        });
        return () => {
            st.kill();
        };
    }, []);

    const menuItems = [
        { label: "Home", ariaLabel: "Go to home page", link: "/" },
        { label: "Work", ariaLabel: "Go to work page", link: "/work" },
        { label: "Gallery", ariaLabel: "Go to gallery page", link: "/gallery" },
        { label: "Articles", ariaLabel: "Go to articles page", link: "/articles" },
        { label: "Contact me", ariaLabel: "Go to contact page", link: "/contact-me" },
    ];

    const socialItems = SOCIALS.map((s) => ({ label: s.label, link: s.url }));

    return (
        <>
            <div ref={bar} aria-hidden className="fixed inset-x-0 top-0 h-0.5 z-[70] bg-gold origin-left scale-x-0 pointer-events-none" />
            <Magnet padding={60} magnetStrength={3} style={{ position: "fixed", top: 32, left: 32, zIndex: 60 }}>
                <a href="/" className="cursor-target block" aria-label="Home">
                    <img src="/logo192.png" alt="Nicholas Abeleda logo" className="h-9 w-9 object-contain" width={36} height={36} />
                </a>
            </Magnet>
            <Magnet
                padding={60}
                magnetStrength={3}
                wrapperClassName="mix-blend-difference text-white"
                style={{ position: "fixed", top: 32, left: 80, zIndex: 60, height: 36, display: "flex", alignItems: "center" }}
            >
                <a href="/" className="cursor-target hidden sm:inline font-semibold no-underline text-inherit" aria-label="Home">
                    {PERSON.name}
                </a>
            </Magnet>
            <StaggeredMenu
                isFixed
                position="right"
                items={menuItems}
                socialItems={socialItems}
                displaySocials
                displayItemNumbering
                colors={["#0f2f2c", "#c8a664"]}
                accentColor="#c8a664"
                menuButtonColor="#ffffff"
                openMenuButtonColor="#0b0b0c"
                panelBackground="#efebe3"
                panelTextColor="#0b0b0c"
                logo={<span aria-hidden="true" />}
            />
        </>
    );
}
