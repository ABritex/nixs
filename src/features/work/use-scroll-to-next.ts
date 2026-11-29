import { useEffect, useRef } from "react";

type Options = {
    enabled: boolean;
    /** Called every change with a value from 0 to 1. Must be cheap (no React state). */
    onProgress: (progress: number) => void;
    /** Called once when progress reaches 1. */
    onComplete: () => void;
    /** Pixels of downward scroll intent needed to fill the ring. */
    distance?: number;
    /** ms without input before the ring starts draining. */
    idleMs?: number;
    /** How fast it drains, in "full rings" per second. */
    drainPerSec?: number;
    /** ms to ignore input after reaching the bottom (kills trackpad momentum). */
    armDelayMs?: number;
    /** Change this to reset internal progress state (e.g. current slug). */
    resetKey?: string | number;
};

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function useScrollToNext({ enabled, onProgress, onComplete, distance = 900, idleMs = 180, drainPerSec = 2.5, armDelayMs = 250, resetKey }: Options) {
    // Keep latest callbacks without re-subscribing listeners.
    const callbacks = useRef({ onProgress, onComplete });
    callbacks.current = { onProgress, onComplete };

    useEffect(() => {
        if (!enabled) return;

        let progress = 0;
        let lastInput = 0;
        let lastFrame = performance.now();
        let armedAt = 0; // timestamp when the bottom was reached
        let wasAtBottom = false;
        let done = false;
        let touchY: number | null = null;
        let raf = 0;

        const atBottom = () => {
            const el = document.documentElement;
            return window.scrollY + window.innerHeight >= el.scrollHeight - 2;
        };

        const set = (value: number) => {
            const next = clamp01(value);
            if (next === progress) return;
            progress = next;
            callbacks.current.onProgress(progress);
        };

        const push = (delta: number) => {
            if (done) return;

            // Scrolling up: drain quickly, never fill.
            if (delta < 0) {
                set(progress + (delta / distance) * 3);
                return;
            }

            const now = performance.now();
            if (!atBottom()) return;
            if (now - armedAt < armDelayMs) return; // still inside the arm delay

            lastInput = now;
            set(progress + Math.min(delta, 120) / distance); // cap one wheel notch
            if (progress >= 1) {
                done = true;
                callbacks.current.onComplete();
            }
        };

        const onScroll = () => {
            const now = atBottom();
            if (now && !wasAtBottom) {
                // Just arrived: snap to 0 and start the arm delay.
                armedAt = performance.now();
                set(0);
            }
            if (!now) set(0);
            wasAtBottom = now;
        };

        const onWheel = (e: WheelEvent) => push(e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY);

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown") push(60);
            else if (e.key === "PageDown" || (e.key === " " && !e.shiftKey)) push(400);
            else if (e.key === "End") push(distance);
            else if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "Home") push(-400);
        };

        const onTouchStart = (e: TouchEvent) => {
            const touch = e.touches.item(0);
            touchY = touch ? touch.clientY : null;
        };
        const onTouchMove = (e: TouchEvent) => {
            const touch = e.touches.item(0);
            if (touchY === null || !touch) return;
            const y = touch.clientY;
            push(touchY - y); // finger up = scroll down = positive
            touchY = y;
        };
        const onTouchEnd = () => {
            touchY = null;
        };

        // Drain loop: if the user stopped, glide back to 0.
        const tick = (t: number) => {
            const dt = Math.min(0.05, (t - lastFrame) / 1000);
            lastFrame = t;
            if (!done && progress > 0 && t - lastInput > idleMs) {
                set(progress - drainPerSec * dt);
            }
            raf = requestAnimationFrame(tick);
        };

        wasAtBottom = atBottom();
        if (wasAtBottom) armedAt = performance.now();
        set(0);

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("wheel", onWheel, { passive: true });
        window.addEventListener("keydown", onKey);
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        window.addEventListener("touchend", onTouchEnd, { passive: true });
        raf = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", onTouchEnd);
        };
    }, [enabled, distance, idleMs, drainPerSec, armDelayMs, resetKey]);
}
