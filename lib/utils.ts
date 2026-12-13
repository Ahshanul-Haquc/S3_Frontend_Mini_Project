import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// shadcn/ui helper: joins class names and resolves Tailwind conflicts (e.g. p-2 vs p-4)
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
