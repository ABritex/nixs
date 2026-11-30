import { Link } from "@tanstack/react-router";
import { responsiveSrcSet } from "#/lib/responsive-image";
import type { Project } from "../../constants/projects";

type Props = {
    project: Project;
    index: number;
};

export function WorkSlide({ project, index }: Props) {
    return (
        <article className="w-slide w-screen h-full shrink-0 px-[var(--m)] pt-20 sm:pt-28 pb-20 grid grid-cols-12 gap-x-[var(--gap)] gap-y-5 md:gap-y-8 content-center">
            <div className="w-head col-span-12 md:col-span-8">
                <p className="w-num text-sm text-gold mb-3">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="w-h overflow-hidden pb-[0.08em] font-extrabold leading-[0.94] tracking-[-0.045em]" style={{ fontSize: "clamp(40px,5.4vw,92px)" }}>
                    {project.title}
                </h2>
                <span className="w-rule mt-4 block h-0.5 w-24 bg-gold" />
            </div>
            <div className="w-meta w-head col-span-12 md:col-span-4 self-end">
                <dl className="text-sm grid grid-cols-[4.5rem_1fr] sm:grid-cols-2 gap-y-1">
                    <dt className="opacity-65">Role</dt>
                    <dd>{project.role}</dd>
                    <dt className="opacity-65">Stack</dt>
                    <dd>{project.stack}</dd>
                    <dt className="opacity-65 max-sm:[@media(max-height:700px)]:hidden">Year</dt>
                    <dd className="max-sm:[@media(max-height:700px)]:hidden">{project.year}</dd>
                    <dt className="opacity-65">Status</dt>
                    <dd className="text-gold">{project.status}</dd>
                </dl>
                <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                    <Link
                        to="/work/$slug"
                        params={{ slug: project.slug }}
                        className="cursor-target inline-flex items-center gap-2 border border-current/35 px-4 py-2 no-underline text-inherit hover:bg-paper hover:text-ink transition-colors"
                    >
                        Case study <span aria-hidden>↗</span>
                    </Link>
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-target inline-flex items-center gap-2 border border-gold/60 text-gold px-4 py-2 no-underline hover:bg-gold hover:text-ink transition-colors"
                        >
                            Live site <span aria-hidden>↗</span>
                        </a>
                    )}
                </div>
            </div>
            <div className="w-shots col-span-12 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-[var(--gap)]">
                {project.shots.map((s, k) => (
                    <figure key={s} className={`w-fig m-0 min-w-0 ${k === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                        <Link
                            to="/work/$slug"
                            params={{ slug: project.slug }}
                            data-cursor="View"
                            className={`w-frame group/shot relative block aspect-video ${k === 0 ? "max-sm:max-h-[22svh]" : "max-sm:max-h-[11svh]"} overflow-hidden border border-current/25 no-underline text-inherit`}
                            aria-label={`View ${project.title} case study`}
                        >
                            {project.images?.[k] ? (
                                (() => {
                                    const image = project.images[k];
                                    const srcSet = responsiveSrcSet(image);
                                    const src = srcSet ? image.replace(/\.webp$/, "-960.webp") : image;
                                    return (
                                        <img
                                            src={src}
                                            srcSet={srcSet}
                                            alt={s}
                                            loading="lazy"
                                            decoding="async"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                                            className="w-pan absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
                                        />
                                    );
                                })()
                            ) : (
                                <div className="w-pan absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(128,128,128,.2)_0_9px,transparent_9px_18px)]" />
                            )}
                        </Link>
                        <figcaption className="w-cap hidden sm:flex gap-3 mt-2.5 pt-2 border-t border-current text-sm">
                            <b className="text-gold font-semibold">{String(k + 1).padStart(2, "0")}</b>
                            {s}
                        </figcaption>
                    </figure>
                ))}
            </div>
        </article>
    );
}
