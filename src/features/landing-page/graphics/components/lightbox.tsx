import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { pad } from "#/lib/format";
import { ITEMS } from "../constants";
import { getLenis } from "../lib/get-lenis";
import { Art } from "./art";

/** Full-screen viewer for one piece. Esc, backdrop click or the button closes it. */
export function Lightbox({ index, onClose }: { index: number; onClose: () => void }) {
    const root = useRef<HTMLDivElement>(null);
    const closeBtn = useRef<HTMLButtonElement>(null);
    const g = ITEMS[index];

    useEffect(() => {
        const lenis = getLenis();
        lenis?.stop();
        const prev = document.activeElement as HTMLElement | null;
        closeBtn.current?.focus();
        const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", key);

        gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
        gsap.fromTo(root.current!.querySelector(".g-lb-art"), { clipPath: "inset(10% 10% 10% 10%)", scale: 0.94 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.9, ease: "expo.out" });

        return () => {
            window.removeEventListener("keydown", key);
            lenis?.start();
            prev?.focus();
        };
    }, [onClose]);

    return (
        <div
            ref={root}
            role="dialog"
            aria-modal="true"
            aria-label={`${g.title}, ${g.kind} ${g.year}`}
            data-cursor="Close"
            onClick={onClose}
            className="fixed inset-0 z-[150] flex flex-col items-center justify-center gap-5 bg-ink/92 px-[var(--m)] py-8 text-paper"
        >
            <button
                ref={closeBtn}
                type="button"
                onClick={onClose}
                className="cursor-target absolute right-[var(--m)] top-6 border border-current px-4 py-2 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink"
            >
                Close ✕
            </button>
            <div
                data-cursor=""
                onClick={(e) => e.stopPropagation()}
                className="g-lb-art relative aspect-[4/5] h-[min(76svh,880px)] max-w-full overflow-hidden"
                style={{ background: g.bg, color: g.fg }}
            >
                <Art g={g} i={index} />
            </div>
            <p className="text-sm">
                <span className="mr-3 text-gold">{pad(index + 1)}</span>
                {g.title}
                <span className="ml-3 opacity-60">
                    {g.kind}, {g.year}
                </span>
            </p>
        </div>
    );
}
