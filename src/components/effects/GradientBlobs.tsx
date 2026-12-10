// Fixed liquid backdrop: the glass panels blur these moving blush and rose blobs
export default function GradientBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="blob bg-blush absolute -top-24 -left-24 h-[28rem] w-[28rem] blur-3xl" />
      <div className="blob bg-rose/25 absolute top-1/3 -right-32 h-[32rem] w-[32rem] [animation-delay:-5s] blur-3xl" />
      <div className="blob bg-blush/90 absolute -bottom-32 left-1/4 h-[26rem] w-[26rem] [animation-delay:-9s] blur-3xl" />
      <div className="blob bg-plum/10 absolute top-1/2 left-1/3 h-72 w-72 [animation-delay:-3s] blur-3xl" />
    </div>
  );
}
