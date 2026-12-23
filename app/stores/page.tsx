
import SectionHeading from "@/components/common/SectionHeading";
import StoreSearch from "@/components/stores/StoreSearch";
import { stores } from "@/data/stores";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Our Stores | Ashritha Supermarket",
  description:
    "Explore the Ashritha Supermarket store directory and discover store location information.",
};
export default function StoresPage() {
  return (
    <>
      {/* Page Introduction */}
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            level="h1"
            eyebrow="Ashritha locations"
            title="Find an Ashritha Supermarket"
            description="Explore our store directory. Verified store addresses and visiting information will be added when officially confirmed."
            align="center"
          />
        </div>
      </section>

      {/* Store Directory */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <StoreSearch stores={stores} />
        </div>
      </section>
    </>
  );
}
