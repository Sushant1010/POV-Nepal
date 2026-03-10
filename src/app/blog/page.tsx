import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/sampleData";

export const metadata = {
  title: "Stories & Blog – POV Nepal",
  description: "Travel experiences, trekking guides, cultural festivals, and hidden places in Nepal.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-earth-brown/10 dark:bg-gray-900/50 py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-earth-brown dark:text-earth-stone mb-4">Stories & Blog</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Travel experiences, trekking guides, cultural festivals, and hidden places — stories from Nepal.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <span className="text-sm font-medium text-earth-terracotta dark:text-earth-sky">{post.category}</span>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-earth-stone mt-1 mb-2 line-clamp-2 group-hover:text-earth-terracotta dark:group-hover:text-earth-sky transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {post.readTime} min read
                    </span>
                    <span className="inline-flex items-center gap-1 text-earth-terracotta font-medium group-hover:gap-2 transition-all">
                      Read <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
