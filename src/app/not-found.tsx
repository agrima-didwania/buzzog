import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description:
    "The page you requested could not be found on Buzz Originals. Explore our latest Bollywood, Reality TV, Movies, and Web Series stories.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--lavender)] flex flex-col justify-between">
      <Header />

      <main
        id="main-content"
        className="max-w-3xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-6"
      >
        <span className="badge pink">404 · Story Not Found</span>
        <h1 className="disp text-white text-5xl sm:text-6xl">
          This Plot Twist Doesn&apos;t Exist
        </h1>
        <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl leading-relaxed">
          The page you&apos;re looking for may have moved, expired, or never existed. Head back to the feed or jump straight into one of our entertainment desks.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 rounded-full bg-[var(--lime)] text-black font-bold text-sm hover:opacity-90 transition-opacity"
          >
            Back to Home
          </Link>
          <Link
            href="/bollywood"
            className="px-5 py-3 rounded-full bg-[var(--ink-2)] border border-white/10 text-neutral-200 hover:border-[var(--lime)] hover:text-white font-semibold text-sm transition-colors"
          >
            Bollywood
          </Link>
          <Link
            href="/reality-shows"
            className="px-5 py-3 rounded-full bg-[var(--ink-2)] border border-white/10 text-neutral-200 hover:border-[var(--lime)] hover:text-white font-semibold text-sm transition-colors"
          >
            Reality Shows
          </Link>
          <Link
            href="/movies"
            className="px-5 py-3 rounded-full bg-[var(--ink-2)] border border-white/10 text-neutral-200 hover:border-[var(--lime)] hover:text-white font-semibold text-sm transition-colors"
          >
            Movies
          </Link>
          <Link
            href="/web-series"
            className="px-5 py-3 rounded-full bg-[var(--ink-2)] border border-white/10 text-neutral-200 hover:border-[var(--lime)] hover:text-white font-semibold text-sm transition-colors"
          >
            Web Series
          </Link>
          <Link
            href="/news"
            className="px-5 py-3 rounded-full bg-[var(--ink-2)] border border-white/10 text-neutral-200 hover:border-[var(--lime)] hover:text-white font-semibold text-sm transition-colors"
          >
            News
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
