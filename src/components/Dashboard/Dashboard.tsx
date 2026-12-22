import { useState } from "react";
import Filters from "./Filters";
import type { BookFilters } from "./Filters";
import Recommended from "./Recommended";

export default function Dashboard() {
  const [filters, setFilters] = useState<BookFilters>({
    title: "",
    author: "",
  });

  return (
    <div className="flex flex-col gap-10 tablet:gap-15 desktop:flex-row">
      <Filters onApply={setFilters} />
      {/* A new key starts the list again from page 1. */}
      <Recommended
        key={`${filters.title}|${filters.author}`}
        filters={filters}
      />
    </div>
  );
}
