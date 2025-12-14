"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Star, Users, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { allDatasets } from "@/lib/datasets";
import { CartButton } from "@/components/cart-button";
import { DatasetSortByEnum } from "@/types/dataset.type";
import { Rating } from "./rating";

interface DatasetGridProps {
  filters?: {
    categories: string[];
    difficulties: string[];
    priceRange?: number[];
  };
}

export function DatasetGrid({ filters }: DatasetGridProps) {
  const [datasets, setDatasets] = useState(allDatasets);
  const [sortBy, setSortBy] = useState(DatasetSortByEnum.MOST_POPULAR);

  useEffect(() => {
    let filtered = allDatasets;

    if (filters?.categories.length) {
      filtered = filtered.filter((d) =>
        filters.categories.includes(d.category)
      );
    }

    if (filters?.difficulties.length) {
      filtered = filtered.filter((d) =>
        filters.difficulties.includes(d.difficulty)
      );
    }

    if (filters?.priceRange) {
      const [min, max] = filters.priceRange;
      filtered = filtered.filter(
        (d) => d.priceValue >= min && d.priceValue <= max
      );
    }


    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case DatasetSortByEnum.MOST_POPULAR:
          return b.downloads - a.downloads;
        case DatasetSortByEnum.NEWEST:
          return (
            new Date(b.lastUpdated).getTime() -
            new Date(a.lastUpdated).getTime()
          );
        case DatasetSortByEnum.HIGHEST_RATED:
          return b.rating - a.rating;
        case DatasetSortByEnum.PRIVE_LOW_TO_HIGH:
          return a.priceValue - b.priceValue;
        default:
          return 0;
      }
    });

    setDatasets(sorted);
  }, [filters, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {datasets.length} datasets
        </p>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select
            className="text-sm border rounded px-2 py-1"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as DatasetSortByEnum)}
          >
            {
              Object.values(DatasetSortByEnum).map(item => (
                <option value={item}>{item}</option>
              ))
            }
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {datasets.map((dataset) => (
          <Card key={dataset.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline">{dataset.category}</Badge>
                <Badge
                  variant={
                    dataset.difficulty === "Expert"
                      ? "destructive"
                      : "secondary"
                  }
                >
                  {dataset.difficulty}
                </Badge>
              </div>
              <Link href={`/datasets/${dataset.id}}`}>
                <CardTitle className="text-xl">{dataset.title}</CardTitle>
              </Link>
              <CardDescription className="line-clamp-2">
                {dataset.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1">
                  {dataset.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 mr-1" />
                    {dataset.number_of_files} files
                  </div>
                  <div className="flex items-center">
                    <Download className="h-4 w-4 mr-1" />
                    {dataset.size}
                  </div>
                  <div className="flex items-center">
                    <Rating rating={dataset.rating} />
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {dataset.downloads}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-2xl font-bold text-primary">
                    {dataset.price}
                  </span>
                  <div className="flex gap-2">
                    <CartButton dataset={dataset} />

                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
