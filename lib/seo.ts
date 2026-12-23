import type { Metadata } from "next";

export const siteUrl = "https://mairopedro.com";
export const siteName = "Mairo Pedro Isaac";

const shareImage = {
  url: `${siteUrl}/mairo-pedro-share.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Portrait of Mairo Pedro next to the words Mairo Pedro, Full-stack developer",
};

// One place for the title, description and link preview of every page.
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName, locale: "en_US", type: "website", images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
