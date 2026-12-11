import type { Metadata } from "next";
import HomeView from "@/components/HomeView";

export const metadata: Metadata = {
  title: {
    absolute: "Buzz Originals — The Buzz Never Sleeps",
  },
  description:
    "Raw, unfiltered entertainment coverage of Indian reality TV, Bigg Boss, Splitsvilla, Bollywood & Web Series — built for the group chat.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.buzzoriginals.com",
    siteName: "Buzz Originals",
    title: "Buzz Originals — The Buzz Never Sleeps",
    description:
      "Raw, unfiltered entertainment coverage of Indian reality TV, Bigg Boss, Splitsvilla, Bollywood & Web Series — built for the group chat.",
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
    title: "Buzz Originals — The Buzz Never Sleeps",
    description:
      "Raw, unfiltered entertainment coverage of Indian reality TV, Bollywood & Web Series.",
    images: ["/assets/buzzog-logo.png"],
  },
};

export default function HomePage() {
  return <HomeView initialPage={1} />;
}
