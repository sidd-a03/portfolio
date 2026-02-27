import { CARD_COLORS } from "@/constants";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const bgColor = () => {
  const randomIndex = Math.floor(Math.random() * CARD_COLORS.length);
  return CARD_COLORS[randomIndex];
}