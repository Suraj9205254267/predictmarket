import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function confidenceBand(score: number): "Low" | "Medium" | "High" {
  if (score >= 75) return "High";
  if (score >= 50) return "Medium";
  return "Low";
}
