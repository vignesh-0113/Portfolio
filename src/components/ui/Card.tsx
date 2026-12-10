import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export default function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass group rounded-2xl p-6 transition duration-500 hover:-translate-y-1 hover:border-rose/30 hover:shadow-[0_20px_50px_-20px_rgba(102,61,80,0.35)]",
        className,
      )}
      {...props}
    />
  );
}
