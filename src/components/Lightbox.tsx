"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { MediaItem } from "@/types";

interface LightboxProps {
  item: MediaItem | null;
  onClose: () => void;
}

export default function Lightbox({ item, onClose }: LightboxProps) {
  useEffect(() => {
    if (!item) return;
    const handleEscape = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Media viewer"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>
      <div
        className="relative max-w-5xl max-h-[90vh] w-full flex flex-col md:flex-row gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex-1 min-h-[50vh] md:min-h-[70vh] rounded-xl overflow-hidden bg-gray-900">
          {item.type === "video" && item.videoUrl ? (
            <video
              src={item.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          ) : (
            <Image
              src={item.imageUrl}
              alt={item.title}
              fill
              className="object-contain"
              sizes="90vw"
            />
          )}
        </div>
        <div className="bg-gray-800/90 rounded-xl p-4 md:w-80 text-white">
          <h3 className="font-bold text-lg mb-2">{item.title}</h3>
          <p className="text-sm text-gray-300 mb-2">{item.description}</p>
          <p className="text-sm text-earth-sky">{item.location}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {item.tags.map((tag) => (
              <span key={tag} className="px-2 py-1 rounded bg-white/10 text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
