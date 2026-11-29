import { useEffect, useRef } from "react";

export function CustomScrollbar() {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;

        let lastScrollY = window.scrollY;
        let currentY = 0;
        let targetY = 0;
        let raf = 0;
        let stretchTimer: ReturnType<typeof setTimeout> | null = null;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const updateTarget = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const winHeight = window.innerHeight;
            const barHeight = bar.offsetHeight;
            const maxTop = Math.max(0, winHeight - barHeight - 20);
            const progress = docHeight > 0 ? scrollTop / docHeight : 0;
            targetY = progress * maxTop + 10;

            if (docHeight <= 0) {
                bar.style.opacity = "0";
            } else {
                bar.style.opacity = "1";
            }

            if (scrollTop > lastScrollY) {
                bar.classList.add("is-scrolling-down");
                bar.classList.remove("is-scrolling-up");
            } else if (scrollTop < lastScrollY) {
                bar.classList.add("is-scrolling-up");
                bar.classList.remove("is-scrolling-down");
            }

            if (stretchTimer) clearTimeout(stretchTimer);
            stretchTimer = setTimeout(() => {
                bar.classList.remove("is-scrolling-up", "is-scrolling-down");
            }, 180);

            lastScrollY = scrollTop;
            if (reduced) {
                currentY = targetY;
                bar.style.transform = `translate3d(0, ${targetY}px, 0)`;
            }
        };

        const tick = () => {
            if (!reduced) {
                currentY += (targetY - currentY) * 0.18;
                if (Math.abs(targetY - currentY) < 0.1) currentY = targetY;
                bar.style.transform = `translate3d(0, ${currentY}px, 0)`;
            }
            raf = requestAnimationFrame(tick);
        };

        updateTarget();
        currentY = targetY;
        bar.style.transform = `translate3d(0, ${currentY}px, 0)`;
        raf = requestAnimationFrame(tick);

        window.addEventListener("scroll", updateTarget, { passive: true });
        window.addEventListener("resize", updateTarget);
        const ro = new ResizeObserver(updateTarget);
        ro.observe(document.body);

        return () => {
            cancelAnimationFrame(raf);
            if (stretchTimer) clearTimeout(stretchTimer);
            window.removeEventListener("scroll", updateTarget);
            window.removeEventListener("resize", updateTarget);
            ro.disconnect();
        };
    }, []);

    return <div ref={barRef} className="custom-scrollbar" aria-hidden />;
}
