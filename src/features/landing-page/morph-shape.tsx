import { useEffect, useRef } from "react";
import { gsap } from "#/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const N = 72;
const R = 40;

function poly(v: number[][]) {
    const edges = v.map((p, i) => [p, v[(i + 1) % v.length]]);
    return Array.from({ length: N }, (_, k) => {
        const t = (k / N) * edges.length;
        const [a, b] = edges[Math.floor(t)];
        const f = t - Math.floor(t);
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    });
}
const circle = Array.from({ length: N }, (_, k) => {
    const a = (k / N) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(a) * R, Math.sin(a) * R];
});
const tri = poly([
    [0, -R],
    [R * 0.9, R * 0.7],
    [-R * 0.9, R * 0.7],
]);
const sq = poly([
    [-R * 0.8, -R * 0.8],
    [R * 0.8, -R * 0.8],
    [R * 0.8, R * 0.8],
    [-R * 0.8, R * 0.8],
]);
const SHAPES = [tri, sq, circle, tri];
const toPts = (p: number[][]) => p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

export default function MorphShape() {
    const refs = useRef<SVGPolygonElement[]>([]);
    const svg = useRef<SVGSVGElement>(null);
    const wrap = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const s = { t: 0 };
        const draw = () => {
            const i = Math.min(Math.floor(s.t), SHAPES.length - 2);
            const f = gsap.parseEase("power2.inOut")(s.t - i);
            const pts = SHAPES[i].map((p, k) => [p[0] + (SHAPES[i + 1][k][0] - p[0]) * f, p[1] + (SHAPES[i + 1][k][1] - p[1]) * f]);
            refs.current.forEach((el) => el.setAttribute("points", toPts(pts)));
        };
        draw();
        const tween = gsap.to(s, {
            t: SHAPES.length - 1,
            ease: "none",
            onUpdate: draw,
            scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1 },
        });
        const spin = gsap.to(svg.current, {
            rotation: 180,
            ease: "none",
            scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1.5 },
        });

        // scroll velocity -> the shape swells, then springs back
        const kick = ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
                const k = Math.min(Math.abs(self.getVelocity()) / 5000, 0.35);
                if (k < 0.02) return;
                gsap.fromTo(svg.current, { scale: 1 + k }, { scale: 1, duration: 1.2, ease: "elastic.out(1,.5)", overwrite: "auto" });
            },
        });

        // cursor parallax
        const xTo = gsap.quickTo(wrap.current, "x", { duration: 1.2, ease: "power3" });
        const yTo = gsap.quickTo(wrap.current, "y", { duration: 1.2, ease: "power3" });
        const move = (e: PointerEvent) => {
            xTo((e.clientX / window.innerWidth - 0.5) * 50);
            yTo((e.clientY / window.innerHeight - 0.5) * 50);
        };
        window.addEventListener("pointermove", move);

        return () => {
            window.removeEventListener("pointermove", move);
            kick.kill();
            tween.scrollTrigger?.kill();
            tween.kill();
            spin.scrollTrigger?.kill();
            spin.kill();
        };
    }, []);

    return (
        <div ref={wrap} aria-hidden className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center">
            <svg ref={svg} viewBox="-50 -50 100 100" className="w-[min(90vh,90vw)] h-[min(90vh,90vw)] text-gold/50 overflow-visible">
                {[1, 0.66, 0.33].map((sc, i) => (
                    <polygon
                        key={i}
                        ref={(el) => {
                            if (el) refs.current[i] = el;
                        }}
                        transform={`scale(${sc})`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={0.12 / sc}
                        vectorEffect="non-scaling-stroke"
                        style={{ opacity: 1 - i * 0.25 }}
                    />
                ))}
            </svg>
        </div>
    );
}
