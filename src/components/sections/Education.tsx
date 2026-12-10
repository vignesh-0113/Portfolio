import { GraduationCap, Users } from "lucide-react";
import { education } from "@/data/education";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-18">
      <SectionTitle kicker="Education" title="Background & activities" />
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <Card className="h-full">
            <GraduationCap className="mb-3 box-content rounded-xl bg-gradient-to-br from-rose to-plum p-2 text-on-plum transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
            <h3 className="text-fg font-semibold">{education.degree}</h3>
            <p className="mt-1">{education.school}</p>
            <p className="text-rose text-sm font-medium">{education.period}</p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full">
            <Users className="mb-3 box-content rounded-xl bg-gradient-to-br from-rose to-plum p-2 text-on-plum transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
            <h3 className="text-fg font-semibold">{education.activity.role}</h3>
            <p className="mt-1">{education.activity.org}</p>
            <p className="text-rose text-sm font-medium">{education.activity.year}</p>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
