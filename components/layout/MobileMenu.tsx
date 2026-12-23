
"use client";

import { useState } from "react";
import Link from "next/link";
import { navigationLinks } from "@/data/navigation";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-[#14583F] text-2xl font-bold text-[#14583F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14583F]"
      >
        {isOpen ? "X" : "☰"}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute right-0 top-16 z-50 w-72 rounded-2xl border border-[#E8E2D5] bg-white p-5 shadow-lg"
        >
          <ul className="space-y-2">
            {navigationLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-4 py-3 font-semibold text-[#192E25] hover:bg-[#E6F0E8] hover:text-[#14583F] focus-visible:outline-2 focus-visible:outline-[#14583F]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/stores"
            onClick={() => setIsOpen(false)}
            className="mt-4 block rounded-full bg-[#14583F] px-5 py-3 text-center font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14583F]"
          >
            Find a Store
          </Link>
        </nav>
      )}
    </div>
  );
}
