import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSON } from "#/constants/personal";
import { Monogram } from "#/components/layout/monogram";

const EASE = [0.22, 1, 0.36, 1] as const;

/** The three layers take ~0.9s to cover the screen, so hold at least that long or the exit cuts the entrance short. */
const MIN_MS = 1000;

const LAYERS = [
    { bg: "bg-[#0f2f2c]", delay: 0, exitDelay: 0.12 },
    { bg: "bg-[#c8a664]", delay: 0.07, exitDelay: 0.06 },
    { bg: "bg-paper", delay: 0.14, exitDelay: 0 },
];

type LenisLike = { stop: () => void; start: () => void };
const getLenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;

function labelFor(pathname: string) {
    if (pathname === "/") return "Home";
    if (pathname === "/work") return "Work";
    if (pathname.startsWith("/work/")) return "Case Study";
    if (pathname === "/articles") return "Articles";
    if (pathname.startsWith("/articles/")) return "Article";
    if (pathname === "/gallery") return "Gallery";
    if (pathname === "/contact-me") return "Contact";
    return "Loading";
}

export function RouteLoader() {
    const { isLoading, pathname } = useRouterState({
        select: (s) => ({ isLoading: s.isLoading, pathname: s.location.pathname }),
    });
    const reduce = useReducedMotion();
    const [visible, setVisible] = useState(false);
    const [label, setLabel] = useState("Loading");
    const startedAt = useRef(0);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const firstLoad = useRef(true);

    useEffect(() => {
        if (reduce) return;

        // The first load belongs to the preloader (home) or just renders (deep links). Only later navigations get the wipe.
        if (firstLoad.current) {
            if (!isLoading) firstLoad.current = false;
            return;
        }

        if (isLoading) {
            if (timer.current) clearTimeout(timer.current);
            if (!visible) startedAt.current = Date.now();
            setLabel(labelFor(pathname));
            setVisible(true);
            return;
        }

        if (visible) {
            const remaining = Math.max(0, MIN_MS - (Date.now() - startedAt.current));
            if (timer.current) clearTimeout(timer.current);
            timer.current = setTimeout(() => setVisible(false), remaining);
        }

        return () => {
            if (timer.current) clearTimeout(timer.current);
        };
    }, [isLoading, pathname, visible, reduce]);

    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;
        let refresh: ReturnType<typeof setTimeout> | undefined;
        const unlock = () => {
            delete html.dataset.scrollLocked;
            html.style.overflow = "";
            body.style.overflow = "";
            getLenis()?.start();
        };

        if (visible) {
            html.dataset.scrollLocked = "true";
            html.style.overflow = "hidden";
            body.style.overflow = "hidden";
            getLenis()?.stop();
        } else {
            unlock();
            requestAnimationFrame(() => ScrollTrigger.refresh());
            refresh = setTimeout(() => ScrollTrigger.refresh(), 850);
        }
        return () => {
            if (refresh) clearTimeout(refresh);
            unlock();
        };
    }, [visible]);

    return (
        <>
            {/* the wipe is aria-hidden, so announce the navigation for screen readers */}
            <span role="status" aria-live="polite" className="sr-only">
                {visible ? `Loading ${label}` : ""}
            </span>
            <AnimatePresence>
                {visible &&
                    LAYERS.map((layer, i) => {
                        const isTop = i === LAYERS.length - 1;
                        return (
                            <motion.div
                                key={i}
                                initial={{ x: "104%", skewX: -2 }}
                                animate={{ x: "0%", skewX: 0 }}
                                exit={{ x: "-104%", skewX: 2, transition: { duration: 0.75, delay: layer.exitDelay, ease: EASE } }}
                                transition={{ duration: 0.75, delay: layer.delay, ease: EASE }}
                                className={`fixed inset-0 z-[300] pointer-events-none ${layer.bg} ${isTop ? "flex items-center justify-center text-ink shadow-[-20px_0_60px_rgba(0,0,0,0.08)]" : ""}`}
                                style={{ transformOrigin: "bottom left" }}
                                aria-hidden
                            >
                                {isTop && (
                                    <div className="flex flex-col items-center gap-6 px-6 text-center">
                                        <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-ink/65">{PERSON.name}</p>
                                        <div className="overflow-hidden pb-[0.04em]">
                                            <motion.div initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}>
                                                <Monogram auto size="min(30vw, 40svh)" />
                                            </motion.div>
                                        </div>
                                        <div className="overflow-hidden">
                                            <motion.p
                                                className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-ink/75"
                                                initial={{ y: "110%" }}
                                                animate={{ y: "0%" }}
                                                transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
                                            >
                                                {label}
                                            </motion.p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
            </AnimatePresence>
        </>
    );
}
