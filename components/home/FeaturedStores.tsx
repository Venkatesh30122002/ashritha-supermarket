
import Link from "next/link";
import { stores } from "@/data/stores";
import StoreCard from "@/components/stores/StoreCard";
import SectionHeading from "@/components/common/SectionHeading";
import { homeContent } from "@/data/content";

export default function FeaturedStores() {
  const content = homeContent.stores;

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />

          <Link
            href="/stores"
            className="inline-flex w-fit items-center rounded-full bg-[#14583F] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#104832]"
          >
            View All Stores →
          </Link>

        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
