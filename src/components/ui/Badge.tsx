import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export default function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "bg-blush/70 text-plum border-rose/20 inline-block rounded-full border px-3 py-1 text-xs font-medium transition duration-300 hover:-translate-y-0.5 hover:bg-plum hover:text-on-plum",
        className,
      )}
      {...props}
    />
  );
}
