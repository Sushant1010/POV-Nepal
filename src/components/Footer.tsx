import Link from "next/link";
import { Instagram, Youtube, MapPin, Mail } from "lucide-react";

const footerLinks = {
  explore: [
    { href: "/explore?cat=hikes-treks", label: "Hikes & Treks" },
    { href: "/explore?cat=festivals-jatras", label: "Festivals & Jatras" },
    { href: "/explore?cat=nature", label: "Nature" },
    { href: "/explore?cat=hotels-restaurants", label: "Hotels & Restaurants" },
  ],
  site: [
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Stories" },
    { href: "/map", label: "Map" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
};

const socialLinks = [
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t border-earth-brown/10 dark:border-gray-800 bg-earth-stone/50 dark:bg-gray-950 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-earth-terracotta flex items-center justify-center">
                <span className="text-white font-bold text-lg">POV</span>
              </div>
              <span className="font-semibold text-earth-brown dark:text-earth-stone">POV Nepal</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">
              Experience Nepal from a first-person point of view — hikes, treks, festivals, culture, and hidden places.
            </p>
            <div className="flex gap-3 mt-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-earth-brown/10 dark:bg-gray-800 text-earth-brown dark:text-earth-sky hover:bg-earth-terracotta hover:text-white transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-earth-brown dark:text-earth-stone mb-3">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-600 dark:text-gray-400 hover:text-earth-terracotta dark:hover:text-earth-sky">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-earth-brown dark:text-earth-stone mb-3">Site</h3>
            <ul className="space-y-2">
              {footerLinks.site.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-600 dark:text-gray-400 hover:text-earth-terracotta dark:hover:text-earth-sky">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-earth-brown dark:text-earth-stone mb-3">Connect</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="mailto:hello@povnepal.com" className="flex items-center gap-2 hover:text-earth-terracotta dark:hover:text-earth-sky">
                  <Mail className="w-4 h-4 shrink-0" /> hello@povnepal.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" /> Nepal
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-earth-brown/10 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
          <p>© {new Date().getFullYear()} POV Nepal. All rights reserved.</p>
          <p>Point of View — Experience Nepal.</p>
        </div>
      </div>
    </footer>
  );
}
