import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";
import SplitText from "./SplitText";

export default function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="bg-blush text-plum inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-[0.25em] uppercase">
        <span className="bg-rose pulse h-1.5 w-1.5 rounded-full" />
        <ScrambleText text={kicker} />
      </p>
      <h2 className="text-fg mt-3 text-3xl font-extrabold md:text-5xl">
        <SplitText text={title} by="word" />
      </h2>
    </Reveal>
  );
}
