
import Hero from "@/components/home/Hero";
import DepartmentPreview from "@/components/home/DepartmentPreview";
import FeaturedStores from "@/components/home/FeaturedStores";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Ashritha Supermarket | Fresh Everyday Essentials",
  description:
    "Discover Ashritha Supermarket, part of Ashritha Group. Explore grocery departments, everyday essentials, and neighbourhood stores.",
};
export default function HomePage() {
  return (
    <>
      <Hero />
      <DepartmentPreview />
      <FeaturedStores />
    </>
  );
}
