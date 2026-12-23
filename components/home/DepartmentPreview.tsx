
import Link from "next/link";
import { departments } from "@/data/departments";
import DepartmentCard from "@/components/departments/DepartmentCard";
import SectionHeading from "@/components/common/SectionHeading";
import { homeContent } from "@/data/content";

export default function DepartmentPreview() {
  const content = homeContent.departments;

  return (
    <section className="bg-[#FFFAEF] px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />

          <Link
            href="/departments"
            className="inline-flex w-fit items-center rounded-full border-2 border-[#14583F] px-6 py-3 font-semibold text-[#14583F] transition-colors hover:bg-[#14583F] hover:text-white"
          >
            Explore All Departments →
          </Link>

        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <DepartmentCard
              key={department.id}
              department={department}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
