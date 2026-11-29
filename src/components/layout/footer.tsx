import { PERSON } from "#/constants/personal";
import { SOCIALS } from "#/constants/socials";

export function SiteFooter() {
    return (
        <footer className="bg-deep text-paper px-[var(--m)] py-8 border-t border-current/20 [--m:clamp(18px,3.2vw,48px)]">
            <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm">
                <div className="flex gap-6">
                    {SOCIALS.map((s) => (
                        <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="cursor-target hover:text-gold transition-colors no-underline text-inherit">
                            {s.label}
                        </a>
                    ))}
                </div>
                <span className="opacity-60">
                    © {new Date().getFullYear()} {PERSON.name}
                </span>
                <a
                    href="#top"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="cursor-target border border-current px-4 py-2 font-semibold hover:bg-paper hover:text-deep transition-colors no-underline text-inherit"
                >
                    Back to top ↑
                </a>
            </div>
        </footer>
    );
}
