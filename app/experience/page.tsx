
import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shopping Experience | Ashritha Supermarket",
  description:
    "Discover the Ashritha Supermarket experience, everyday grocery inspiration, and welcoming neighbourhood stores.",
};
const kitchenIdeas = [
  {
    name: "Tomato Pappu",
    description:
      "A comforting home-style dish made with tomatoes and lentils.",
  },
  {
    name: "Lemon Rice",
    description:
      "A simple rice preparation with a refreshing lemon flavour.",
  },
  {
    name: "Vegetable Upma",
    description:
      "A wholesome breakfast idea with semolina and vegetables.",
  },
];

export default function ExperiencePage() {
  return (
    <>
      {/* Introduction */}
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            level="h1"
            eyebrow="The Ashritha experience"
            title="More than everyday essentials"
            description="Discover a welcoming supermarket experience designed around everyday grocery and household needs."
            align="center"
          />
        </div>
      </section>

      {/* Customer Experience */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 font-bold uppercase tracking-widest text-[#B63824]">
              Our approach
            </p>

            <h2 className="text-3xl font-bold text-[#14583F]">
              A welcoming place for everyday shopping
            </h2>

            <p className="mt-5 leading-8 text-[#192E25]">
              Ashritha Supermarket brings together different grocery
              and household departments in one convenient place.
              We aim to create a comfortable and organised store
              experience for neighbourhood customers.
            </p>

            <Link
              href="/stores"
              className="mt-7 inline-flex rounded-full bg-[#14583F] px-6 py-3 font-semibold text-white hover:bg-[#104832]"
            >
              Explore Our Stores
            </Link>
          </div>

          <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-[#E6F0E8] p-8">
            <span className="text-8xl" aria-hidden="true">🛒</span>
          </div>
        </div>
      </section>

      {/* Kitchen Inspiration */}
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Everyday kitchen inspiration"
            title="Ideas for your everyday meals"
            description="Explore familiar home-cooking ideas inspired by everyday kitchen ingredients."
            align="center"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {kitchenIdeas.map((idea) => (
              <article
                key={idea.name}
                className="rounded-2xl border border-[#E8E2D5] bg-white p-7"
              >
                <h3 className="text-xl font-bold text-[#14583F]">
                  {idea.name}
                </h3>

                <p className="mt-4 leading-7 text-[#192E25]">
                  {idea.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
