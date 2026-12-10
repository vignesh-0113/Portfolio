import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const chips = [
  { label: "React", pos: "-left-3 top-10 sm:-left-8", delay: 0 },
  { label: "TypeScript", pos: "-right-2 top-24 sm:-right-10", delay: 0.6 },
  { label: "Angular", pos: "-left-2 bottom-28 sm:-left-12", delay: 1.2 },
  { label: "Python", pos: "-right-2 bottom-12 sm:-right-8", delay: 1.8 },
];

export default function HeroPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 150, damping: 18 };
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), spring);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), spring);
  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), spring);
  const imgY = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), spring);

  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="relative mx-auto w-56 sm:w-72 lg:w-[22rem]"
    >
      <div className="absolute -inset-6 -z-10 rounded-full bg-blush blur-3xl" />
      <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative aspect-[4/5]">
          {/* rotating gradient border */}
          <div className="absolute inset-0 overflow-hidden rounded-[2rem] p-[3px]">
            <div className="absolute inset-0 grid place-items-center">
              <motion.div
                className="aspect-square w-[160%] shrink-0"
                style={{ background: "conic-gradient(from 0deg, #A85D70, #663D50, #E8D3D3, #F6F0ED, #A85D70)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </div>
            {/* photo, revealed with a clip-path wipe */}
            <motion.div
              className="bg-bg relative h-full w-full overflow-hidden rounded-[calc(2rem-3px)]"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ delay: 0.7, duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.img
                src={`${import.meta.env.BASE_URL}profile.webp`}
                alt="Portrait of Vignesh A"
                width={720}
                height={900}
                decoding="async"
                fetchPriority="high"
                style={{ x: imgX, y: imgY, scale: 1.12 }}
                className="h-full w-full object-cover"
              />
              {/* light sweep */}
              <motion.div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                initial={{ x: "-120%" }}
                animate={{ x: "120%" }}
                transition={{ duration: 1.6, delay: 2, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
              />
              <div className="from-bg/50 pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t to-transparent" />
            </motion.div>
          </div>

          {/* floating tech chips, lifted in 3D */}
          {chips.map((c) => (
            <div key={c.label} className={`absolute ${c.pos}`} style={{ transform: "translateZ(70px)" }}>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { delay: 1.6 + c.delay / 3 },
                  scale: { delay: 1.6 + c.delay / 3, type: "spring" },
                  y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: c.delay },
                }}
                className="glass text-plum flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold"
              >
                <span className="bg-rose h-1.5 w-1.5 rounded-full" />
                {c.label}
              </motion.div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
