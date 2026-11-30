import { cn } from "#/lib/utils";
import { responsiveSrcSet } from "#/lib/responsive-image";

interface WorkImageFrameProps {
    cover: string | null;
    title: string;
    index: number;
    className?: string;
    imageClassName?: string;
    aspect?: string;
    sizes?: string;
    priority?: boolean;
    label?: string;
}

export function WorkImageFrame({ cover, title, index, className, imageClassName, aspect = "aspect-[16/10]", sizes, priority = false, label }: WorkImageFrameProps) {
    const number = String(index).padStart(2, "0");

    return (
        <div className={cn("group/frame relative overflow-hidden border border-current/15 bg-ink/[0.03]", aspect, className)}>
            {cover ? (
                <>
                    {(() => {
                        const srcSet = responsiveSrcSet(cover);
                        const src = srcSet ? cover.replace(/\.webp$/, priority ? "-1280.webp" : "-960.webp") : cover;
                        return (
                            <img
                                src={src}
                                srcSet={srcSet}
                                alt={title}
                                loading={priority ? "eager" : "lazy"}
                                decoding="async"
                                fetchPriority={priority ? "high" : "auto"}
                                sizes={sizes}
                                className={cn("absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/frame:scale-[1.03]", imageClassName)}
                            />
                        );
                    })()}
                    {label && (
                        <div className="absolute left-5 top-5 md:left-7 md:top-7 z-10">
                            <span className="inline-flex px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase bg-paper/88 text-ink backdrop-blur-sm border border-current/10">
                                {label}
                            </span>
                        </div>
                    )}
                </>
            ) : (
                <div className={cn("absolute inset-0 flex flex-col justify-between p-5 md:p-7 text-ink", imageClassName)}>
                    <div
                        aria-hidden
                        className="absolute inset-0 opacity-[0.55]"
                        style={{
                            backgroundImage: "linear-gradient(to right, rgba(11,11,12,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,12,0.08) 1px, transparent 1px)",
                            backgroundSize: "28px 28px",
                        }}
                    />
                    <div
                        aria-hidden
                        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,137,42,0.18),transparent_45%),linear-gradient(135deg,rgba(239,235,227,0.2),rgba(11,11,12,0.03))]"
                    />
                    <div className="relative flex items-start justify-between gap-4">
                        <span className="text-[11px] font-semibold tracking-[0.24em] uppercase text-gold">{label ?? "Project visual"}</span>
                        <span className="text-[11px] font-semibold tracking-[0.24em] uppercase opacity-45">{number}</span>
                    </div>
                    <div className="relative">
                        <div aria-hidden className="font-extrabold leading-none tracking-[-0.06em] opacity-[0.08] select-none" style={{ fontSize: "clamp(72px,12vw,180px)" }}>
                            {number}
                        </div>
                        <p className="mt-3 max-w-[18ch] text-sm md:text-base font-semibold leading-tight tracking-[-0.02em] opacity-70">{title}</p>
                    </div>
                </div>
            )}
            <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-current/10" />
        </div>
    );
}
