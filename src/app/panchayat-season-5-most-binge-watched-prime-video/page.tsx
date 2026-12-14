import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Panchayat Season 5 Breaks Prime Video Records Worldwide",
  description:
    "Panchayat Season 5 is the #1 non-English Original on Prime Video worldwide. Here are the numbers, the cast, the plot and what the makers said.",
  keywords: [
    "Panchayat Season 5",
    "Panchayat Season 5 record",
    "Panchayat 5 Prime Video",
    "most binge-watched show Prime Video India",
    "Panchayat Season 5 viewership",
    "Panchayat Season 5 cast",
    "Panchayat Season 5 release date",
    "Panchayat 5 Ormax",
    "TVF Panchayat",
    "non-English Original Prime Video",
    "Panchayat",
    "Prime Video",
    "TVF",
    "The Viral Fever",
    "Jitendra Kumar",
    "Raghubir Yadav",
    "Neena Gupta",
    "OTT news",
    "Web series news",
  ],
  alternates: {
    canonical: "/panchayat-season-5-most-binge-watched-prime-video",
  },
  openGraph: {
    title: "Panchayat Season 5 Breaks Prime Video Records Worldwide | Buzz Originals",
    description:
      "Panchayat Season 5 is the #1 non-English Original on Prime Video worldwide. Here are the numbers, the cast, the plot and what the makers said.",
    url: "https://www.buzzoriginals.com/panchayat-season-5-most-binge-watched-prime-video",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/panchayat-season-5-most-binge-watched-prime-video.jpg",
        width: 1024,
        height: 576,
        alt: "Panchayat Season 5 Breaks Prime Video Records Worldwide",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Panchayat Season 5 Breaks Prime Video Records Worldwide",
    description:
      "Panchayat Season 5 is the #1 non-English Original on Prime Video worldwide. Here are the numbers, the cast, the plot and what the makers said.",
    images: ["/images/panchayat-season-5-most-binge-watched-prime-video.jpg"],
  },
};

