import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props { text: string; className?: string; delay?: number; by?: "char" | "word" }

export default function SplitText({ text, className, delay = 0, by = "char" }: Props) {
  const parts = by === "word" ? text.split(" ") : Array.from(text);
  return (
    <motion.span
      className={cn("inline-block", className)}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: by === "word" ? 0.08 : 0.03, delayChildren: delay } } }}
    >
      {parts.map((p, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotate: 6 },
              show: { y: 0, rotate: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {p === " " ? "\u00A0" : p}
            {by === "word" && i < parts.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
