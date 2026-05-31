import { cva } from "class-variance-authority";

export const goldButtonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-[0_0_20px_-6px_rgba(250,204,21,0.4)]",
        outline:
          "border border-amber-500/30 bg-transparent text-amber-400 hover:bg-amber-500/10",
        destructive: "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30",
      },
      size: {
        default: "h-9 px-4 text-sm",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  }
);
