import Home from "@/PageViews/Home/Home";
import type { Metadata } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "KanishkMusic | Discover and Stream Music",
  description:
    "Discover songs, artists, albums, and playlists. Listen to your favorite music and find your next hit with KanishkMusic.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "KanishkMusic",
    "music streaming",
    "songs",
    "artists",
    "albums",
    "music playlists",
  ],
  applicationName: "KanishkMusic",
  creator: "Kanishk Upadhyay",
  publisher: "KanishkMusic",
  category: "music",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "KanishkMusic",
    title: "KanishkMusic | Discover and Stream Music",
    description:
      "Discover songs, artists, albums, and playlists. Listen to your favorite music and find your next hit with KanishkMusic.",
  },
  twitter: {
    card: "summary",
    title: "KanishkMusic | Discover and Stream Music",
    description:
      "Discover songs, artists, albums, and playlists. Listen to your favorite music and find your next hit with KanishkMusic.",
  },
};

export default function page() {
  return <Home />;
}
