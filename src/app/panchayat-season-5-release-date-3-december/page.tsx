import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Panchayat Season 5 Streams Today (3 Dec): Prime Video",
  description:
    'Panchayat Season 5 is out on Prime Video today, 3 December 2026. Check the release date, cast, Season 4 recap and what the Banrakas "delay" post was really about.',
  keywords: [
    "Panchayat Season 5",
    "Panchayat Season 5 release date",
    "Panchayat Season 5 Prime Video",
    "Panchayat Season 5 update",
    "Panchayat Season 5 3 December",
    "Panchayat Season 5 streaming today",
    "When will Panchayat Season 5 release",
    "Panchayat Season 5 kab aayega",
    "Panchayat Season 5 aa gaya",
    "Panchayat Season 5 cast",
    "Panchayat Season 5 story",
    "Who is the new Pradhan in Panchayat",
    "Where to watch Panchayat Season 5",
    "Panchayat 5 release date",
    "Prime Video",
    "Banrakas",
    "Phulera",
    "Jitendra Kumar",
    "TVF",
  ],
  alternates: {
    canonical: "/panchayat-season-5-release-date-3-december",
  },
  openGraph: {
    title: "Panchayat Season 5 Streams Today (3 Dec): Prime Video | Buzz Originals",
    description:
      'Panchayat Season 5 is out on Prime Video today, 3 December 2026. Check the release date, cast, Season 4 recap and what the Banrakas "delay" post was really about.',
    url: "https://www.buzzoriginals.com/panchayat-season-5-release-date-3-december",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/panchayat-season-5-release-date-3-december.jpg",
        width: 1024,
        height: 576,
        alt: "Panchayat Season 5 Streaming Today (3 Dec) on Prime Video",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Panchayat Season 5 Streams Today (3 Dec): Prime Video",
    description:
      'Panchayat Season 5 is out on Prime Video today, 3 December 2026. Check the release date, cast, Season 4 recap and what the Banrakas "delay" post was really about.',
    images: ["/images/panchayat-season-5-release-date-3-december.jpg"],
  },
};

