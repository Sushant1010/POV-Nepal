import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Instagram, Play } from "lucide-react";
import MediaCard from "@/components/MediaCard";
import CategoryCard from "@/components/CategoryCard";
import { mediaItems, categories } from "@/data/sampleData";

export default function HomePage() {
  const featuredMedia = mediaItems.slice(0, 6);
  const featuredCategories = categories.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1920"
            alt="Mountains of Nepal"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <p className="text-earth-sky font-medium tracking-widest uppercase text-sm mb-2">Point of View</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold max-w-4xl mx-auto leading-tight mb-4">
            POV Nepal – Experience Nepal from a New Perspective
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Hikes, treks, festivals, culture, food, and hidden places — captured from a first-person point of view to inspire your next adventure.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-earth-terracotta text-white font-semibold hover:bg-earth-brown-dark transition-colors shadow-lg"
            >
              Explore Nepal <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 backdrop-blur text-white font-semibold hover:bg-white/25 transition-colors border border-white/30"
            >
              <Instagram className="w-5 h-5" /> Follow POV Nepal
            </a>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <span className="block w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <span className="w-1.5 h-3 rounded-full bg-white/80" />
          </span>
        </div>
      </section>

      {/* Featured: Latest Adventures */}
      <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-earth-brown dark:text-earth-stone mb-2">Latest Adventures</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-xl">Recent photos and videos from the community and our team.</p>
            </div>
            <Link href="/gallery" className="text-earth-terracotta font-semibold hover:underline inline-flex items-center gap-1 shrink-0">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMedia.map((item) => (
              <MediaCard key={item.id} item={item} size="medium" />
            ))}
          </div>
        </div>
      </section>

      {/* Categories strip */}
      <section className="py-16 md:py-24 bg-earth-cream dark:bg-gray-950">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-earth-brown dark:text-earth-stone mb-2 text-center">Explore by Category</h2>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-12">
            From treks to festivals, food to nature — find what moves you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/explore" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-earth-terracotta text-white font-semibold hover:bg-earth-brown-dark transition-colors">
              See all categories <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Hikes & Festivals - two columns */}
      <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-earth-brown dark:text-earth-stone mb-4">Popular Hikes & Treks</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Annapurna, Everest, Langtang — trails that define Nepal.</p>
              <div className="grid grid-cols-2 gap-4">
                {mediaItems.filter((m) => m.category === "Hikes & Treks").slice(0, 4).map((item) => (
                  <MediaCard key={item.id} item={item} size="small" showMeta={false} />
                ))}
              </div>
              <Link href="/explore?cat=hikes-treks" className="inline-flex items-center gap-1 mt-4 text-earth-terracotta font-semibold hover:underline">
                More treks <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-earth-brown dark:text-earth-stone mb-4">Festivals & Jatras</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Indra Jatra, Dashain, and local celebrations across the country.</p>
              <div className="grid grid-cols-2 gap-4">
                {mediaItems.filter((m) => m.category === "Festivals & Jatras").slice(0, 4).map((item) => (
                  <MediaCard key={item.id} item={item} size="small" showMeta={false} />
                ))}
              </div>
              <Link href="/explore?cat=festivals-jatras" className="inline-flex items-center gap-1 mt-4 text-earth-terracotta font-semibold hover:underline">
                More festivals <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Food & Places - single row */}
      <section className="py-16 md:py-24 bg-earth-cream dark:bg-gray-950">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-earth-brown dark:text-earth-stone mb-2 text-center">Food & Places to Explore</h2>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-10">
            Restaurants, hotels, and must-visit spots across Nepal.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {mediaItems.filter((m) => ["Hotels & Restaurants", "Places to Explore", "Nature"].includes(m.category)).slice(0, 3).map((item) => (
              <MediaCard key={item.id} item={item} size="large" />
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link href="/explore?cat=hotels-restaurants" className="text-earth-terracotta font-semibold hover:underline">Hotels & Restaurants</Link>
            <Link href="/explore?cat=nature" className="text-earth-terracotta font-semibold hover:underline">Nature</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-earth-terracotta dark:bg-earth-brown-dark">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Follow POV Nepal</h2>
          <p className="text-white/90 max-w-xl mx-auto mb-8">
            Get daily inspiration for your next trip — hikes, festivals, food, and hidden gems from across Nepal.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-earth-terracotta font-semibold hover:bg-white/90 transition-colors">
              <Instagram className="w-5 h-5" /> Instagram
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 text-white font-semibold hover:bg-white/25 transition-colors border border-white/40">
              <Play className="w-5 h-5" /> YouTube
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
