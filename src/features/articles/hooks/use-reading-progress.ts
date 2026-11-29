import { useEffect, useState } from "react";
import type { RefObject } from "react";

export function useReadingProgress(articleRef: RefObject<HTMLElement | null>, slug: string) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        setProgress(0);
    }, [slug]);

    useEffect(() => {
        const onScroll = () => {
            const el = articleRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = el.offsetHeight - window.innerHeight * 0.6;
            const passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
            setProgress(Math.min(1, Math.max(0, passed / Math.max(total, 1))));
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [articleRef, slug]);

    return progress;
}