export default function PanchayatSeason5ReleasePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: "Panchayat Season 5 Is Streaming Today: Here Is Everything to Know",
    description:
      'Panchayat Season 5 is out on Prime Video today, 3 December 2026. Check the release date, cast, Season 4 recap and what the Banrakas "delay" post was really about.',
    image: [
      "https://www.buzzoriginals.com/images/panchayat-season-5-release-date-3-december.jpg",
    ],
    datePublished: "2026-11-16T07:10:00Z",
    dateModified: "2026-12-03T08:25:00Z",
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
      "@id": "https://www.buzzoriginals.com/panchayat-season-5-release-date-3-december",
    },
    keywords: [
      "Panchayat Season 5",
      "Panchayat Season 5 release date",
      "Panchayat Season 5 Prime Video",
      "Panchayat Season 5 update",
      "Panchayat Season 5 3 December",
      "Panchayat Season 5 streaming today",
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
        name: "Panchayat Season 5 Streaming Today",
        item: "https://www.buzzoriginals.com/panchayat-season-5-release-date-3-december",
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
          <span className="text-[var(--lime)]">Panchayat Season 5 Streaming Today</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ STREAMING TODAY</span>
          <span className="badge pink">Dec 3 Release</span>
          <span className="badge">Panchayat Season 5</span>
          <span className="badge">Prime Video</span>
          <span className="badge">Banrakas</span>
          <span className="badge">TVF</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Panchayat Season 5 Is Streaming Today: Here Is Everything to Know
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-03">Updated December 3, 2026</time>
          <span>◆</span>
          <span>3 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">WEB SERIES &amp; PRIME VIDEO</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/panchayat-season-5-release-date-3-december.jpg"
            alt="Panchayat Season 5 Streaming Today (3 Dec) on Prime Video — Phulera Cast"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Panchayat Season 5 premieres today, Thursday, December 3, 2026, exclusively on Amazon Prime Video across India and 240+ countries. (Photo: Buzz Originals / Prime Video)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Panchayat%20Season%205%20Streams%20Today%20on%20Prime%20Video%20-%20https://www.buzzoriginals.com/panchayat-season-5-release-date-3-december"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Panchayat%20Season%205%20Is%20Streaming%20Today%20on%20Prime%20Video!&url=https://www.buzzoriginals.com/panchayat-season-5-release-date-3-december"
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
            <span>Panchayat Season 5: Key Highlights</span>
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
              <strong>Streaming Today:</strong> <em>Panchayat Season 5</em> is out now on <strong>Amazon Prime Video</strong> starting Thursday, <strong>3 December 2026</strong>.
            </li>
            <li>
              <strong>The &ldquo;Not Releasing&rdquo; Prank:</strong> Prime Video&apos;s November 15 post claiming Season 5 was &ldquo;imprisoned&rdquo; turned out to be a promo gag tied to Banrakas&apos; marigold garland challenge before the real date dropped on November 18.
            </li>
            <li>
              <strong>Post-Election Phulera:</strong> Season 5 continues right after Season 4&apos;s shock election upset, with <strong>Kranti Devi (Sunita Rajwar)</strong> as the new Pradhan and <strong>Banrakas (Durgesh Kumar)</strong> pulling the strings.
            </li>
            <li>
              <strong>Full Cast Returns:</strong> Jitendra Kumar, Raghubir Yadav, Neena Gupta, Faisal Malik, Chandan Roy, Sanvikaa, Durgesh Kumar, Ashok Pathak, and Sunita Rajwar all return under director Deepak Kumar Mishra.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            Phulera fans, you can stop waiting. <strong>Panchayat Season 5</strong> is out on{" "}
            <strong>Prime Video</strong> today, Thursday, <strong>3 December 2026</strong>.
          </p>

          <h2>Wait, Wasn&apos;t It &ldquo;Not Releasing&rdquo; This Year?</h2>
          <p>
            That was the joke. On <strong>15 November</strong>, Prime Video India posted a photo of{" "}
            <strong>Durgesh Kumar</strong> as Banrakas. The caption said the next season was &ldquo;imprisoned&rdquo; and would not come out this year.
          </p>

          {/* Prime Video Instagram Update Graphic */}
          <div className="my-8 rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl bg-black/40 p-4 sm:p-6 text-center">
            <div className="relative aspect-[4/5] sm:aspect-[1/1] max-w-md mx-auto rounded-xl overflow-hidden mb-3">
              <Image
                src="/images/panchayat-season-5-prime-video-post.jpg"
                alt="Prime Video India Banrakas promo gag post for Panchayat Season 5"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 450px"
              />
            </div>
            <p className="font-mono text-xs text-[var(--mist)] italic">
              The November 15 promo gag shared by Prime Video India: &ldquo;Batate hue khed hai, Panchayat ka agla season qaid hai 👀&rdquo;
            </p>
          </div>

          <p>
            It was a promo gag. Banrakas&apos; marigold garland challenge was running at the time, and Prime Video tied the release date reveal to it. Then, on <strong>18 November</strong>, Prime Video dropped a new poster with the date and the line{" "}
            <em>&ldquo;Thodi takraar thoda pyaar rahega, Phulera mein aapka intezaar rahega.&rdquo;</em>
          </p>
          <p>
            So yes, many fans panicked for three days.
          </p>

          <h2>Panchayat Season 5 Release Details</h2>
          <div
            style={{
              margin: "24px 0",
              overflowX: "auto",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
                fontFamily: "var(--font-space-mono)",
                fontSize: "14px",
                background: "rgba(255, 255, 255, 0.02)",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "rgba(223, 255, 0, 0.08)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                  }}
                >
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Detail</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Info</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Release date
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    3 December 2026
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Platform
                  </td>
                  <td style={{ padding: "12px 16px" }}>Prime Video</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Where
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    India and 240+ countries and territories
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Made by
                  </td>
                  <td style={{ padding: "12px 16px" }}>The Viral Fever (TVF)</td>
                </tr>
                <tr>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Director
                  </td>
                  <td style={{ padding: "12px 16px" }}>Deepak Kumar Mishra</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Quick Recap: What Happened in Season 4?</h2>
          <p>
            Season 4 came out on <strong>24 June 2025</strong> and was all about the Phulera election.
          </p>
          <ul>
            <li>
              <strong>Pradhan Ji (Raghubir Yadav)</strong> and <strong>Manju Devi (Neena Gupta)</strong> lost.
            </li>
            <li>
              <strong>Kranti Devi (Sunita Rajwar)</strong> became the new Pradhan.
            </li>
            <li>
              Her husband <strong>Banrakas (Durgesh Kumar)</strong> is always right behind her, and fans feel he now holds the real power.
            </li>
          </ul>
          <p>
            So, who is the new Pradhan in Panchayat? It is <strong>Kranti Devi</strong>.
          </p>

          <h2>What to Expect in Season 5</h2>
          <p>
            Season 5 picks up from the election result. Going by what has been reported:
          </p>
          <ul>
            <li>
              <strong>Abhishek (Jitendra Kumar)</strong> has to work under a very different panchayat office.
            </li>
            <li>
              His <strong>MBA plans</strong> are still on, but things in the village are not settled yet.
            </li>
            <li>
              <strong>Pradhan Ji</strong> has to deal with losing his seat.
            </li>
            <li>
              The rest of <strong>Phulera</strong> adjusts to the new leadership.
            </li>
          </ul>

          <h2>Cast</h2>
          <p>
            <strong>Jitendra Kumar</strong>, <strong>Raghubir Yadav</strong>,{" "}
            <strong>Neena Gupta</strong>, <strong>Faisal Malik</strong>,{" "}
            <strong>Chandan Roy</strong>, <strong>Sanvikaa</strong>,{" "}
            <strong>Durgesh Kumar</strong>, <strong>Ashok Pathak</strong> and{" "}
            <strong>Sunita Rajwar</strong>.
          </p>

          <h2>Where to Watch</h2>
          <p>
            All five seasons are on <strong>Prime Video</strong>. Short on time? Rewatch the Season 4 finale first, then start Season 5.
          </p>
          <p>
            Follow <strong>Buzz OG</strong> for more Panchayat updates and reactions.
          </p>

          {/* Related Articles Box */}
          <div
            style={{
              marginTop: "40px",
              padding: "24px",
              background: "var(--ink-2)",
              border: "1px solid var(--line)",
              borderRadius: "14px",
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
              Related Web Series &amp; OTT Scoops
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
                  href="/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Yeh Prem Mol Liya Earns Back Its Full Budget Before Release: Here&apos;s How
                </Link>
              </li>
              <li>
                <Link
                  href="/student-of-the-year-after-dark-review"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Student of the Year: After Dark Review – Shanaya Kapoor’s Dark Campus Thriller Gets Mixed Reactions
                </Link>
              </li>
              <li>
                <Link
                  href="/chandan-roy-aakhri-ride-interview"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Chandan Roy Says His Mumbai Struggles Helped Him Play a Desperate Cab Driver in Aakhri Ride
                </Link>
              </li>
              <li>
                <Link
                  href="/maharani-season-5-release-date-january-2027"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Maharani Season 5 Release Date: Huma Qureshi’s Political Drama May Return in Jan 2027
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
            "Panchayat Season 5",
            "Panchayat 5 release date",
            "Prime Video",
            "Banrakas",
            "Phulera",
            "Jitendra Kumar",
            "TVF",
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
