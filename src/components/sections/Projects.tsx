import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import Badge from "@/components/ui/Badge";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-18">
      <SectionTitle kicker="Projects" title="Selected work" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} className="h-full">
            <TiltCard className="hover:border-rose/40">
              <span className="text-5xl font-extrabold text-rose/25">0{i + 1}</span>
              {p.image && <img src={p.image} alt={p.title} className="my-4 rounded-lg" loading="lazy" />}
              <h3 className="text-fg text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 font-medium">{p.description}</p>
              <p className="mt-3 text-sm leading-relaxed">{p.overview}</p>
              <ul className="mt-4 marker:text-rose list-disc space-y-1 pl-5 text-sm">
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => <Badge key={t}>{t}</Badge>)}
              </div>
              {(p.liveUrl || p.githubUrl) && (
                <div className="relative z-10 mt-4 flex gap-4">
                  {p.liveUrl && <a href={p.liveUrl} aria-label="Live demo" className="hover:text-plum transition-transform hover:-translate-y-0.5"><ExternalLink size={18} /></a>}
                  {p.githubUrl && <a href={p.githubUrl} aria-label="Source code" className="hover:text-plum transition-transform hover:-translate-y-0.5"><Github size={18} /></a>}
                </div>
              )}
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
