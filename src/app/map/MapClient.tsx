"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Mountain, Utensils, Calendar, Landmark } from "lucide-react";
import type { Place } from "@/types";

interface MapClientProps {
  places: Place[];
}

const typeIcons: Record<Place["type"], React.ComponentType<{ className?: string }>> = {
  hike: Mountain,
  event: Calendar,
  restaurant: Utensils,
  place: Landmark,
};

export default function MapClient({ places }: MapClientProps) {
  const [selected, setSelected] = useState<Place | null>(null);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-800 aspect-video min-h-[300px] flex items-center justify-center">
          <div className="text-center p-8">
            <MapPin className="w-16 h-16 mx-auto text-earth-terracotta dark:text-earth-sky mb-4" />
            <p className="text-gray-600 dark:text-gray-400 mb-2">Interactive map placeholder</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Integrate with Mapbox, Leaflet, or Google Maps to show pins for each location. Coordinates are in the data.
            </p>
            <div className="mt-4 text-xs text-gray-400 space-y-1">
              {places.slice(0, 3).map((p) => (
                <div key={p.id}>{p.name}: {p.lat}, {p.lng}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-earth-brown dark:text-earth-stone mb-4">Locations</h2>
          {places.map((place) => {
            const Icon = typeIcons[place.type];
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => setSelected(place)}
                className={`w-full text-left rounded-xl overflow-hidden border-2 transition-all ${
                  selected?.id === place.id
                    ? "border-earth-terracotta dark:border-earth-sky shadow-lg"
                    : "border-transparent hover:border-earth-brown/30 dark:hover:border-gray-600"
                }`}
              >
                <div className="flex gap-4 p-4 bg-white dark:bg-gray-800">
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                    <Image src={place.imageUrl} alt={place.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-earth-terracotta dark:text-earth-sky">
                      {Icon && <Icon className="w-4 h-4 shrink-0" />}
                      <span className="text-xs font-medium uppercase">{place.type}</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-earth-stone truncate">{place.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{place.location}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div className="mt-8 p-6 rounded-2xl bg-earth-cream dark:bg-gray-800 border border-earth-brown/10 dark:border-gray-700">
          <h3 className="text-xl font-bold text-earth-brown dark:text-earth-stone mb-2">{selected.name}</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-2">{selected.description}</p>
          <p className="text-sm text-gray-500">Location: {selected.location} • Coordinates: {selected.lat}, {selected.lng}</p>
        </div>
      )}
    </div>
  );
}
