import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, Gauge, MapPin, Radio } from "lucide-react";
import { profile } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";

const highlights = [
  { icon: Code2, title: "Reusable architecture", text: "Modular component systems that keep large apps consistent." },
  { icon: Radio, title: "Real-time data", text: "WebSockets, SSE and REST powering live operator dashboards." },
  { icon: Gauge, title: "Performance", text: "Optimized rendering and state for data-heavy screens." },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-18">
      <SectionTitle kicker="About" title="Building fast UIs for real-world machines" />
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_340px]">
        <div>
          <Reveal>
            <div className="space-y-4 text-lg leading-relaxed">
              {profile.about.map((t) => <p key={t}>{t}</p>)}
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <Card className="h-full">
                  <Icon className="mb-3 box-content rounded-xl bg-gradient-to-br from-rose to-plum p-2 text-on-plum transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                  <h3 className="text-fg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm">{text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        <motion.div
          ref={ref}
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="border-line relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-3xl border"
        >
          <motion.img
            src={`${import.meta.env.BASE_URL}profile.webp`}
            alt="Vignesh A"
            width={720}
            height={900}
            loading="lazy"
            decoding="async"
            style={{ y, scale: 1.25 }}
            className="h-full w-full object-cover object-[50%_18%]"
          />
          <div className="from-bg/70 absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t to-transparent" />
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="glass text-fg absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
          >
            <MapPin size={14} className="text-fg" /> Bangalore, India
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
