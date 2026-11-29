import { useEffect, useState } from "react";
import { COOKIE_CONSENT_KEY, getCookieConsent, loadAnalytics } from "#/lib/analytics";
import type { CookieConsentValue } from "#/lib/analytics";

export function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = getCookieConsent();
        if (consent === "accepted") {
            loadAnalytics();
            return;
        }
        if (consent === null) setVisible(true);
    }, []);

    const choose = (value: CookieConsentValue) => {
        localStorage.setItem(COOKIE_CONSENT_KEY, value);
        if (value === "accepted") loadAnalytics();
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div
            role="dialog"
            aria-label="Cookie consent"
            aria-live="polite"
            className="fixed inset-x-0 bottom-0 z-[90] p-4 sm:p-6 pointer-events-none"
        >
            <div className="pointer-events-auto mx-auto max-w-3xl border border-ink/15 bg-paper/95 text-ink backdrop-blur-md shadow-[0_8px_30px_rgba(11,11,12,0.08)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <p className="text-sm leading-relaxed text-ink/75 flex-1">
                    This site uses cookies for basic analytics to understand visits and improve the experience. You can accept or decline analytics cookies.
                </p>
                <div className="flex items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={() => choose("declined")}
                        className="cursor-target px-4 py-2 text-sm font-semibold border border-ink/20 text-ink/75 hover:border-ink hover:text-ink transition-colors"
                    >
                        Decline
                    </button>
                    <button
                        type="button"
                        onClick={() => choose("accepted")}
                        className="cursor-target px-4 py-2 text-sm font-semibold bg-ink text-paper border border-ink hover:bg-gold hover:border-gold hover:text-ink transition-colors"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}
