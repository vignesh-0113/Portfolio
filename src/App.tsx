import { memo, useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import Preloader from "@/components/layout/Preloader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import GradientBlobs from "@/components/effects/GradientBlobs";
import ParticlesBackground from "@/components/effects/ParticlesBackground";
import CustomCursor from "@/components/effects/CustomCursor";
import CursorGlow from "@/components/effects/CursorGlow";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

// static page body: memoized so the preloader state change never re-renders it
const Page = memo(function Page() {
  useSmoothScroll()
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
});

export default function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);
  useSmoothScroll();

  return (
    // reducedMotion="user": every Framer animation respects the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
      <GradientBlobs />
      <ParticlesBackground />
      <CursorGlow />
      <CustomCursor />
      <ScrollProgress />
      {!loading && <Page />}
    </MotionConfig>
  );
}
