import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const R = 84;
const C = 2 * Math.PI * R;

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setN((v) => Math.min(100, v + Math.ceil(Math.random() * 6))), 50);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (n < 100) return;
    const t = setTimeout(onDone, 450);
    return () => clearTimeout(t);
  }, [n, onDone]);

  return (
    <motion.div
      className="bg-bg fixed overflow-hidden inset-0 z-[100] flex flex-col items-center justify-center"
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <motion.div
        aria-hidden
        className="bg-blush absolute h-[30rem] w-[30rem] rounded-full blur-3xl"
        animate={{ scale: [0.85, 1.1, 0.85], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative h-44 w-44">
        <svg viewBox="0 0 176 176" className="absolute inset-0 -rotate-90">
          <defs>
            <linearGradient id="preloader-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A85D70" />
              <stop offset="100%" stopColor="#663D50" />
            </linearGradient>
          </defs>
          <circle cx="88" cy="88" r={R} fill="none" strokeWidth="3" className="stroke-[var(--line)]" />
          <circle
            cx="88" cy="88" r={R} fill="none" stroke="url(#preloader-grad)" strokeWidth="3" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - n / 100)}
          />
        </svg>
        {/* photo sharpens and gains colour as loading progresses */}
        <img
          src={`${import.meta.env.BASE_URL}profile.webp`}
          alt=""
          width={720}
          height={900}
          className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-full object-cover object-[50%_20%]"
          style={{ filter: `grayscale(${1 - n / 100}) blur(${(1 - n / 100) * 6}px)` }}
        />
      </div>
      <div className="text-fg relative mt-6 text-4xl font-extrabold tabular-nums">{n}%</div>
      <p className="text-rose relative mt-2 text-sm tracking-[0.3em] uppercase">Loading portfolio</p>
    </motion.div>
  );
}
