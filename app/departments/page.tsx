
import DepartmentCard from "@/components/departments/DepartmentCard";
import SectionHeading from "@/components/common/SectionHeading";
import { departments } from "@/data/departments";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Departments | Ashritha Supermarket",
  description:
    "Explore fresh produce, rice and pulses, dairy, cooking essentials, snacks, and home care at Ashritha Supermarket.",
};
export default function DepartmentsPage() {
  return (
    <>
      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            level="h1"
            eyebrow="Explore Ashritha"
            title="Our Supermarket Departments"
            description="Discover everyday grocery and household essentials across our six supermarket departments."
            align="center"
          />
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((department) => (
              <DepartmentCard
                key={department.id}
                department={department}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
