export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee flex w-max">
        {row.map((t, i) => (
          <span key={i} className="glass text-plum mr-4 rounded-full px-5 py-2 text-sm whitespace-nowrap">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
