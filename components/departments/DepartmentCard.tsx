
import type { Department } from "@/data/departments";

type DepartmentCardProps = {
  department: Department;
};

const departmentIcons: Record<string, string> = {
  "Fresh Produce": "🥬",
  "Rice and Pulses": "🌾",
  Dairy: "🥛",
  "Cooking Essentials": "🍲",
  Snacks: "🍿",
  "Home Care": "🧹",
};

export default function DepartmentCard({
  department,
}: DepartmentCardProps) {
  const icon = departmentIcons[department.name] ?? "🛒";

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E8E2D5] bg-white transition-transform duration-300 hover:-translate-y-1">
      <div
        role="img"
        aria-label={`${department.name} department image placeholder`}
        className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-[#E6F0E8] via-[#FFFAEF] to-[#F3EBDD]"
      >
        <span
          aria-hidden="true"
          className="text-7xl transition-transform duration-300 group-hover:scale-110"
        >
          {icon}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-[#14583F]">
          {department.name}
        </h3>

        <p className="mt-3 leading-7 text-[#192E25]">
          {department.description}
        </p>
      </div>
    </article>
  );
}
