import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { blogPosts } from "@/data/sampleData";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };
  return { title: `${post.title} – POV Nepal`, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="min-h-screen">
      <div className="relative h-[40vh] min-h-[300px]">
        <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-4 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Stories
          </Link>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl">{post.title}</h1>
          <div className="flex flex-wrap gap-4 mt-2 text-white/80 text-sm">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readTime} min read</span>
            <span>{post.author}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">{post.excerpt}</p>
        <div className="prose prose-lg dark:prose-invert mt-8 max-w-none">
          <p>
            This is a sample article. In a full implementation, the full content would be loaded from a CMS or markdown.
            POV Nepal shares real experiences from Nepal — trekking to Everest Base Camp, celebrating Indra Jatra in Kathmandu,
            discovering hidden cafes in Pokhara, and exploring the rebuilt Langtang Valley.
          </p>
          <p>
            Nepal offers endless opportunities for adventure and culture. From the high Himalayas to the Terai plains,
            from ancient temples to modern restaurants, there is always something new to discover through a first-person point of view.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 mt-8">
          {post.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-earth-brown/10 dark:bg-gray-700 text-earth-brown dark:text-earth-sky text-sm">
              {tag}
            </span>
          ))}
        </div>
        <Link href="/blog" className="inline-flex items-center gap-2 mt-8 text-earth-terracotta font-semibold hover:underline">
          <ArrowLeft className="w-4 h-4" /> All Stories
        </Link>
      </div>
    </article>
  );
}
