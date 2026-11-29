import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
    server: {
        SERVER_URL: z.string().url().optional(),
        GMAIL_USER: z.string().email(),
        GMAIL_APP_PASSWORD: z.string().min(1),
        MAIL_TO: z.string().email().optional(),
    },
    clientPrefix: "VITE_",
    client: {
        VITE_APP_TITLE: z.string().min(1).optional(),
        VITE_SITE_URL: z.string().url().optional(),
    },
    runtimeEnv: {
        SERVER_URL: typeof process !== "undefined" ? process.env.SERVER_URL : undefined,
        GMAIL_USER: typeof process !== "undefined" ? process.env.GMAIL_USER : undefined,
        GMAIL_APP_PASSWORD: typeof process !== "undefined" ? process.env.GMAIL_APP_PASSWORD : undefined,
        MAIL_TO: typeof process !== "undefined" ? process.env.MAIL_TO : undefined,
        VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
        VITE_SITE_URL: import.meta.env.VITE_SITE_URL,
    },
    emptyStringAsUndefined: true,
});
