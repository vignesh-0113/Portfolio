import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "solid" | "outline";
}

export default function Button({ variant = "solid", className, ...props }: Props) {
  return (
    <a
      className={cn(
        "shine inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        variant === "solid"
          ? "bg-plum text-on-plum shadow-[0_10px_30px_-10px_rgba(102,61,80,0.7)] hover:bg-rose hover:shadow-[0_16px_36px_-10px_rgba(168,93,112,0.75)]"
          : "glass text-plum hover:border-rose/40 hover:bg-blush/60",
        className,
      )}
      {...props}
    />
  );
}
