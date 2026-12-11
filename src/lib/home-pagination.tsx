import type { Metadata } from "next";
import HomeView from "@/components/HomeView";
import { editorialArticles, getTotalHomePages } from "@/data/editorial-articles";

const TOTAL_PAGES = getTotalHomePages(editorialArticles.length);

export function getPaginatedHomeMetadata(pageNum: number): Metadata {
  const title = `Fresh Buzz & Latest News — Page ${pageNum}`;
  const description = `Browse page ${pageNum} of ${TOTAL_PAGES} on Buzz Originals — Bollywood, Indian reality TV, movies, web series & breaking entertainment stories.`;
  const url = `https://www.buzzoriginals.com/page/${pageNum}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/page/${pageNum}`,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: "Buzz Originals",
      title: `${title} | Buzz Originals`,
      description,
      images: [
        {
          url: "/assets/buzzog-logo.png",
          width: 1200,
          height: 630,
          alt: "Buzz Originals Entertainment Portal",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Buzz Originals`,
      description,
      images: ["/assets/buzzog-logo.png"],
    },
  };
}

export function renderPaginatedHome(pageNum: number) {
  return <HomeView initialPage={pageNum} />;
}
