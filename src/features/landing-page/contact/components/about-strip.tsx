import { TIMELINE } from "../../constants/timeline";

const work = TIMELINE.work[0];
const edu = TIMELINE.education[0];

export default function AboutStrip() {
    const items = [
        { heading: "Experience", name: work.company, role: work.roles[0].title, period: work.roles[0].period },
        { heading: "Education", name: edu.school, role: edu.degree, period: edu.period },
    ];
    return (
        <div className="c-fade relative grid grid-cols-1 sm:grid-cols-2 gap-x-[var(--gap)] gap-y-5 px-[var(--m)] mt-12 text-sm">
            {items.map((it) => (
                <div key={it.name} className="border-t border-current/25 pt-3">
                    <p className="opacity-60 mb-1">{it.heading}</p>
                    <p className="font-semibold">{it.name}</p>
                    <p className="opacity-80">
                        {it.role}, {it.period}
                    </p>
                </div>
            ))}
        </div>
    );
}
