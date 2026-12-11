import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Did Shah Rukh Khan Attend Rinku Singh's Wedding? Full Story",
  description:
    "SRK was spotted at the airport, but reports say he missed Rinku Singh's wedding. Read the 2023 promise, who attended and the unfollow buzz.",
  keywords: [
    "Shah Rukh Khan Rinku Singh wedding",
    "Shah Rukh Khan missed Rinku Singh wedding",
    "Rinku Singh unfollow Virat Kohli",
    "Rinku Singh unfollow Shah Rukh Khan",
    "Rinku Singh wedding guests",
    "SRK promise Rinku Singh",
    "Shah Rukh Khan",
    "Rinku Singh",
    "Priya Saroj",
    "Rinku Singh wedding",
    "Virat Kohli",
    "Rohit Sharma",
    "KKR",
    "Bollywood news",
    "Celebrity weddings",
    "IPL",
  ],
  alternates: {
    canonical: "/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
  },
  openGraph: {
    title: "Did Shah Rukh Khan Attend Rinku Singh's Wedding? Full Story | Buzz Originals",
    description:
      "SRK was spotted at the airport, but reports say he missed Rinku Singh's wedding. Read the 2023 promise, who attended and the unfollow buzz.",
    url: "https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg",
        width: 1024,
        height: 576,
        alt: "Did Shah Rukh Khan Attend Rinku Singh's Wedding? Full Story",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Did Shah Rukh Khan Attend Rinku Singh's Wedding? Full Story",
    description:
      "SRK was spotted at the airport, but reports say he missed Rinku Singh's wedding. Read the 2023 promise, who attended and the unfollow buzz.",
    images: ["/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg"],
  },
};

