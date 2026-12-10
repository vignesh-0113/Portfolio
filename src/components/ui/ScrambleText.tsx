import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const CHARS = "!<>-_\\/[]{}=+*^?#";

export default function ScrambleText({ text, className }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>(0);
  const inView = useInView(ref, { once: true });

  const run = useCallback(() => {
    window.clearInterval(timer.current);
    let frame = 0;
    timer.current = window.setInterval(() => {
      frame++;
      setOut(
        text.split("").map((c, i) => (c === " " ? " " : i < frame / 3 ? c : CHARS[Math.floor(Math.random() * CHARS.length)])).join(""),
      );
      if (frame >= text.length * 3) {
        window.clearInterval(timer.current);
        setOut(text);
      }
    }, 30);
  }, [text]);

  useEffect(() => {
    if (inView) run();
    return () => window.clearInterval(timer.current);
  }, [inView, run]);

  return <span ref={ref} className={className} onMouseEnter={run}>{out}</span>;
}
