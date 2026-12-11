import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Top 5 Indian Web Series 2026: Ranked by Experts and Viewers",
  description:
    "We compared Filmfare, Ormax and Hollywood Reporter India to rank the top 5 Indian web series of 2026. See why Made in India: A Titan Story is number one.",
  keywords: [
    "top 5 Indian web series 2026",
    "best Indian web series 2026",
    "best web series of 2026",
    "Made in India A Titan Story",
    "Pritam and Pedro",
    "Chiraiya web series",
    "Taskaree",
    "Operation Safed Sagar",
    "most watched web series 2026",
    "Ormax web series ranking",
    "IFFI 2026 best web series",
    "Best Web Series 2026",
    "Ormax",
    "Filmfare",
    "IFFI 2026",
    "OTT News",
    "Prime Video",
    "Netflix",
    "JioHotstar",
  ],
  alternates: {
    canonical: "/top-5-indian-web-series-2026-ranked",
  },
  openGraph: {
    title: "Top 5 Indian Web Series 2026: Ranked by Experts and Viewers | Buzz Originals",
    description:
      "We compared Filmfare, Ormax and Hollywood Reporter India to rank the top 5 Indian web series of 2026. See why Made in India: A Titan Story is number one.",
    url: "https://www.buzzoriginals.com/top-5-indian-web-series-2026-ranked",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/top-5-indian-web-series-2026-ranked.jpg",
        width: 1024,
        height: 576,
        alt: "Top 5 Indian Web Series of 2026: Made in India A Titan Story, Taskaree, Operation Safed Sagar, Pritam and Pedro, and Chiraiya",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Top 5 Indian Web Series 2026: Ranked by Experts and Viewers",
    description:
      "We compared Filmfare, Ormax and Hollywood Reporter India to rank the top 5 Indian web series of 2026. See why Made in India: A Titan Story is number one.",
    images: ["/images/top-5-indian-web-series-2026-ranked.jpg"],
  },
};