export default function PanchayatSeason5PrimeVideoRecordsPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Panchayat Season 5 becomes the most binge-watched season on Prime Video India in five years",
    description:
      "Panchayat Season 5 is the #1 non-English Original on Prime Video worldwide. Here are the numbers, the cast, the plot and what the makers said.",
    image: [
      "https://www.buzzoriginals.com/images/panchayat-season-5-most-binge-watched-prime-video.jpg",
    ],
    datePublished: "2026-12-14T07:31:00Z",
    dateModified: "2026-12-14T07:31:00Z",
    author: {
      "@type": "Organization",
      name: "Buzz Originals Entertainment Desk",
      url: "https://www.buzzoriginals.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Buzz Originals",
      logo: {
        "@type": "ImageObject",
        url: "https://www.buzzoriginals.com/assets/buzzog-logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://www.buzzoriginals.com/panchayat-season-5-most-binge-watched-prime-video",
    },
    keywords: [
      "Panchayat Season 5",
      "Panchayat Season 5 record",
      "Panchayat 5 Prime Video",
      "most binge-watched show Prime Video India",
      "Panchayat Season 5 viewership",
      "Panchayat Season 5 cast",
      "Panchayat Season 5 release date",
      "Panchayat 5 Ormax",
      "TVF Panchayat",
      "non-English Original Prime Video",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.buzzoriginals.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Web Series",
        item: "https://www.buzzoriginals.com/web-series",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Panchayat Season 5 Records",
        item:
          "https://www.buzzoriginals.com/panchayat-season-5-most-binge-watched-prime-video",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)]">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Header activeNav="Web Series" />

      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-xs text-[var(--mist)] uppercase tracking-wider mb-6"
        >
          <Link href="/" className="hover:text-[var(--lime)] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/web-series" className="hover:text-[var(--lime)] transition-colors">
            Web Series
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Panchayat Season 5 Records</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">📺 WEB SERIES &amp; OTT</span>
          <span className="badge pink">Global #1 Non-English</span>
          <span className="badge">Prime Video</span>
          <span className="badge">TVF</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Panchayat Season 5 becomes the most binge-watched season on Prime Video India in five years
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-14">December 14, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">WEB SERIES</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/panchayat-season-5-most-binge-watched-prime-video.jpg"
            alt="Panchayat Season 5 Breaks Prime Video Records Worldwide"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          TVF&apos;s Panchayat Season 5 topped Prime Video&apos;s non-English Original chart globally on its launch weekend and drew 8.8 million Ormax views. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Panchayat%20Season%205%20Breaks%20Prime%20Video%20Records%20Worldwide%20-%20https://www.buzzoriginals.com/panchayat-season-5-most-binge-watched-prime-video"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Panchayat%20Season%205%20becomes%20the%20most%20binge-watched%20season%20on%20Prime%20Video%20India%20in%20five%20years&url=https://www.buzzoriginals.com/panchayat-season-5-most-binge-watched-prime-video"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            X Post
          </a>
        </div>

        {/* Key Takeaways Box */}
        <div
          style={{
            background: "rgba(223, 255, 0, 0.04)",
            border: "1px solid rgba(223, 255, 0, 0.25)",
            borderRadius: "14px",
            padding: "24px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "12px",
              color: "var(--lime)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "12px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>⚡</span>
            <span>Key Takeaways</span>
          </div>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              fontSize: "15px",
              lineHeight: "1.6",
            }}
          >
            <li>
              <strong>Global Milestone:</strong> Season 5 was the #1 non-English Prime Video Original worldwide in its launch weekend, a first for the series.
            </li>
            <li>
              <strong>Five-Year Record:</strong> It is the most binge-watched season on Prime Video India in the last five years.
            </li>
            <li>
              <strong>Worldwide Reach:</strong> It trended at #1 in 19 countries, including India, and entered the top 10 in 56 markets.
            </li>
            <li>
              <strong>Pin Code Footprint:</strong> In India, it was streamed in 96% of all pin codes over the opening weekend.
            </li>
            <li>
              <strong>Ormax Opening Count:</strong> Ormax Media reports 8.8 million views for the opening weekend.
            </li>
            <li>
              <strong>Release Date:</strong> The season premiered on 3 December 2026.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            Phulera is not just an Indian village anymore. It is trending in 19 countries. <strong>Panchayat Season 5</strong> has become the #1 non-English Original series in the world on <strong>Prime Video</strong>. It reached that spot on its launch weekend. That has never happened to the show before.
          </p>

          <h2>What Prime Video Announced</h2>
          <p>
            Prime Video shared the numbers after the first weekend. The two big claims are the global #1 spot among non-English Originals and the five-year binge record in India.
          </p>
          <p>
            The reach inside India is just as big. Season 5 played in 96% of the country&apos;s pin codes, from the big metros to very small towns. That is the kind of spread you rarely see for a web series.
          </p>
          <p>
            The show is also available beyond India. It is streaming in more than 240 countries and territories.
          </p>

          <h2>The Numbers at a Glance</h2>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-left border-collapse rounded-xl overflow-hidden border border-white/10">
              <thead>
                <tr className="bg-white/[0.06] text-[var(--lime)] font-mono text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 border-b border-white/10">Metric</th>
                  <th className="py-3 px-4 border-b border-white/10">Opening Weekend Performance</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-white/[0.06]">
                  <td className="py-3 px-4 font-bold text-white">Global Rank</td>
                  <td className="py-3 px-4">#1 non-English Original series worldwide on Prime Video</td>
                </tr>
                <tr className="border-b border-white/[0.06]">
                  <td className="py-3 px-4 font-bold text-white">India Binge Record</td>
                  <td className="py-3 px-4">Most binge-watched season on Prime Video India in 5 years</td>
                </tr>
                <tr className="border-b border-white/[0.06]">
                  <td className="py-3 px-4 font-bold text-white">#1 Countries</td>
                  <td className="py-3 px-4">19 countries (including India)</td>
                </tr>
                <tr className="border-b border-white/[0.06]">
                  <td className="py-3 px-4 font-bold text-white">Top 10 Markets</td>
                  <td className="py-3 px-4">56 markets worldwide</td>
                </tr>
                <tr className="border-b border-white/[0.06]">
                  <td className="py-3 px-4 font-bold text-white">India Coverage</td>
                  <td className="py-3 px-4">96% of all Indian pin codes</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-white">Ormax Views</td>
                  <td className="py-3 px-4">8.8 million opening weekend views</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ormax counts a view only when someone watches at least 30 minutes during the three-day window. So this is not people clicking play and leaving.
          </p>

          <h2>What Prime Video and TVF Said</h2>
          <p>
            <strong>Manish Menghani</strong>, Director and Head of SVOD Content Acquisition at Prime Video India, said Panchayat proves that &ldquo;a deeply local story, told with universal emotions, can travel the farthest.&rdquo; He added that the success strengthens Prime Video&apos;s plan to bring more rooted Indian stories to a global audience.
          </p>
          <p>
            <strong>Vijay Koshy</strong>, President of <strong>The Viral Fever (TVF)</strong>, pointed to a record on the platform.
          </p>
          <blockquote>
            &ldquo;Five seasons in six years is a first for a series on Prime Video.&rdquo;
          </blockquote>
          <p>
            He also gave credit to the writers, director Deepak, the cast and the crew.
          </p>

          <h2>What Season 5 Is About</h2>
          <p>
            The new season brings a change of power in Phulera. Banrakas, played by <strong>Durgesh Kumar</strong>, is now the Pradhanpati. Pradhan Ji, played by <strong>Raghubir Yadav</strong>, is finding it hard to live life away from the gaddi.
          </p>
          <p>
            Sachiv Ji, played by <strong>Jitendra Kumar</strong>, is stuck in a few places at once. His office is not friendly, his MBA dreams are still on, and his love story with Rinki, played by <strong>Sanvikaa</strong>, has some new twists.
          </p>
          <p>
            The cast also includes <strong>Neena Gupta</strong>, <strong>Sunita Rajwar</strong>, <strong>Faisal Malik</strong>, <strong>Chandan Roy</strong> and <strong>Ashok Pathak</strong>. The series is produced by TVF. It was created by Chandan Kumar and Arunabh Kumar, and Deepak Kumar Mishra directs most of it.
          </p>

          <h2>How Season 5 Compares With Season 4</h2>
          <p>
            This is not the first time the show has set a record. Season 4 arrived on 24 June 2025 and had the biggest opening in the franchise at that point. It reached the top 10 in more than 42 countries on day one. In its first week, it was streamed in over 180 countries and across 95% of India&apos;s pin codes.
          </p>
          <p>
            Prime Video had also shared that Season 4 was watched by three times more customers in its first month than Season 1. So each season has been bigger than the last, and Season 5 has now pushed it further.
          </p>
          <p>
            Prime Video confirmed Season 5 soon after Season 4 came out. The release date of 3 December was announced in November.
          </p>

          <h2>What the Cast Says</h2>
          <p>
            <strong>Faisal Malik</strong>, who plays Prahlad Cha, told ThePrint that the team never planned for the show to keep growing. When Season 2 arrived, he said, &ldquo;it became bigger than the first one.&rdquo;
          </p>
          <p>
            He says the same thing happened with Season 3. He also said the team focused on keeping the characters positive and on making sure their hard work showed on screen.
          </p>
          <p>
            Stay with <strong>Buzz OG</strong> for the latest OTT records and web series updates.
          </p>

          {/* Related Stories */}
          <div
            style={{
              marginTop: "48px",
              padding: "24px",
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "14px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "12px",
                color: "var(--lime)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "14px",
                fontWeight: "bold",
              }}
            >
              Related Panchayat &amp; OTT Stories
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                fontSize: "15px",
              }}
            >
              <li>
                <Link
                  href="/panchayat-season-5-review"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Panchayat Season 5 Review: Story, Cast, Critic Ratings and Is It Worth Watching?
                </Link>
              </li>
              <li>
                <Link
                  href="/panchayat-season-5-release-date-3-december"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Panchayat Season 5 Is Streaming Today: Here Is Everything to Know
                </Link>
              </li>
              <li>
                <Link
                  href="/top-5-indian-web-series-2026-ranked"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Top 5 Indian Web Series of 2026: We Compared the Lists and Ranked Them
                </Link>
              </li>
              <li>
                <Link
                  href="/mirzapur-the-movie-prime-video-extended-cut"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Mirzapur: The Movie Is Now Streaming on Prime Video With an Extended Cut
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-white/[0.08]">
          <span className="text-xs font-mono text-[var(--mist)] uppercase tracking-wider mr-2">
            Tags:
          </span>
          {[
            "Panchayat",
            "Panchayat Season 5",
            "Prime Video",
            "TVF",
            "The Viral Fever",
            "Jitendra Kumar",
            "Raghubir Yadav",
            "Neena Gupta",
            "OTT news",
            "Web series news",
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] text-[var(--paper)] border border-white/[0.08]"
            >
              #{tag.replace(/\s+/g, "")}
            </span>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
