
import type { Store } from "@/data/stores";

type StoreCardProps = {
  store: Store;
};

export default function StoreCard({ store }: StoreCardProps) {
  return (
    <article className="rounded-2xl border border-[#E8E2D5] bg-white p-7 transition-transform duration-300 hover:-translate-y-1">

      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-[#FFF1C9] px-4 py-2 text-sm font-semibold text-[#192E25]">
          {store.isSample ? "Sample store" : "Ashritha store"}
        </span>

        <span className="text-2xl" aria-hidden="true">
          {"\u{1F3EA}"}
        </span>
      </div>

      <h3 className="text-2xl font-bold text-[#14583F]">
        {store.name}
      </h3>

      <p className="mt-3 text-sm font-medium text-[#B63824]">
        {store.area}
      </p>

      <p className="mt-4 leading-7 text-[#192E25]">
        {store.description}
      </p>

    </article>
  );
}
