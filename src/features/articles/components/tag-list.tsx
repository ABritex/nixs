export function TagList({ tags, tone, max, className = "" }: { tags: string[]; tone: "dark" | "card"; max?: number; className?: string }) {
    const shown = max ? tags.slice(0, max) : tags;
    const hidden = tags.length - shown.length;
    const pill =
        tone === "dark"
            ? "border-paper/20 text-paper/70"
            : "border-ink/20 text-ink/60 group-hover:border-paper/25 group-hover:text-paper/75 group-focus-visible:border-paper/25 group-focus-visible:text-paper/75";
    const more = tone === "dark" ? "text-paper/50" : "text-ink/45 group-hover:text-paper/55 group-focus-visible:text-paper/55";

    return (
        <ul className={`m-0 p-0 list-none flex flex-wrap gap-2 ${className}`}>
            {shown.map((tag) => (
                <li key={tag} className={`text-[11px] tracking-[0.04em] px-2.5 py-1 border transition-colors duration-300 ${pill}`}>
                    {tag}
                </li>
            ))}
            {hidden > 0 && <li className={`text-[11px] px-1.5 py-1 transition-colors duration-300 ${more}`}>+{hidden}</li>}
        </ul>
    );
}
