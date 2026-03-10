import SearchClient from "./SearchClient";
import { mediaItems, blogPosts, allTags } from "@/data/sampleData";

export const metadata = {
  title: "Search – POV Nepal",
  description: "Search photos, videos, and stories from Nepal.",
};

export default function SearchPage() {
  const allItems = [
    ...mediaItems.map((m) => ({ ...m, itemType: "media" as const, slug: null as string | null })),
    ...blogPosts.map((b) => ({ id: b.id, title: b.title, description: b.excerpt, imageUrl: b.coverImage, tags: b.tags, category: b.category, itemType: "blog" as const, slug: b.slug })),
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-earth-brown/10 dark:bg-gray-900/50 py-8 md:py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-earth-brown dark:text-earth-stone mb-2">Search</h1>
          <p className="text-gray-600 dark:text-gray-400">Find photos, videos, and stories by keyword or tag.</p>
        </div>
      </section>

      <SearchClient items={allItems} tags={allTags} />
    </div>
  );
}
