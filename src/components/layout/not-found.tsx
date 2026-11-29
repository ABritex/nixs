import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import FuzzyText from "#/components/effects/fuzzy-text";

export function NotFound() {
    useEffect(() => {
        const meta = document.createElement("meta");
        meta.name = "robots";
        meta.content = "noindex, nofollow";
        meta.setAttribute("data-not-found-seo", "true");
        document.head.appendChild(meta);
        return () => {
            meta.remove();
        };
    }, []);

    return (
        <main className="h-svh overflow-hidden flex flex-col items-center justify-center gap-6 px-6 bg-paper text-ink text-center">
            <FuzzyText
                fontSize="clamp(6rem, 18vw, 14rem)"
                fontWeight={900}
                color="currentColor"
                baseIntensity={0.12}
                hoverIntensity={0.45}
                fuzzRange={24}
                direction="horizontal"
                glitchMode
                glitchInterval={2600}
                glitchDuration={180}
                colorSplit={0.35}
                intro
                introDuration={900}
            >
                404
            </FuzzyText>
            <h1 className="text-sm tracking-[0.2em] uppercase opacity-60 font-sans font-medium">Page not found</h1>
            <Link
                to="/"
                className="cursor-target relative z-10 mt-2 inline-flex items-center gap-2 border border-current px-5 py-3 text-sm font-semibold hover:bg-ink hover:text-paper transition-colors no-underline"
            >
                Back home
            </Link>
        </main>
    );
}
