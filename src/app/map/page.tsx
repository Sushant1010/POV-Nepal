import MapClient from "./MapClient";
import { mapPlaces } from "@/data/sampleData";

export const metadata = {
  title: "Map Explore – POV Nepal",
  description: "Interactive map of Nepal — discover hikes, events, restaurants, and places.",
};

export default function MapPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <section className="bg-earth-brown/10 dark:bg-gray-900/50 py-8 md:py-12 shrink-0">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-earth-brown dark:text-earth-stone mb-4">Map Explore</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Click on the map or the list to explore hikes, events, restaurants, and places across Nepal.
          </p>
        </div>
      </section>

      <div className="flex-1 min-h-[500px]">
        <MapClient places={mapPlaces} />
      </div>
    </div>
  );
}
