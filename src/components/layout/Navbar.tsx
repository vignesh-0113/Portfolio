import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const links = ["about", "skills", "experience", "projects", "education", "contact"];
const sectionIds = ["top", ...links];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [inside, setInside] = useState(false);
  const [hidden, setHidden] = useState(false);

  // ---- spotlight: follows the cursor across the header ----
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(-500);
  const y = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(168,93,112,0.16), transparent 70%)`;
  const edge = useMotionTemplate`radial-gradient(220px circle at ${x}px 0px, rgba(168,93,112,0.9), transparent 70%)`;

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  // ---- hide on scroll down, show on scroll up ----
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 150);
  });

  return (
    <motion.header
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setInside(true)}
      onMouseLeave={() => setInside(false)}
      initial={{ y: "-150%" }}
      animate={{ y: hidden && !open ? "-150%" : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="glass fixed inset-x-0 top-3 z-50 mx-auto w-[min(94%,66rem)] overflow-hidden rounded-[2rem]"
    >
      {/* spotlight glow behind the content */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: glow }}
        animate={{ opacity: inside ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      {/* glowing bottom edge that tracks the cursor */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{ background: edge }}
        animate={{ opacity: inside ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5">
        <a href="#top" className="text-fg flex items-center gap-2 font-extrabold">
          <img
            src={`${import.meta.env.BASE_URL}profile.webp`}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover object-[50%_20%] ring-2 ring-rose ring-offset-2 ring-offset-bg"
          />
          VA<span className="bg-rose pulse ml-0.5 inline-block h-1.5 w-1.5 rounded-full" />
        </a>

        <ul className="hidden items-center gap-1 text-sm md:flex" onMouseLeave={() => setHovered(null)}>
          {links.map((l) => (
            <li key={l} onMouseEnter={() => setHovered(l)}>
              <a
                href={`#${l}`}
                className={cn(
                  "relative block rounded-full px-3 py-1.5 capitalize transition-colors",
                  active === l ? "text-fg font-semibold" : "hover:text-fg",
                )}
              >
                {/* hover pill glides between links */}
                {hovered === l && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-blush/80"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{l}</span>
                {/* active-section dot glides too */}
                {active === l && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-rose"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button onClick={toggle} aria-label="Toggle theme" className="text-fg grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-blush/80">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? "sun" : "moon"}
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="text-fg md:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-line bg-bg relative flex flex-col gap-4 overflow-hidden border-t px-6 md:hidden"
          >
            {links.map((l, i) => (
              <motion.li key={l} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }} className={i === 0 ? "pt-4" : i === links.length - 1 ? "pb-4" : ""}>
                <a href={`#${l}`} onClick={() => setOpen(false)} className="hover:text-plum capitalize transition-colors">
                  {l}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
