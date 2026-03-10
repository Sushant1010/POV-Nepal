"use client";

import { useState } from "react";
import { Send, Image as ImageIcon, Video, FileText, Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      <section className="bg-earth-brown/10 dark:bg-gray-900/50 py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-earth-brown dark:text-earth-stone mb-4">Contact & Submit Content</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Share your photos, videos, or travel stories from Nepal. We’d love to feature your perspective.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <a href="mailto:hello@povnepal.com" className="flex items-center gap-4 p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow border border-earth-brown/10 dark:border-gray-700">
            <div className="w-12 h-12 rounded-full bg-earth-terracotta/20 dark:bg-earth-sky/20 flex items-center justify-center">
              <Mail className="w-6 h-6 text-earth-terracotta dark:text-earth-sky" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-earth-stone">Email</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">hello@povnepal.com</p>
            </div>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow border border-earth-brown/10 dark:border-gray-700">
            <div className="w-12 h-12 rounded-full bg-earth-terracotta/20 dark:bg-earth-sky/20 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-earth-terracotta dark:text-earth-sky" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-earth-stone">Instagram DM</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">@povnepal</p>
            </div>
          </a>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-800 shadow-lg border border-earth-brown/10 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-earth-brown/10 dark:border-gray-700">
            <h2 className="text-xl font-bold text-earth-brown dark:text-earth-stone mb-1">Submit Content</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Photos, videos, or travel stories from Nepal.</p>
          </div>

          {submitted ? (
            <div className="p-8 text-center">
              <p className="text-earth-green dark:text-earth-sky font-medium">Thank you! We’ve received your submission and will get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Name</label>
                <input id="name" name="name" type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-earth-stone focus:ring-2 focus:ring-earth-terracotta focus:border-transparent" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                <input id="email" name="email" type="email" required className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-earth-stone focus:ring-2 focus:ring-earth-terracotta focus:border-transparent" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type of submission</label>
                <div className="flex flex-wrap gap-3">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="photos" className="rounded border-gray-300 text-earth-terracotta focus:ring-earth-terracotta" />
                    <ImageIcon className="w-5 h-5 text-gray-500" /> Photos
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="videos" className="rounded border-gray-300 text-earth-terracotta focus:ring-earth-terracotta" />
                    <Video className="w-5 h-5 text-gray-500" /> Videos
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="story" className="rounded border-gray-300 text-earth-terracotta focus:ring-earth-terracotta" />
                    <FileText className="w-5 h-5 text-gray-500" /> Travel story
                  </label>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message / Description</label>
                <textarea id="message" name="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-earth-stone focus:ring-2 focus:ring-earth-terracotta focus:border-transparent" placeholder="Tell us about your content (location, date, and how we can use it)..." />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                For large files, please share a link (e.g. Google Drive, WeTransfer) in the message.
              </p>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-earth-terracotta text-white font-semibold hover:bg-earth-brown-dark transition-colors focus:outline-none focus:ring-2 focus:ring-earth-terracotta focus:ring-offset-2 dark:focus:ring-offset-gray-900">
                <Send className="w-5 h-5" /> Send submission
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
