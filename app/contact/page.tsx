
import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Us | Ashritha Supermarket",
  description:
    "Find information about Ashritha Supermarket stores, departments, and customer assistance.",
};
const assistanceTopics = [
  {
    title: "Store locations",
    description:
      "Find information about Ashritha Supermarket locations through our store directory.",
  },
  {
    title: "Department information",
    description:
      "Explore the grocery and household departments available on our website.",
  },
  {
    title: "Customer assistance",
    description:
      "For store-specific assistance, use officially verified contact details when they become available.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Contact Introduction */}
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            level="h1"
            eyebrow="We're here to help"
            title="How can we assist you?"
            description="Find useful information about Ashritha Supermarket, our departments and store locations."
            align="center"
          />
        </div>
      </section>

      {/* Assistance Topics */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-7 md:grid-cols-3">
            {assistanceTopics.map((topic) => (
              <article
                key={topic.title}
                className="rounded-2xl border border-[#E8E2D5] bg-[#FFFAEF] p-7"
              >
                <h2 className="text-xl font-bold text-[#14583F]">
                  {topic.title}
                </h2>

                <p className="mt-4 leading-7 text-[#192E25]">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Store Directory CTA */}
      <section className="bg-[#E6F0E8] px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">

          <h2 className="text-3xl font-bold text-[#14583F]">
            Looking for a nearby store?
          </h2>

          <p className="mt-5 leading-7 text-[#192E25]">
            Visit our store directory to explore the available
            Ashritha Supermarket location information.
          </p>

          <Link
            href="/stores"
            className="mt-7 inline-flex rounded-full bg-[#14583F] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#104832]"
          >
            Explore Stores
          </Link>

        </div>
      </section>
    </>
  );
}
