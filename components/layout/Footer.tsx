
import Link from "next/link";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Departments", href: "/departments" },
  { label: "Experience", href: "/experience" },
  { label: "Stores", href: "/stores" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-[#14583F] px-6 py-14 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold">
              Ashritha
              <span className="block text-sm font-medium tracking-widest">
                SUPERMARKET
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
              Fresh everyday essentials, close to home.
              Part of Ashritha Group.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-5 text-lg font-bold">
              Explore
            </h2>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-[#FFBF38]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store information */}
          <div>
            <h2 className="mb-5 text-lg font-bold">
              Visit Our Stores
            </h2>

            <p className="text-sm leading-7 text-white/80">
              Explore our store directory to discover
              Ashritha Supermarket locations.
            </p>

            <Link
              href="/stores"
              className="mt-5 inline-block rounded-full bg-[#FFBF38] px-5 py-3 font-semibold text-[#192E25] hover:bg-white"
            >
              Find a Store
            </Link>
          </div>

        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-center text-sm text-white/70">
  © 2026 Ashritha Supermarket.
  Part of Ashritha Group.
</div>

      </div>
    </footer>
  );
}
