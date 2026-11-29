import { TOPICS } from "../lib/article-utils";

export function TopicFilter({ active, onChange, className = "" }: { active: string | null; onChange: (topic: string | null) => void; className?: string }) {
    const base = "cursor-target px-4 py-2 text-[12px] font-semibold tracking-[0.06em] border transition-colors duration-300";
    const on = "bg-ink text-paper border-ink";
    const off = "bg-transparent text-ink/65 border-ink/20 hover:border-ink hover:text-ink";

    return (
        <div role="group" aria-label="Filter articles by topic" className={`flex flex-wrap items-center gap-2 ${className}`}>
            <button type="button" aria-pressed={active === null} onClick={() => onChange(null)} className={`${base} ${active === null ? on : off}`}>
                All
            </button>
            {TOPICS.map((topic) => (
                <button key={topic} type="button" aria-pressed={active === topic} onClick={() => onChange(active === topic ? null : topic)} className={`${base} ${active === topic ? on : off}`}>
                    {topic}
                </button>
            ))}
        </div>
    );
}
