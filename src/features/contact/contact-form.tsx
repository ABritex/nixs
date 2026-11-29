import { useContactForm } from "./use-contact-form";

const inputClass = "w-full bg-transparent border-0 border-b border-ink/25 px-0 py-3 text-base text-ink placeholder:text-ink/35 outline-none focus:border-gold transition-colors rounded-none";

export function ContactForm() {
    const { form, state, remaining, error, update, clear, submit } = useContactForm();
    const isBusy = state === "loading";
    const isCooldown = state === "cooldown";
    const seconds = Math.ceil(remaining / 1000);

    return (
        <form onSubmit={submit} className="bg-paper text-ink border border-ink/12 p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/55">Name</span>
                    <input className={inputClass} type="text" name="name" autoComplete="name" placeholder="Your name" value={form.name} required onChange={(e) => update("name", e.target.value)} />
                </label>
                <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/55">Email</span>
                    <input
                        className={inputClass}
                        type="email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        placeholder="you@example.com"
                        value={form.email}
                        required
                        onChange={(e) => update("email", e.target.value)}
                    />
                </label>
            </div>

            <label className="flex flex-col gap-2 mt-5">
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/55">Subject</span>
                <input className={inputClass} type="text" name="subject" placeholder="What's this about?" value={form.subject} required onChange={(e) => update("subject", e.target.value)} />
            </label>

            <label className="flex flex-col gap-2 mt-5">
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-ink/55">Message</span>
                <textarea
                    className={`${inputClass} resize-none min-h-[120px]`}
                    name="message"
                    placeholder="Tell me about your project, idea, or opportunity…"
                    value={form.message}
                    required
                    rows={4}
                    onChange={(e) => update("message", e.target.value)}
                />
            </label>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                    type="submit"
                    disabled={isBusy || isCooldown}
                    className="cursor-target inline-flex items-center justify-center gap-2 bg-ink text-paper px-7 py-3.5 text-sm font-semibold tracking-wide hover:bg-gold hover:text-ink transition-colors disabled:opacity-45 disabled:pointer-events-none"
                >
                    {isBusy ? "Sending..." : isCooldown ? `Wait ${seconds}s` : "Send message"}
                    {!isBusy && !isCooldown ? <span aria-hidden>↗</span> : null}
                </button>
                <button
                    type="button"
                    onClick={clear}
                    className="cursor-target inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold tracking-wide border border-ink/20 text-ink/70 hover:text-ink hover:border-ink/45 transition-colors"
                >
                    Clear
                </button>

                <div className="sm:ml-auto text-sm min-h-[1.5rem]" aria-live="polite">
                    {state === "success" && <span className="text-ink/70">Message sent. I’ll get back to you soon.</span>}
                    {state === "error" && <span className="text-red-700">{error}</span>}
                    {isCooldown && <span className="text-ink/55">You can send another message shortly.</span>}
                </div>
            </div>
        </form>
    );
}
