const GRAPHICS_WIDTHS = [480, 800, 1200] as const;
const WORK_WIDTHS = [640, 960, 1280] as const;

function withWidth(src: string, width: number) {
    return src.replace(/\.webp$/, `-${width}.webp`);
}

export function responsiveSrcSet(src: string): string | undefined {
    if (!src.endsWith(".webp")) return undefined;
    if (src.includes("/images/graphics-card/")) {
        return GRAPHICS_WIDTHS.map((w) => `${withWidth(src, w)} ${w}w`).join(", ");
    }
    if (src.includes("/images/workl-shot/")) {
        return WORK_WIDTHS.map((w) => `${withWidth(src, w)} ${w}w`).join(", ");
    }
    return undefined;
}
