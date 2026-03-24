import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "rounded-lg bg-primary px-4 py-2 font-medium text-white transition hover:bg-primary/80 disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
