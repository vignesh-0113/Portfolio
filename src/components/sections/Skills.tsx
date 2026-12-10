import { skills, skillNotes } from "@/data/skills";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import Badge from "@/components/ui/Badge";
import Marquee from "@/components/ui/Marquee";

export default function Skills() {
  const all = Object.values(skills).flat();
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-18">
      <SectionTitle kicker="Skills" title="Tools I work with" />
      <Marquee items={all} />
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {Object.entries(skills).map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.08}>
            <TiltCard>
              <h3 className="text-fg mb-2 font-semibold">{group}</h3>
              <p className="mb-4 text-sm leading-relaxed">{skillNotes[group]}</p>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
