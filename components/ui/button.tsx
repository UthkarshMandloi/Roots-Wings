import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const styles = {
  primary:
    "bg-[var(--ember)] text-white shadow-[0_18px_46px_rgba(255,107,44,0.28)] hover:bg-[#ff7d45]",
  secondary:
    "border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.11]",
  ghost: "text-white/75 hover:bg-white/[0.08] hover:text-white"
};

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({ children, variant = "primary", className = "", href, ...props }: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
