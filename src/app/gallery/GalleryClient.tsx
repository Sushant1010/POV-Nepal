"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Play, MapPin } from "lucide-react";
import Lightbox from "@/components/Lightbox";
import type { MediaItem } from "@/types";

interface GalleryClientProps {
  items: MediaItem[];
}

export default function GalleryClient({ items }: GalleryClientProps) {
  const [selected, setSelected] = useState<MediaItem | null>(null);

  const open = useCallback((item: MediaItem) => setSelected(item), []);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="container mx-auto px-4 py-12">
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => open(item)}
              className="break-inside-avoid mb-4 block w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow focus:outline-none focus:ring-2 focus:ring-earth-terracotta focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            >
              <div className="relative aspect-square overflow-hidden group">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                      <Play className="w-6 h-6 text-earth-terracotta ml-1" fill="currentColor" />
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                  <p className="text-white font-medium text-sm line-clamp-2">{item.title}</p>
                  <div className="flex items-center gap-1 text-white/90 text-xs mt-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox item={selected} onClose={close} />
    </>
  );
}
