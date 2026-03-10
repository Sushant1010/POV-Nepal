"use client";

import Link from "next/link";
import Image from "next/image";
import { Play, MapPin, Heart } from "lucide-react";
import type { MediaItem } from "@/types";

interface MediaCardProps {
  item: MediaItem;
  size?: "small" | "medium" | "large";
  showMeta?: boolean;
}

export default function MediaCard({ item, size = "medium", showMeta = true }: MediaCardProps) {
  const sizeClasses = {
    small: "aspect-square",
    medium: "aspect-[4/3]",
    large: "aspect-video",
  };

  return (
    <Link
      href={`/gallery?id=${item.id}`}
      className="group block rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-earth-terracotta focus:ring-offset-2 dark:focus:ring-offset-gray-900"
    >
      <div className={`relative ${sizeClasses[size]} overflow-hidden`}>
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {item.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <span className="w-14 h-14 rounded-full bg-white/90 dark:bg-gray-900/90 flex items-center justify-center shadow-lg">
              <Play className="w-7 h-7 text-earth-terracotta ml-1" fill="currentColor" />
            </span>
          </div>
        )}
        {showMeta && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <p className="text-white font-medium line-clamp-2">{item.title}</p>
            <div className="flex items-center gap-2 mt-1 text-white/90 text-sm">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{item.location}</span>
            </div>
            {item.likes != null && (
              <div className="flex items-center gap-1 mt-1 text-white/80 text-sm">
                <Heart className="w-4 h-4" />
                <span>{item.likes.toLocaleString()}</span>
              </div>
            )}
          </div>
        )}
      </div>
      {showMeta && (
        <div className="p-3 bg-white dark:bg-gray-800/80">
          <p className="font-medium text-gray-900 dark:text-earth-stone line-clamp-1">{item.title}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{item.location}</p>
        </div>
      )}
    </Link>
  );
}
