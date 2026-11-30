import { pad } from "#/lib/format";
import { responsiveSrcSet } from "#/lib/responsive-image";
import type { Graphic } from "../../constants/graphics";

/** Real artwork if `image` is set, otherwise a labelled placeholder frame. */
export function Art({ g, i }: { g: Graphic; i: number }) {
    if (g.image) {
        const srcSet = responsiveSrcSet(g.image);
        const src = srcSet ? g.image.replace(/\.webp$/, "-800.webp") : g.image;
        return <img src={src} srcSet={srcSet} alt={g.title} loading="lazy" decoding="async" sizes="(max-width: 640px) 80vw, 530px" className="size-full object-cover" />;
    }
    return (
        <>
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(128,128,128,.16)_0_9px,transparent_9px_18px)]" />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm opacity-60">{pad(i + 1)}</span>
            <span className="absolute inset-x-4 bottom-4 font-extrabold leading-[0.9] tracking-[-0.05em]" style={{ fontSize: "min(9vw,8svh)" }}>
                {g.title}
            </span>
        </>
    );
}
