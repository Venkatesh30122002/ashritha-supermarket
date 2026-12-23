
import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "About Us | Ashritha Supermarket",
  description:
    "Learn about Ashritha Supermarket, part of Ashritha Group, and our focus on everyday grocery essentials.",
};
export default function AboutPage() {
  return (
    <>
      {/* About Introduction */}
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            level="h1"
            eyebrow="About us"
            title="Welcome to Ashritha Supermarket"
            description="Ashritha Supermarket is part of Ashritha Group, with a focus on everyday grocery and household essentials."
            align="center"
          />
        </div>
      </section>

      {/* Brand Identity */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 font-bold uppercase tracking-widest text-[#B63824]">
              Our identity
            </p>

            <h2 className="text-3xl font-bold text-[#14583F]">
              Part of Ashritha Group
            </h2>

            <p className="mt-5 leading-8 text-[#192E25]">
              Ashritha Supermarket is a grocery retail brand
              within Ashritha Group. Our website introduces
              the brand, showcases its supermarket departments
              and shares information about its store experience.
            </p>
          </div>

          <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-[#E6F0E8] p-8">
            <div className="text-center">
              <span className="text-7xl" aria-hidden="true">
                🌿
              </span>

              <p className="mt-5 text-2xl font-bold text-[#14583F]">
                Ashritha Supermarket
              </p>

              <p className="text-sm text-[#192E25]">
                Part of Ashritha Group
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* What Visitors Can Explore */}
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Explore Ashritha"
            title="Discover what we offer"
            description="Explore the different parts of our supermarket brand through this website."
            align="center"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">

            <article className="rounded-2xl bg-white p-7">
              <h3 className="text-xl font-bold text-[#14583F]">
                Our Departments
              </h3>

              <p className="mt-4 leading-7 text-[#192E25]">
                Discover grocery and household essentials across
                six supermarket departments.
              </p>

              <Link
                href="/departments"
                className="mt-5 inline-block font-semibold text-[#14583F] underline"
              >
                Explore Departments
              </Link>
            </article>

            <article className="rounded-2xl bg-white p-7">
              <h3 className="text-xl font-bold text-[#14583F]">
                Our Experience
              </h3>

              <p className="mt-4 leading-7 text-[#192E25]">
                Learn about the supermarket atmosphere and
                everyday kitchen inspiration.
              </p>

              <Link
                href="/experience"
                className="mt-5 inline-block font-semibold text-[#14583F] underline"
              >
                Discover Experience
              </Link>
            </article>

            <article className="rounded-2xl bg-white p-7">
              <h3 className="text-xl font-bold text-[#14583F]">
                Our Stores
              </h3>

              <p className="mt-4 leading-7 text-[#192E25]">
                Explore the Ashritha Supermarket store directory.
              </p>

              <Link
                href="/stores"
                className="mt-5 inline-block font-semibold text-[#14583F] underline"
              >
                Find a Store
              </Link>
            </article>

          </div>
        </div>
      </section>
    </>
  );
}
