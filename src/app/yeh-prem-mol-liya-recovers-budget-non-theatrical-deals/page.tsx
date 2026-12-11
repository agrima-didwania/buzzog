import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Yeh Prem Mol Liya Recovers ₹61 Cr Budget Before Release",
  description:
    "Ayushmann Khurrana's Yeh Prem Mol Liya earned about ₹70 crore from OTT, music and TV rights, beating its ₹61 crore cost. See the breakup.",
  keywords: [
    "Yeh Prem Mol Liya budget",
    "Yeh Prem Mol Liya non-theatrical rights",
    "Yeh Prem Mol Liya OTT rights",
    "Yeh Prem Mol Liya box office collection",
    "Yeh Prem Mol Liya hit or flop",
    "Ayushmann Khurrana new movie",
    "Sharvari Wagh movie",
    "Yeh Prem Mol Liya Prime Video",
    "Yeh Prem Mol Liya music rights",
    "Yeh Prem Mol Liya",
    "Ayushmann Khurrana",
    "Sharvari Wagh",
    "Sooraj Barjatya",
    "Bollywood News",
    "Box Office",
    "OTT Rights",
    "Himesh Reshammiya",
  ],
  alternates: {
    canonical: "/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
  },
  openGraph: {
    title: "Yeh Prem Mol Liya Recovers ₹61 Cr Budget Before Release | Buzz Originals",
    description:
      "Ayushmann Khurrana's Yeh Prem Mol Liya earned about ₹70 crore from OTT, music and TV rights, beating its ₹61 crore cost. See the breakup.",
    url: "https://www.buzzoriginals.com/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals.jpg",
        width: 1024,
        height: 576,
        alt: "Yeh Prem Mol Liya Recovers ₹61 Cr Budget Before Release — Ayushmann Khurrana and Sharvari Wagh",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yeh Prem Mol Liya Recovers ₹61 Cr Budget Before Release",
    description:
      "Ayushmann Khurrana's Yeh Prem Mol Liya earned about ₹70 crore from OTT, music and TV rights, beating its ₹61 crore cost. See the breakup.",
    images: ["/images/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals.jpg"],
  },
};

export default function YehPremMolLiyaBudgetPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: "Yeh Prem Mol Liya Earns Back Its Full Budget Before Release: Here's How",
    description:
      "Ayushmann Khurrana's Yeh Prem Mol Liya earned about ₹70 crore from OTT, music and TV rights, beating its ₹61 crore cost. See the breakup.",
    image: [
      "https://www.buzzoriginals.com/images/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals.jpg",
    ],
    datePublished: "2026-12-03T07:55:00Z",
    dateModified: "2026-12-03T07:55:00Z",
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
        "https://www.buzzoriginals.com/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
    },
    keywords: [
      "Yeh Prem Mol Liya budget",
      "Yeh Prem Mol Liya non-theatrical rights",
      "Yeh Prem Mol Liya OTT rights",
      "Yeh Prem Mol Liya box office collection",
      "Ayushmann Khurrana",
      "Sharvari Wagh",
      "Sooraj Barjatya",
      "Bollywood News",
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
        name: "Bollywood",
        item: "https://www.buzzoriginals.com/bollywood",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Yeh Prem Mol Liya Budget Recovery",
        item: "https://www.buzzoriginals.com/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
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

      <Header activeNav="Bollywood" />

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
          <Link href="/bollywood" className="hover:text-[var(--lime)] transition-colors">
            Bollywood
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Yeh Prem Mol Liya Budget Recovery</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD BOX OFFICE</span>
          <span className="badge pink">115% Budget Recovered</span>
          <span className="badge">Yeh Prem Mol Liya</span>
          <span className="badge">Ayushmann Khurrana</span>
          <span className="badge">Sharvari Wagh</span>
          <span className="badge">Sooraj Barjatya</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Yeh Prem Mol Liya Earns Back Its Full Budget Before Release: Here&apos;s How
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-03">December 3, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; BOX OFFICE</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals.jpg"
            alt="Yeh Prem Mol Liya Recovers ₹61 Cr Budget Before Release — Ayushmann Khurrana, Sharvari Wagh and Non-Theatrical Rights Breakup"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Ayushmann Khurrana and Sharvari Wagh starrer Yeh Prem Mol Liya covered its ₹61 crore cost with ₹70 crore in OTT, music, and satellite deals. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Yeh%20Prem%20Mol%20Liya%20Recovers%20Budget%20Before%20Release%20-%20https://www.buzzoriginals.com/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Yeh%20Prem%20Mol%20Liya%20Earns%20Back%20Its%20Full%20Budget%20Before%20Release&url=https://www.buzzoriginals.com/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals"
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
              <strong>Total Cost Around ₹61 Crore:</strong> That is about ₹54 crore for making the film and ₹7 crore for prints and advertising (P&amp;A).
            </li>
            <li>
              <strong>₹70 Crore Non-Theatrical Deals:</strong> Amazon bought the streaming rights for ₹40 crore, while HR Music and Zee TV paid ₹15 crore each for music and satellite rights.
            </li>
            <li>
              <strong>Pre-Release Surplus:</strong> Total rights money is about ₹70 crore, roughly ₹9 crore more than the total cost.
            </li>
            <li>
              <strong>115% Budget Recovered:</strong> That means the film has recovered about 115% of its budget before counting theatre earnings.
            </li>
            <li>
              <strong>5-Day Theatre Run:</strong> In theatres, the film earned about ₹18 crore net in India in five days.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Ayushmann Khurrana</strong> and <strong>Sharvari&apos;s</strong>{" "}
            <em>Yeh Prem Mol Liya</em> is seeing a slow start at the box office. But the money side looks calm. Reports say the makers sold three rights deals for about{" "}
            <strong>₹70 crore</strong>, which is more than the film&apos;s total cost.
          </p>

          <h2>How Much Did the Film Cost?</h2>
          <p>
            A source close to the film puts the making cost at about <strong>₹54 crore</strong>. Add around <strong>₹7 crore</strong> for prints and ads, and the total reaches <strong>₹61 crore</strong>.
          </p>
          <p>
            Trade analyst Rohit Jaiswal gave a very close number to Filmibeat:
          </p>
          <blockquote>
            &ldquo;The film has a budget of Rs 60 crore, including P&amp;A.&rdquo;
          </blockquote>
          <p>
            So the overall cost of the project is about <strong>₹60–61 crore</strong>.
          </p>

          <h2>Who Paid How Much?</h2>
          <p>
            Here is the full breakup of the non-theatrical rights deals that put the film in the green before day one:
          </p>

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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Rights</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Buyer</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    OTT (streaming)
                  </td>
                  <td style={{ padding: "12px 16px" }}>Amazon Prime Video</td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    ₹40 crore
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Music
                  </td>
                  <td style={{ padding: "12px 16px" }}>HR Music (Himesh Reshammiya&apos;s label)</td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    ₹15 crore
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Satellite (TV)
                  </td>
                  <td style={{ padding: "12px 16px" }}>Zee TV</td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    ₹15 crore
                  </td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Total
                  </td>
                  <td style={{ padding: "12px 16px" }}>—</td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    ₹70 crore
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>The Simple Math</h2>
          <ul>
            <li>
              <strong>Rights money:</strong> ₹70 crore
            </li>
            <li>
              <strong>Total cost:</strong> ₹61 crore
            </li>
            <li>
              <strong>Extra:</strong> ₹9 crore
            </li>
          </ul>
          <p>
            So the producers have their money back even if cinema earnings stay low. Whatever the film earns in theatres now adds to that extra.
          </p>

          <h2>Why Rights Deals Matter So Much</h2>
          <p>
            Not every film becomes a big box office hit. But a film can still stay safe if streaming, music and TV buyers pay well before release. Here, those three deals did most of the work. For producers, this is a big relief.
          </p>
          <p>
            <em>Note: These numbers come from industry sources. The makers have not shared an official statement.</em>
          </p>

          <h2>Box Office So Far</h2>
          <p>
            The theatre run has been mixed. Here is the India net collection, as reported by Sacnilk:
          </p>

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
                    background: "rgba(255, 0, 128, 0.08)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                  }}
                >
                  <th style={{ padding: "12px 16px", color: "var(--magenta)" }}>Day</th>
                  <th style={{ padding: "12px 16px", color: "var(--magenta)" }}>Collection</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 1 (Friday)
                  </td>
                  <td style={{ padding: "12px 16px" }}>₹3.75 crore</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 2 (Saturday)
                  </td>
                  <td style={{ padding: "12px 16px" }}>₹5.25 crore</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 3 (Sunday)
                  </td>
                  <td style={{ padding: "12px 16px" }}>₹5.65 crore</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 4 (Monday)
                  </td>
                  <td style={{ padding: "12px 16px" }}>₹1.70 crore</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 5 (Tuesday)
                  </td>
                  <td style={{ padding: "12px 16px" }}>₹1.90 crore</td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Total
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    ₹18.25 crore
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            The worldwide gross after five days is <strong>₹33.48 crore</strong>. Monday saw a sharp <strong>69.9% drop</strong> from Sunday. The film is also facing competition from <em>Gunmaaster G9</em> and <em>Ramayana: Rise of a Legend</em>. Some trade reports call the run weak. The rights money is what keeps the film financially safe. Numbers differ slightly between outlets, so small changes are normal.
          </p>

          <h2>The Music Helped Too</h2>
          <p>
            The film is directed by <strong>Sooraj R. Barjatya</strong>, with music by <strong>Himesh Reshammiya</strong>. Himesh says the first five songs together crossed <strong>1 billion views</strong> across platforms. He is also planning a collector&apos;s edition of the music on vinyl. That strong music buzz is a big reason the music rights sold for <strong>₹15 crore</strong>.
          </p>

          <h2>When Will It Come on OTT?</h2>
          <p>
            <strong>Prime Video</strong> holds the streaming rights. The makers have not announced a date. Reports expect it <strong>45–60 days</strong> after the theatre release. That would put it around <strong>mid-January to late January 2027</strong>.
          </p>

          <h2>Final Words</h2>
          <p>
            <em>Yeh Prem Mol Liya</em> shows how much pre-release deals can protect a film. Theatre numbers may rise or fall, but the producers have already covered their cost. Stay tuned to <strong>Buzz OG</strong> for more Bollywood updates.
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
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                color: "var(--lime)",
                marginBottom: "16px",
                fontFamily: "var(--font-anton)",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Related Bollywood Stories on Buzz Originals
            </h3>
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
                  href="/the-vvaan-2-announced-ektaa-kapoor-chhath"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → The Vvaan 2 Is Official: Ektaa Kapoor Announces Sequel on Chhath
                </Link>
              </li>
              <li>
                <Link
                  href="/ramayana-advance-booking-73-crore-ranbir-kapoor"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Ramayana Advance Booking: Ranbir Kapoor’s Film Crosses Rs 73.40 Crore Before Release
                </Link>
              </li>
              <li>
                <Link
                  href="/diljit-dosanjh-indore-concert-song-ban-rahat-indori"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Diljit Dosanjh Answers Indore Song Ban With Rahat Indori’s Famous Lines
                </Link>
              </li>
              <li>
                <Link
                  href="/amitabh-bachchan-jalsa-property-dispute"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Amitabh Bachchan’s Jalsa Property Dispute: What Is Going On?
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
            "YehPremMolLiya",
            "AyushmannKhurrana",
            "SharvariWagh",
            "SoorajBarjatya",
            "BollywoodNews",
            "BoxOffice",
            "OTTRights",
            "HimeshReshammiya",
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] text-[var(--paper)] border border-white/[0.08]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
