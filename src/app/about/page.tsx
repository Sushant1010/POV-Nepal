import Image from "next/image";

export const metadata = {
  title: "About – POV Nepal",
  description: "POV Nepal captures Nepal through real experiences — hikes, treks, festivals, culture, food, and hidden places.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1920"
            alt="Nepal mountains"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About POV Nepal</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            A platform that captures Nepal through real experiences.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            <strong>POV Nepal</strong> is a platform that captures Nepal through real experiences — hikes, treks, festivals,
            culture, food, and hidden places. Our goal is to showcase Nepal from a first-person point of view and inspire
            people to explore the country.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            We share photos and videos related to hiking, trekking, festivals, jatras, places, hotels, restaurants,
            nature, events, and news related to Nepal. Whether you are planning a trip or simply curious about the
            Himalayas and Nepali culture, we hope our content brings you closer to this incredible country.
          </p>
          <h2 className="text-2xl font-bold text-earth-brown dark:text-earth-stone mt-12 mb-4">What We Cover</h2>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Hikes & Treks</strong> — From Everest Base Camp to Annapurna, Langtang, and beyond</li>
            <li><strong>Festivals & Jatras</strong> — Indra Jatra, Dashain, and local celebrations</li>
            <li><strong>Nature</strong> — Landscapes, wildlife, and natural beauty</li>
            <li><strong>Food & Restaurants</strong> — Where to eat and stay across Nepal</li>
            <li><strong>Places to Explore</strong> — Heritage sites, lakes, and hidden gems</li>
            <li><strong>Events & News</strong> — Happenings and updates from Nepal</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-8">
            Follow us on Instagram and YouTube for daily inspiration. Have a story or content to share? Get in touch
            through our <a href="/contact" className="text-earth-terracotta dark:text-earth-sky font-medium hover:underline">Contact</a> page.
          </p>
        </div>
      </div>
    </div>
  );
}
