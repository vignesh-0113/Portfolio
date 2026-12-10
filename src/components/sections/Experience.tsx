
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/data/experience";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-18">
      <SectionTitle kicker="Experience" title="Where I've worked" />

      <div ref={ref} className="relative space-y-10 pl-8">
        {/* Timeline background */}
        <div className="bg-line absolute top-0 left-0 h-full w-px" />

        {/* Animated timeline */}
        <motion.div
          style={{ scaleY }}
          className="absolute top-0 left-0 h-full w-[3px] origin-top bg-gradient-to-b from-rose to-plum"
        />

        {experience.map((e, i) => (
          <Reveal key={e.role} delay={i * 0.1}>
            {/* Timeline dot */}
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="absolute -left-[5px] mt-2 h-[11px] w-[11px] rounded-full bg-rose ring-4 ring-bg shadow-[0_0_14px_rgba(168,93,112,0.7)]"
            />

            <Card>
              {/* Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                {/* Role and company */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-fg text-xl font-semibold">
                    {e.role}
                  </h3>

                  <p className="mt-1 text-sm">
                    {e.company} · {e.location}
                  </p>
                </div>

                {/* Period */}
                <span className="bg-plum text-on-plum inline-flex w-fit shrink-0 self-start whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold">
                  {e.period}
                </span>
              </div>

              <p className="mt-4 leading-relaxed">{e.summary}</p>

              {/* Responsibilities */}
              <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-rose">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