export default function SrkGauriLucknowRinkuWeddingPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Shah Rukh Khan Skips Rinku Singh's Wedding Despite 2023 Promise, Reports Say",
    description:
      "SRK was spotted at the airport, but reports say he missed Rinku Singh's wedding. Read the 2023 promise, who attended and the unfollow buzz.",
    image: [
      "https://www.buzzoriginals.com/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg",
    ],
    datePublished: "2026-12-04T06:06:00Z",
    dateModified: "2026-12-07T07:20:00Z",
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
        "https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
    },
    keywords: [
      "Shah Rukh Khan Rinku Singh wedding",
      "Shah Rukh Khan missed Rinku Singh wedding",
      "Rinku Singh unfollow Virat Kohli",
      "Rinku Singh unfollow Shah Rukh Khan",
      "Rinku Singh wedding guests",
      "SRK promise Rinku Singh",
      "KKR",
      "Bollywood news",
      "Celebrity weddings",
      "IPL",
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
        name: "Did SRK Attend Rinku Singh's Wedding?",
        item:
          "https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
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
          <span className="text-[var(--lime)]">Did SRK Attend Rinku Singh&apos;s Wedding?</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; NEWS</span>
          <span className="badge pink">Wedding Update</span>
          <span className="badge">Shah Rukh Khan</span>
          <span className="badge">Rinku Singh Wedding</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Shah Rukh Khan Skips Rinku Singh&apos;s Wedding Despite 2023 Promise, Reports Say
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <span>
            Updated <time dateTime="2026-12-07">December 7, 2026</time> (Published December 4, 2026)
          </span>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; NEWS</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg"
            alt="Did Shah Rukh Khan Attend Rinku Singh's Wedding? Full Story"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Shah Rukh Khan was spotted at the airport with Gauri Khan ahead of Rinku Singh and Priya Saroj&apos;s December 4 wedding, though later reports say he missed the ceremony. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Did%20Shah%20Rukh%20Khan%20Attend%20Rinku%20Singh%27s%20Wedding%3F%20Full%20Story%20-%20https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Shah%20Rukh%20Khan%20Skips%20Rinku%20Singh%27s%20Wedding%20Despite%202023%20Promise%2C%20Reports%20Say&url=https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding"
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
              <strong>Two-Phase Reports:</strong> Early reports said SRK and Gauri Khan had travelled to Lucknow. Later reports say SRK was not at the wedding.
            </li>
            <li>
              <strong>No Official Word:</strong> Neither Shah Rukh Khan nor Rinku Singh has made an official statement about it.
            </li>
            <li>
              <strong>Wedding Date &amp; Venue:</strong> Rinku and Priya Saroj got married on December 4, 2026, at a Ramada hotel in Lucknow.
            </li>
            <li>
              <strong>Unfollow Claim Unconfirmed:</strong> Viral posts claim Rinku unfollowed Virat Kohli, Rohit Sharma and SRK on Instagram. This is not confirmed.
            </li>
            <li>
              <strong>Following List Check:</strong> As of the evening of December 6, the three names did not show in Rinku&apos;s following list.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Shah Rukh Khan</strong> was spotted at the airport on his way to the celebrations, and fans were sure he would keep his word. But later reports say the actor did not show up at{" "}
            <strong>Rinku Singh</strong> and <strong>Priya Saroj</strong>&apos;s wedding. Now a second rumour is adding fuel: that Rinku has unfollowed SRK,{" "}
            <strong>Virat Kohli</strong> and <strong>Rohit Sharma</strong> on Instagram. Here is what we know, and what is still unconfirmed.
          </p>

          <h2>Did Shah Rukh Khan Attend the Wedding?</h2>
          <p>
            The story went through two phases.
          </p>
          <p>
            <strong>Before the wedding:</strong> Several outlets said SRK and <strong>Gauri Khan</strong> travelled to Lucknow. Video from the airport spread fast. Reports said SRK wore a white T-shirt with a blue-grey bomber jacket, and Gauri wore jeans with a white blazer. His manager <strong>Pooja Dadlani</strong> was also said to be with them.
          </p>
          <p>
            <strong>After the wedding:</strong> Khelnow, ITDC India e-Press and Navbharat Live reported that he did not come to the ceremony. Neither SRK nor Rinku had confirmed his presence. No reason for his absence has been given.
          </p>

          <h2>The 2023 Promise</h2>
          <p>
            The promise goes back to <strong>IPL 2023</strong>, when Rinku hit five sixes in a row in the last over of a match for KKR. Soon after, SRK called him and made a promise. As India.com reports it:
          </p>
          <blockquote>
            &ldquo;I will dance at your wedding.&rdquo;
          </blockquote>
          <p>
            That is why fans took the airport video so seriously, and why his absence became a talking point.
          </p>

          <h2>The Unfollow Rumour: What We Know</h2>
          <p>
            After the wedding, social media posts claimed Rinku had unfollowed Virat Kohli, Rohit Sharma and Shah Rukh Khan. Fans linked it to the three not attending.
          </p>
          <ul>
            <li>
              The three names did not show in Rinku&apos;s following list on the evening of December 6.
            </li>
            <li>
              Nobody can say whether he unfollowed them recently or never followed them at all.
            </li>
            <li>
              Rinku has not commented. Until he does, this is only a social media rumour.
            </li>
          </ul>

          <h2>Who Was at the Wedding</h2>
          <p>
            Rinku and Priya Saroj married in front of around 2,000 guests. These cricketers were reported at the celebration:
          </p>
          <ul>
            <li>Kuldeep Yadav</li>
            <li>Yuzvendra Chahal</li>
            <li>Bhuvneshwar Kumar</li>
            <li>Suresh Raina</li>
            <li>Venkatesh Iyer</li>
            <li>Piyush Chawla</li>
            <li>RP Singh</li>
            <li>Mohammad Kaif</li>
            <li>Sameer Rizvi, Anukul Roy, Praveen Kumar and Shivam Mavi</li>
          </ul>
          <p>
            Virat Kohli and Rohit Sharma were also not seen at the wedding, per Navbharat Live. PM Narendra Modi, Rahul Gandhi and UP Chief Minister Yogi Adityanath were reportedly invited. We have not confirmed their attendance.
          </p>
          <p>
            KKR&apos;s official pages also wished Rinku a happy married life. He has played for the team since 2018.
          </p>

          <h2>Wedding Details</h2>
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
                    Date
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    December 4, 2026
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    City
                  </td>
                  <td style={{ padding: "12px 16px" }}>Lucknow, Uttar Pradesh</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Venue
                  </td>
                  <td style={{ padding: "12px 16px" }}>Ramada hotel, Lucknow-Kanpur Road</td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Guests
                  </td>
                  <td style={{ padding: "12px 16px" }}>Around 2,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>The Sangeet Moment Fans Loved</h2>
          <p>
            At the sangeet, Rinku copied SRK&apos;s famous arms-wide-open pose and offered Priya a flower. Fans loved it. It also made SRK&apos;s absence feel even more noticeable.
          </p>

          <h2>Supporting Context</h2>
          <p>
            SRK also did not attend Rinku and Priya&apos;s engagement. Earlier reports said he could not come because of film commitments. Rinku has often spoken about how much Shah Rukh supports him, which is why this story is getting so much attention.
          </p>
          <p>
            Stay tuned to <strong>Buzz OG</strong> for more Bollywood news, celebrity scoops and wedding updates.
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
              Related Bollywood &amp; News Stories on Buzz Originals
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
                  href="/3-idiots-2-not-shelved-source-denies-reports"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Is 3 Idiots 2 Really Shelved? Here Is What We Know
                </Link>
              </li>
              <li>
                <Link
                  href="/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating
                </Link>
              </li>
              <li>
                <Link
                  href="/king-first-song-tu-mil-jaaye-shah-rukh-khan-deepika-padukone"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → King First Song ‘Tu Mil Jaaye’ Is Out: SRK and Deepika Light Up His 61st Birthday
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
            "Shah Rukh Khan",
            "Rinku Singh",
            "Priya Saroj",
            "Rinku Singh wedding",
            "Virat Kohli",
            "Rohit Sharma",
            "KKR",
            "Bollywood news",
            "Celebrity weddings",
            "IPL",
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
