import { useCallback, useEffect, useState } from "react";
import { trackEvent } from "#/lib/analytics";
import { CONTACT_COOLDOWN_MS, CONTACT_COOLDOWN_STORAGE_KEY } from "./constants";
import { sendContactEmail } from "./send-contact-email";

export type ContactFormState = "idle" | "loading" | "success" | "error" | "cooldown";

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const EMPTY_FORM: ContactFormData = { name: "", email: "", subject: "", message: "" };

export function useContactForm() {
    const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
    const [state, setState] = useState<ContactFormState>("idle");
    const [remaining, setRemaining] = useState(0);
    const [error, setError] = useState<string | null>(null);

    const getCooldownEnd = useCallback((): number => {
        const stored = localStorage.getItem(CONTACT_COOLDOWN_STORAGE_KEY);
        return stored ? parseInt(stored, 10) : 0;
    }, []);

    useEffect(() => {
        const cooldownEnd = getCooldownEnd();
        const now = Date.now();
        if (cooldownEnd > now) {
            setState("cooldown");
            setRemaining(cooldownEnd - now);
        }
    }, [getCooldownEnd]);

    useEffect(() => {
        if (state !== "cooldown" || remaining <= 0) return;
        const interval = setInterval(() => {
            const cooldownEnd = getCooldownEnd();
            const left = cooldownEnd - Date.now();
            if (left <= 0) {
                setRemaining(0);
                setState("idle");
                localStorage.removeItem(CONTACT_COOLDOWN_STORAGE_KEY);
                clearInterval(interval);
            } else {
                setRemaining(left);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [state, remaining, getCooldownEnd]);

    const update = useCallback((key: keyof ContactFormData, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    }, []);

    const clear = useCallback(() => {
        setForm(EMPTY_FORM);
        setError(null);
        if (state !== "cooldown") setState("idle");
    }, [state]);

    const submit = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();
            setError(null);

            const cooldownEnd = getCooldownEnd();
            if (Date.now() < cooldownEnd) {
                setState("cooldown");
                return;
            }

            setState("loading");
            try {
                await sendContactEmail({ data: form });
                trackEvent("generate_lead", { form: "contact", subject: form.subject || "unknown" });
                setState("success");
                setForm(EMPTY_FORM);
                const newCooldownEnd = Date.now() + CONTACT_COOLDOWN_MS;
                localStorage.setItem(CONTACT_COOLDOWN_STORAGE_KEY, newCooldownEnd.toString());
                setRemaining(CONTACT_COOLDOWN_MS);
                setTimeout(() => setState("cooldown"), 3000);
            } catch (err) {
                console.error("Contact form error:", err);
                setError("Something went wrong. Try again or email me directly.");
                setState("error");
            }
        },
        [form, getCooldownEnd],
    );

    return { form, state, remaining, error, update, clear, submit };
}
