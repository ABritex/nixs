export const GA_MEASUREMENT_ID = "G-M5KSNKME5M";
export const COOKIE_CONSENT_KEY = "cookie-consent";

export type CookieConsentValue = "accepted" | "declined";

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

export function getCookieConsent(): CookieConsentValue | null {
    if (typeof window === "undefined") return null;
    const value = localStorage.getItem(COOKIE_CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
}

export function loadAnalytics() {
    if (typeof window === "undefined" || window.gtag) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
        // Google reads gtag commands as Arguments objects. Arrays are handled differently.
        window.dataLayer?.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
}

export function trackEvent(name: string, params?: Record<string, string | number | boolean>) {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    window.gtag("event", name, params);
}
