import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [fine] = useState(() => window.matchMedia("(pointer: fine)").matches);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 220, damping: 22 });
  const ry = useSpring(y, { stiffness: 220, damping: 22 });

  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: MouseEvent) =>
      setHover(!!(e.target as HTMLElement).closest("a, button, [data-cursor]"));
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [fine, x, y]);

  if (!fine) return null;
  return (
    <>
      <motion.div style={{ x, y }} className="pointer-events-none fixed top-0 left-0 z-[200] -mt-1 -ml-1 h-2 w-2 rounded-full bg-plum" />
      <motion.div
        style={{ x: rx, y: ry }}
        animate={{ scale: hover ? 1.8 : 1, opacity: hover ? 0.7 : 1, backgroundColor: hover ? "rgba(168,93,112,0.12)" : "rgba(168,93,112,0)" }}
        className="pointer-events-none fixed top-0 left-0 z-[199] -mt-[18px] -ml-[18px] h-9 w-9 rounded-full border border-rose/60"
      />
    </>
  );
}
