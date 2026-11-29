import { useEffect, useState } from "react";
import type { Article } from "#/features/articles/data";

type Section = Article["sections"][number];

export function useActiveSection(sections: Section[], slug: string) {
    const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

    useEffect(() => {
        setActiveId(sections[0]?.id ?? "");
    }, [slug, sections]);

    useEffect(() => {
        const headings = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => Boolean(el));
        if (!headings.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
                    .at(0);
                if (visible) setActiveId(visible.target.id);
            },
            { rootMargin: "-15% 0px -70% 0px", threshold: [0, 1] },
        );

        headings.forEach((h) => observer.observe(h));
        return () => observer.disconnect();
    }, [slug, sections]);

    return activeId;
}
