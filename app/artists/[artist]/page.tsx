import { cache } from "react";
import type { Metadata } from "next";
import ArtistDetail from "@/PageViews/ArtistDetail/ArtistDetail";
import { getArtistDetail } from "@/services/Backend/artists-details";
import { notFound } from "next/navigation";

type ArtistPageProps = {
  params: Promise<{ artist: string }>;
};

const getCachedArtistDetail = cache((slug: string) => getArtistDetail(slug));

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: ArtistPageProps): Promise<Metadata> {
  const { artist: slug } = await params;
  const artistDetail = await getCachedArtistDetail(slug);
  if (artistDetail.status === 404) {
    return {
      title: "Artist not found | Music App",
      description: "The requested artist could not be found.",
    };
  }

  const title = `${artistDetail.name} | Music App`;
  const bio = artistDetail.bio?.replace(/\s+/g, " ").trim();
  const fullDescription =
    bio ||
    `Discover ${artistDetail.name}, explore their music, and find their songs on Music App.`;
  const description =
    fullDescription.length > 160
      ? `${fullDescription.slice(0, 157).trimEnd()}...`
      : fullDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `/artists/${encodeURIComponent(slug)}`,
    },
    keywords: [
      artistDetail.name,
      ...(artistDetail.stageName ? [artistDetail.stageName] : []),
      ...(artistDetail.genres ?? []),
      "music artist",
      "songs",
    ],
    openGraph: {
      title,
      description,
      ...(artistDetail.profileImage
        ? { images: [{ url: artistDetail.profileImage, alt: artistDetail.name }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(artistDetail.profileImage
        ? { images: [artistDetail.profileImage] }
        : {}),
    },
  };
}

export default async function ArtistPage({ params }: ArtistPageProps) {
  const { artist: slug } = await params;
  const artistDetail = await getCachedArtistDetail(slug);
  if (artistDetail.status === 404) {
    return notFound();
  }

  return <ArtistDetail artistDetail={artistDetail} />;
}
