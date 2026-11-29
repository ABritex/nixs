import { CONTACT_LINKS, META, SUPPORT_LINKS } from "./constants";
import { PERSON } from "#/constants/personal";

export function ContactDetails() {
    return (
        <div className="flex flex-col gap-10">
            <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/45 mb-4">Direct</p>
                <a href={`mailto:${PERSON.email}`} className="cursor-target group inline-flex flex-col gap-1 no-underline text-inherit">
                    <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink group-hover:text-gold transition-colors">{PERSON.email}</span>
                    <span className="text-sm text-ink/50">Reply within 24–48 hours</span>
                </a>
            </div>

            <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/45 mb-4">Elsewhere</p>
                <div className="flex flex-col border-t border-ink/12">
                    {CONTACT_LINKS.filter((l) => l.label !== "Email").map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="cursor-target group flex items-center justify-between gap-4 py-4 border-b border-ink/12 no-underline text-inherit hover:text-gold transition-colors"
                        >
                            <span className="flex items-center gap-3">
                                {typeof link.icon === "string" ? (
                                    <img src={link.icon} alt="" className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" width={16} height={16} loading="lazy" decoding="async" />
                                ) : (
                                    <span className="text-ink/60">{link.icon}</span>
                                )}
                                <span className="text-sm font-medium tracking-wide">{link.label}</span>
                            </span>
                            <span className="text-xs text-ink/40 group-hover:text-gold/70 transition-colors">{link.value}</span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {META.map((item) => (
                    <div key={item.label} className="border-t border-ink/12 pt-4">
                        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/45 mb-2">{item.label}</p>
                        <p className="text-sm text-ink/75">{item.value}</p>
                    </div>
                ))}
            </div>

            <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/45 mb-4">Support</p>
                <div className="flex flex-wrap gap-3">
                    {SUPPORT_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-target inline-flex items-center gap-2 border border-ink/15 px-4 py-2.5 text-sm text-ink/75 hover:text-ink hover:border-gold/60 transition-colors no-underline"
                        >
                            <img src={link.icon} alt="" className="w-4 h-4" width={16} height={16} loading="lazy" decoding="async" />
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
