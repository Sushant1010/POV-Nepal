import { Suspense } from "react";
import ExploreClient from "./ExploreClient";
import { categories } from "@/data/sampleData";

export const metadata = {
  title: "Explore – POV Nepal",
  description: "Browse hikes, treks, festivals, nature, hotels, restaurants, events, and news from Nepal.",
};

export default function ExplorePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-earth-brown/10 dark:bg-gray-900/50 py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-earth-brown dark:text-earth-stone mb-4">Explore Nepal</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover hikes, festivals, nature, food, and more — all from a first-person point of view.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="container mx-auto px-4 py-12">Loading...</div>}>
        <ExploreClient categories={categories} />
      </Suspense>
    </div>
  );
}
