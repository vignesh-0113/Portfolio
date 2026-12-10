import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { profile, stats } from "@/data/profile";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";
import SplitText from "@/components/ui/SplitText";
import Typewriter from "@/components/ui/Typewriter";
import Counter from "@/components/ui/Counter";
import HeroPortrait from "@/components/effects/HeroPortrait";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-28 pb-16 lg:grid-cols-[1.2fr_1fr]"
      >
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-rose font-medium">
            Hi, I'm
          </motion.p>
          <h1 className="text-fg mt-2 text-5xl font-extrabold md:text-7xl">
            <SplitText text={profile.name} delay={0.2} />
          </h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-4 h-10 text-2xl font-semibold md:text-3xl"
          >
            <Typewriter words={profile.roles} />
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-6 max-w-xl text-lg">
            {profile.summary}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Magnetic>
              <Button href="#projects">View my work</Button>
            </Magnetic>
            <Magnetic>
              <Button href={profile.resume} download variant="outline">
                <Download size={18} /> Resume
              </Button>
            </Magnetic>
          </motion.div>
          <div className="mt-12 flex gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-fg text-3xl font-extrabold">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <HeroPortrait />
        </div>
      </motion.div>
      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="text-rose absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown />
      </motion.a>
    </section>
  );
}
