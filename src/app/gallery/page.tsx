import GalleryClient from "./GalleryClient";
import { mediaItems } from "@/data/sampleData";

export const metadata = {
  title: "Gallery – POV Nepal",
  description: "Photos and videos from Nepal — hikes, treks, festivals, nature, and culture.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-earth-brown/10 dark:bg-gray-900/50 py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-earth-brown dark:text-earth-stone mb-4">Media Gallery</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Instagram-style grid of photos and videos from across Nepal. Click to view in full.
          </p>
        </div>
      </section>

      <GalleryClient items={mediaItems} />
    </div>
  );
}
