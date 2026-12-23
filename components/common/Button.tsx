
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4";

  const variantStyles = {
    primary:
      "bg-[#14583F] text-white hover:bg-[#104832] focus-visible:outline-[#FFBF38]",
    secondary:
      "border-2 border-[#14583F] text-[#14583F] hover:bg-[#14583F] hover:text-white focus-visible:outline-[#FFBF38]",
  };

  return (
    <Link
      href={href}
      className={`${baseStyles} ${variantStyles[variant]}`}
    >
      {children}
    </Link>
  );
}