export default function Top5IndianWebSeries2026RankedPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Top 5 Indian Web Series of 2026: We Compared the Lists and Ranked Them",
    description:
      "We compared Filmfare, Ormax and Hollywood Reporter India to rank the top 5 Indian web series of 2026. See why Made in India: A Titan Story is number one.",
    image: [
      "https://www.buzzoriginals.com/images/top-5-indian-web-series-2026-ranked.jpg",
    ],
    datePublished: "2026-12-07T10:30:00Z",
    dateModified: "2026-12-07T10:30:00Z",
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
      "@id": "https://www.buzzoriginals.com/top-5-indian-web-series-2026-ranked",
    },
    keywords: [
      "top 5 Indian web series 2026",
      "best Indian web series 2026",
      "best web series of 2026",
      "Made in India A Titan Story",
      "Pritam and Pedro",
      "Chiraiya web series",
      "Taskaree",
      "Operation Safed Sagar",
      "most watched web series 2026",
      "Ormax web series ranking",
      "IFFI 2026 best web series",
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
        name: "Top 5 Indian Web Series 2026",
        item: "https://www.buzzoriginals.com/top-5-indian-web-series-2026-ranked",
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
          <span className="text-[var(--lime)]">Top 5 Indian Web Series 2026</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">📺 WEB SERIES &amp; OTT</span>
          <span className="badge pink">2026 Rankings</span>
          <span className="badge">Prime Video · Netflix · JioHotstar</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Top 5 Indian Web Series of 2026: We Compared the Lists and Ranked Them
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-07">December 7, 2026</time>
          <span>◆</span>
          <span>5 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">WEB SERIES &amp; OTT</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/top-5-indian-web-series-2026-ranked.jpg"
            alt="Top 5 Indian Web Series of 2026: Made in India A Titan Story, Taskaree, Operation Safed Sagar, Pritam and Pedro, and Chiraiya"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Comparing Filmfare, Ormax Media and Hollywood Reporter India picks to rank 2026&apos;s strongest Indian web series across Prime Video, Netflix and JioHotstar. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Top%205%20Indian%20Web%20Series%202026%3A%20Ranked%20by%20Experts%20and%20Viewers%20-%20https://www.buzzoriginals.com/top-5-indian-web-series-2026-ranked"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Top%205%20Indian%20Web%20Series%20of%202026%3A%20We%20Compared%20the%20Lists%20and%20Ranked%20Them&url=https://www.buzzoriginals.com/top-5-indian-web-series-2026-ranked"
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
              <strong>Number One Consensus Pick:</strong> <strong>Made in India – A Titan Story</strong> is number one on our list. It is the only show that ranks high with Filmfare, Ormax and Hollywood Reporter India, and it also won an award at IFFI 2026.
            </li>
            <li>
              <strong>Viewers&apos; Top Show:</strong> <strong>Pritam and Pedro</strong> has the most viewers of the year (23.5 million, per Ormax), but its reviews are mixed. It lands at number four in a blended ranking.
            </li>
            <li>
              <strong>Big Social Conversation:</strong> <strong>Chiraiya</strong> is not on Filmfare&apos;s list, but it is number three on Ormax&apos;s chart and sparked a big national conversation.
            </li>
            <li>
              <strong>No Franchise Dominance:</strong> No returning franchise made Ormax&apos;s 2026 top 10. In 2024 and 2025, seven of the ten were franchise shows.
            </li>
            <li>
              <strong>Three Major Platforms:</strong> Netflix, Prime Video and JioHotstar each have shows in our top 5.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            Every list says something different about 2026. <strong>Filmfare</strong> has its picks. <strong>Ormax</strong> has the viewing numbers. <strong>Hollywood Reporter India</strong> has its own favourites. So we put them side by side. Here are the five Indian web series that show up strongest across all of them.
          </p>

          <h2>Our Top 5 at a Glance</h2>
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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Rank</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Series</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Platform</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Genre</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "var(--lime)" }}>
                    1
                  </td>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Made in India – A Titan Story
                  </td>
                  <td style={{ padding: "12px 16px" }}>Prime Video</td>
                  <td style={{ padding: "12px 16px" }}>Business drama</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>2</td>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Taskaree: The Smuggler&apos;s Web
                  </td>
                  <td style={{ padding: "12px 16px" }}>Netflix</td>
                  <td style={{ padding: "12px 16px" }}>Crime thriller</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>3</td>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Operation Safed Sagar
                  </td>
                  <td style={{ padding: "12px 16px" }}>Netflix</td>
                  <td style={{ padding: "12px 16px" }}>War drama</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>4</td>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Pritam and Pedro
                  </td>
                  <td style={{ padding: "12px 16px" }}>JioHotstar</td>
                  <td style={{ padding: "12px 16px" }}>Comedy-crime</td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>5</td>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Chiraiya
                  </td>
                  <td style={{ padding: "12px 16px" }}>JioHotstar</td>
                  <td style={{ padding: "12px 16px" }}>Social drama</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>1. Made in India – A Titan Story (Prime Video)</h2>
          <p>
            This show wins on every measure. <strong>Filmfare</strong> puts it first. <strong>Hollywood Reporter India</strong> put it first in its mid-year list. <strong>Ormax</strong> has it second for viewership in the January to November chart, and it led the first-half chart.
          </p>
          <p>
            It tells how Titan was built. <strong>Naseeruddin Shah</strong> plays JRD Tata and <strong>Jim Sarbh</strong> plays Xerxes Desai. <strong>Robbie Grewal</strong> directed it, and it is based on Vinay Kamath&apos;s book on the brand. The six-episode series started streaming on 1 June 2026.
          </p>
          <p>
            It also won <strong>Best Web Series (OTT)</strong> at the 57th International Film Festival of India. Amogh Dusad, Prime Video&apos;s Director and Head of AVOD Content, said:
          </p>
          <blockquote>
            &ldquo;Made in India: A Titan Story celebrates the ambition, vision, and entrepreneurial spirit that helped shape modern India.&rdquo;
          </blockquote>
          <p>
            Director Robbie Grewal said:
          </p>
          <blockquote>
            &ldquo;It is immensely rewarding to see the story of Made in India: A Titan Story resonate.&rdquo;
          </blockquote>
          <p>
            A second season is reportedly in development. Hollywood Reporter India says it will be titled <strong>A Tanishq Story</strong>.
          </p>

          <h2>2. Taskaree: The Smuggler&apos;s Web (Netflix)</h2>
          <p>
            <strong>Taskaree</strong> takes you inside the customs department of an international airport. <strong>Neeraj Pandey</strong> directed it. The cast includes <strong>Emraan Hashmi</strong>, <strong>Sharad Kelkar</strong>, Nandish Sandhu, Anurag Sinha, Amruta Khanvilkar and Zoya Afroz.
          </p>
          <p>
            It is number two on Filmfare&apos;s list and number six on Ormax&apos;s chart with <strong>14.2 million viewers</strong>. It is one of only a few shows that appear on both lists.
          </p>

          <h2>3. Operation Safed Sagar (Netflix)</h2>
          <p>
            This war drama goes back to the 1999 Kargil War. It follows the Indian Air Force&apos;s Golden Arrows squadron on high-risk air strikes. <strong>Oni Sen</strong> directed it, and the cast includes <strong>Jimmy Shergill</strong>, <strong>Siddharth</strong>, Vinay Pathak, Manu Rishi Chadha and Abhay Verma.
          </p>
          <p>
            It is number three on Filmfare&apos;s list and number five on Ormax&apos;s with <strong>14.5 million viewers</strong>. Ormax was still counting its viewers when the chart came out, so the number may go up.
          </p>

          <h2>4. Pritam and Pedro (JioHotstar)</h2>
          <p>
            Viewers picked this show more than any other. It leads Ormax&apos;s chart with <strong>23.5 million viewers</strong>, about 41% more than <strong>Made in India – A Titan Story</strong>.
          </p>
          <p>
            <strong>Rajkumar Hirani</strong> created it, and it is his first streaming series. <strong>Avinash Arun Dhaware</strong> directed it, and it has six episodes of about 30 minutes each. It streams on JioHotstar from 3 July 2026. <strong>Arshad Warsi</strong> plays Pedro, a Goa police inspector who is moved to the cybercrime unit. <strong>Vir Hirani</strong> plays Pritam. Vikrant Massey, Mona Singh, Boman Irani and Sanjay Dutt are also in the cast.
          </p>
          <p>
            Reviews are split. Some outlets gave it three to three and a half stars and praised Arshad Warsi&apos;s chemistry with Vir Hirani. Others, including Hollywood Reporter India and The Quint, found the writing old-fashioned. That split is why it sits at number four and not number one.
          </p>

          <h2>5. Chiraiya (JioHotstar)</h2>
          <p>
            <strong>Chiraiya</strong> is a six-episode drama about marital rape inside a joint family. It started streaming on 20 March 2026. <strong>Shashant Shah</strong> directed it, and <strong>Divy Nidhi Sharma</strong> is the writer and showrunner. <strong>Divya Dutta</strong> leads the cast with Sanjay Mishra, Siddharth Shaw, Prasanna Bisht, Faisal Rashid, Tinnu Anand and Sarita Joshi.
          </p>
          <p>
            Reviews ranged from three to four stars. Critics praised the performances, especially Divya Dutta&apos;s, and some said the writing gets preachy in places. It has <strong>16.3 million viewers</strong> on Ormax, which puts it at number three. It was reported to be JioHotstar&apos;s most-watched non-franchise fiction series, and it started a wide conversation about consent in marriage.
          </p>

          <h2>Honourable Mentions</h2>
          <ul>
            <li>
              <strong>Musafir Cafe (Netflix):</strong> Filmfare #4, Ormax #7. A romantic drama with Vikrant Massey, Mahima Makwana and Vedika Pinto, released 24 July.
            </li>
            <li>
              <strong>Matka King (Prime Video):</strong> Filmfare #5, Ormax #9. A 1960s Mumbai crime drama by Nagraj Manjule with Vijay Varma, inspired by gambling kingpin Ratan Khatri.
            </li>
            <li>
              <strong>Waiting Hai (Prime Video):</strong> Ormax #4. A comedy-crime series built around Tatkal railway tickets.
            </li>
            <li>
              <strong>Kohrra Season 2 (Netflix) and Aspirants Season 3 (Prime Video):</strong> Both on Hollywood Reporter India&apos;s list, but neither is in Ormax&apos;s top 10.
            </li>
          </ul>

          <h2>What the Comparison Shows</h2>
          <ul>
            <li>
              <strong>Real stories are winning:</strong> Almost every show in the top 10 is based on a real event, institution or social issue.
            </li>
            <li>
              <strong>No franchises at the top:</strong> For the first time in recent years, new stories beat sequels on Ormax&apos;s chart.
            </li>
            <li>
              <strong>Critics and viewers don&apos;t always agree:</strong> <strong>Pritam and Pedro</strong> is number one with viewers but is on neither editorial list.
            </li>
          </ul>

          <h2>Final Word</h2>
          <p>
            Our list and Filmfare&apos;s agree on the top three. They differ on the last two, where viewers&apos; choices <strong>Pritam and Pedro</strong> and <strong>Chiraiya</strong> take the places of <strong>Musafir Cafe</strong> and <strong>Matka King</strong>.
          </p>
          <p className="text-xs font-mono text-[var(--mist)]">
            Sources: Filmfare, Ormax Media (via Business Today), Hollywood Reporter India, Prime Video, India TV, Koimoi, Bollywood Hungama, Outlook India, THR India reviews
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
              Related Web Series &amp; OTT Stories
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
                  href="/student-of-the-year-after-dark-review"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Student of the Year: After Dark Review – Shanaya Kapoor’s Dark Campus Thriller Gets Mixed Reactions
                </Link>
              </li>
              <li>
                <Link
                  href="/maharani-season-5-release-date-january-2027"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Maharani Season 5 Release Date: Huma Qureshi’s Political Drama May Return in January 2027
                </Link>
              </li>
              <li>
                <Link
                  href="/iifa-2026-winners-list"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → IIFA 2026 Winners List: Dhurandhar Wins 12 Awards, The Ba***ds of Bollywood Named Best Series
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
            "Best Web Series 2026",
            "Made in India A Titan Story",
            "Taskaree",
            "Operation Safed Sagar",
            "Pritam and Pedro",
            "Chiraiya",
            "Ormax",
            "Filmfare",
            "IFFI 2026",
            "OTT News",
            "Prime Video",
            "Netflix",
            "JioHotstar",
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
