"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import CategoryCard from "@/components/CategoryCard";
import MediaCard from "@/components/MediaCard";
import { mediaItems } from "@/data/sampleData";
import type { Category } from "@/types";

interface ExploreClientProps {
  categories: Category[];
}

const categorySlugToFilter: Record<string, string> = {
  "hikes-treks": "Hikes & Treks",
  "festivals-jatras": "Festivals & Jatras",
  nature: "Nature",
  "hotels-restaurants": "Hotels & Restaurants",
  events: "Events",
  "nepal-news": "Nepal News",
};

export default function ExploreClient({ categories }: ExploreClientProps) {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat");

  const filteredMedia = useMemo(() => {
    if (!cat || !categorySlugToFilter[cat]) return mediaItems;
    return mediaItems.filter((m) => m.category === categorySlugToFilter[cat]);
  }, [cat]);

  const activeCategory = cat ? categories.find((c) => c.slug === cat) : null;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} featured />
        ))}
      </div>

      {activeCategory && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-earth-brown dark:text-earth-stone mb-2">{activeCategory.name}</h2>
          <p className="text-gray-600 dark:text-gray-400">{activeCategory.description}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMedia.map((item) => (
          <MediaCard key={item.id} item={item} size="medium" />
        ))}
      </div>

      {filteredMedia.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">No items in this category yet.</p>
      )}
    </div>
  );
}
