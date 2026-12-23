
"use client";

import { useState } from "react";
import type { Store } from "@/data/stores";
import StoreCard from "@/components/stores/StoreCard";

type StoreSearchProps = {
  stores: Store[];
};

export default function StoreSearch({ stores }: StoreSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStores = stores.filter((store) => {
    const searchText = searchTerm.toLowerCase();

    return (
      store.name.toLowerCase().includes(searchText) ||
      store.area.toLowerCase().includes(searchText) ||
      store.description.toLowerCase().includes(searchText)
    );
  });

  return (
    <div>
      {/* Search Input */}
      <div className="mx-auto mb-10 max-w-xl">
        <label
          htmlFor="store-search"
          className="mb-3 block font-semibold text-[#192E25]"
        >
          Search stores by name or area
        </label>

        <input
          id="store-search"
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search stores..."
          className="w-full rounded-xl border border-[#D8D2C5] bg-white px-5 py-4 text-[#192E25] outline-none focus:border-[#14583F] focus:ring-2 focus:ring-[#14583F]/20"
        />
      </div>

      {/* Search Results */}
      {filteredStores.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#E6F0E8] px-6 py-12 text-center">
          <h3 className="text-xl font-bold text-[#14583F]">
            No stores found
          </h3>

          <p className="mt-3 text-[#192E25]">
            Try searching with a different store name or area.
          </p>
        </div>
      )}
    </div>
  );
}
