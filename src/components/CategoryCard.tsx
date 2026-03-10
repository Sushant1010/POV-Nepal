import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
  featured?: boolean;
}

export default function CategoryCard({ category, featured }: CategoryCardProps) {
  return (
    <Link
      href={`/explore?cat=${category.slug}`}
      className="group block rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-earth-terracotta focus:ring-offset-2 dark:focus:ring-offset-gray-900"
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[3/2]" : "aspect-[4/3]"}`}>
        <Image
          src={category.imageUrl}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
          <h3 className="text-white font-bold text-lg md:text-xl mb-1">{category.name}</h3>
          <p className="text-white/90 text-sm line-clamp-2 mb-2">{category.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-white/80 text-sm">{category.count} items</span>
            <span className="inline-flex items-center gap-1 text-earth-sky font-medium text-sm group-hover:gap-2 transition-all">
              Explore <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
