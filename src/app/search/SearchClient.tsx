"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";

interface SearchItem {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  tags: string[];
  category: string;
  itemType: "media" | "blog";
  slug?: string | null;
}

interface SearchClientProps {
  items: SearchItem[];
  tags: string[];
}

export default function SearchClient({ items, tags }: SearchClientProps) {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = (query || "").toLowerCase().trim();
    const tag = selectedTag?.toLowerCase();
    return items.filter((item) => {
      const matchQuery = !q || item.title.toLowerCase().includes(q) || (item.description && item.description.toLowerCase().includes(q)) || item.tags.some((t) => t.toLowerCase().includes(q)) || item.category.toLowerCase().includes(q);
      const matchTag = !tag || item.tags.some((t) => t.toLowerCase() === tag);
      return matchQuery && matchTag;
    });
  }, [items, query, selectedTag]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by keyword..."
            className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-earth-stone focus:ring-2 focus:ring-earth-terracotta focus:border-transparent"
            aria-label="Search"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" aria-label="Clear">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Filter by tag</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedTag === tag
                  ? "bg-earth-terracotta text-white dark:bg-earth-sky dark:text-gray-900"
                  : "bg-earth-brown/10 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-earth-brown/20 dark:hover:bg-gray-600"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
        {filtered.length} result{filtered.length !== 1 ? "s" : ""}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Link
            key={`${item.itemType}-${item.id}`}
            href={item.itemType === "blog" ? `/blog/${item.slug || item.id}` : `/gallery?id=${item.id}`}
            className="block rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all border border-earth-brown/5 dark:border-gray-700"
          >
            <div className="relative aspect-video">
              <Image src={item.imageUrl} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              <span className="absolute top-2 right-2 px-2 py-1 rounded bg-black/60 text-white text-xs font-medium">
                {item.itemType === "blog" ? "Story" : "Media"}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 dark:text-earth-stone line-clamp-2">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.category}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {item.tags.slice(0, 3).map((t) => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded bg-earth-brown/10 dark:bg-gray-700 text-earth-brown dark:text-earth-sky">{t}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">No results. Try a different keyword or tag.</p>
      )}
    </div>
  );
}
