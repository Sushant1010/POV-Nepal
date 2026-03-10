export type MediaType = "photo" | "video";

export interface MediaItem {
  id: string;
  type: MediaType;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl?: string;
  location: string;
  tags: string[];
  category: string;
  date: string;
  likes?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  count: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  date: string;
  tags: string[];
  category: string;
  readTime: number;
}

export interface Place {
  id: string;
  name: string;
  type: "hike" | "event" | "restaurant" | "place";
  description: string;
  imageUrl: string;
  lat: number;
  lng: number;
  location: string;
  tags: string[];
}
