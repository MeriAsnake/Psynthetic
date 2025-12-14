"use client";

import { DatasetFilters } from "@/components/dataset-filters";
import { DatasetGrid } from "@/components/dataset-grid";
import { Loading } from "@/components/loading";
import { PageLayout } from "@/components/page-layout";
import { useRequireAuth } from "@/lib/useRequireAuth";
import { useState } from "react";

export default function DatasetsPage() {
  const user = useRequireAuth();
  const [filters, setFilters] = useState({
    categories: [],
    difficulties: [],
    priceRange: [0, 30],
  });

  if (!user) {
    return <Loading text="Authenticating..." />;
  }

 

  return (
    <PageLayout>
      <div className="section-padding">
        <div className="container">
          <div className="mb-8 safe-padding">
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-balance">
              Premium STEM Datasets
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed text-pretty">
              Discover our comprehensive collection of challenging datasets
              designed to push AI models to their limits.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0 safe-padding">
              <DatasetFilters onFiltersChange={setFilters} />
            </aside>
            <div className="flex-1 safe-padding">
              <DatasetGrid filters={filters} />
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
