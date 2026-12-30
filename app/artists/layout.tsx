import type { Metadata } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  publisher: "Music App",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ArtistsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
