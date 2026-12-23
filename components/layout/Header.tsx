
import Link from "next/link";
import { navigationLinks } from "@/data/navigation";
import MobileMenu from "@/components/layout/MobileMenu";

export default function Header() {
  return (
    <header className="relative z-40 w-full border-b border-[#E8E2D5] bg-[#FFFAEF]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-6">

        {/* Brand */}
        <Link
          href="/"
          className="text-2xl font-bold text-[#14583F]"
        >
          Ashritha
          <span className="block text-sm font-medium text-[#192E25]">
            SUPERMARKET
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-[#192E25] transition-colors hover:text-[#14583F]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Store Button */}
        <Link
          href="/stores"
          className="hidden rounded-full bg-[#14583F] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#104832] lg:inline-flex"
        >
          Find a Store
        </Link>

        {/* Mobile Menu */}
        <MobileMenu />

      </div>
    </header>
  );
}
