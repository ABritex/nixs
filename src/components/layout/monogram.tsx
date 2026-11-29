import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const BASE = "block font-extrabold leading-[0.8] tracking-[-0.03em] select-none whitespace-nowrap";
const OUTLINE = { color: "transparent", WebkitTextStroke: "2px color-mix(in srgb, currentColor 55%, transparent)" } as const;

type Props = {
    /** CSS font-size, e.g. "min(40vw,52svh)" */
    size: string;
    /** false: GSAP drives `.mono-fill` (clip-path) and `.mono-dot` (scale). true: plays by itself (framer-motion). */
    auto?: boolean;
    className?: string;
};

/**
 * "NA." as an outline that fills from the bottom, finished by a gold full stop.
 * Colour follows currentColor, so it works on ink, paper or gold.
 */
export function Monogram({ size, auto = false, className = "" }: Props) {
    return (
        <span aria-hidden className={`relative inline-flex items-end ${className}`} style={{ fontSize: size }}>
            <span className="relative block">
                <span className={BASE} style={OUTLINE}>
                    NA
                </span>
                {auto ? (
                    <motion.span
                        className={`mono-fill absolute inset-0 ${BASE}`}
                        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                        transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
                    >
                        NA
                    </motion.span>
                ) : (
                    <span className={`mono-fill absolute inset-0 ${BASE}`} style={{ clipPath: "inset(100% 0% 0% 0%)" }}>
                        NA
                    </span>
                )}
            </span>
            {auto ? (
                <motion.i
                    className="mono-dot mb-[0.05em] ml-[0.04em] block size-[0.13em] rounded-full bg-gold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 14, delay: 1.1 }}
                />
            ) : (
                <i className="mono-dot mb-[0.05em] ml-[0.04em] block size-[0.13em] rounded-full bg-gold" />
            )}
        </span>
    );
}
