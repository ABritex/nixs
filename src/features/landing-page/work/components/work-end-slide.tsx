export function WorkEndSlide() {
    return (
        <a href="/work" data-cursor="Open" className="w-end cursor-target group w-screen h-full shrink-0 px-[var(--m)] flex flex-col items-start justify-center gap-6">
            <span className="w-end-h block overflow-hidden font-extrabold leading-[0.9] tracking-[-0.055em] pb-[0.06em]" style={{ fontSize: "min(13vw,24svh)" }}>
                All work
            </span>
            <span className="flex items-center gap-4 text-[15px]">
                <span className="w-end-btn grid size-14 place-items-center rounded-full border border-current text-xl transition-all duration-500 group-hover:bg-gold group-hover:text-ink group-hover:border-gold group-hover:rotate-45">
                    ↗
                </span>
                <span className="w-end-t">Every project and case study</span>
            </span>
        </a>
    );
}
