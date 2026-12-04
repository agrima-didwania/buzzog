import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SRK and Gauri Khan Reach Lucknow for Rinku Singh's Wedding",
  description:
    "Shah Rukh Khan and Gauri Khan landed in Lucknow for Rinku Singh and Priya Saroj's wedding. Read the IPL promise, guest list and more.",
  keywords: [
    "Shah Rukh Khan Rinku Singh wedding",
    "Shah Rukh Khan Gauri Khan Lucknow",
    "Rinku Singh Priya Saroj wedding",
    "Rinku Singh wedding guest list",
    "Shah Rukh Khan IPL promise",
    "Rinku Singh wedding venue",
    "SRK dance promise",
    "Shah Rukh Khan",
    "Gauri Khan",
    "Rinku Singh",
    "Priya Saroj",
    "Rinku Singh wedding",
    "Lucknow",
    "KKR",
    "Bollywood news",
    "Celebrity weddings",
    "IPL",
  ],
  alternates: {
    canonical: "/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
  },
  openGraph: {
    title: "SRK and Gauri Khan Reach Lucknow for Rinku Singh's Wedding | Buzz Originals",
    description:
      "Shah Rukh Khan and Gauri Khan landed in Lucknow for Rinku Singh and Priya Saroj's wedding. Read the IPL promise, guest list and more.",
    url: "https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg",
        width: 1024,
        height: 576,
        alt: "SRK and Gauri Khan Reach Lucknow for Rinku Singh and Priya Saroj's Wedding",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "SRK and Gauri Khan Reach Lucknow for Rinku Singh's Wedding",
    description:
      "Shah Rukh Khan and Gauri Khan landed in Lucknow for Rinku Singh and Priya Saroj's wedding. Read the IPL promise, guest list and more.",
    images: ["/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg"],
  },
};

export default function SrkGauriLucknowRinkuWeddingPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Shah Rukh Khan and Gauri Khan Reach Lucknow to Bless Rinku Singh and Priya Saroj",
    description:
      "Shah Rukh Khan and Gauri Khan landed in Lucknow for Rinku Singh and Priya Saroj's wedding. Read the IPL promise, guest list and more.",
    image: [
      "https://www.buzzoriginals.com/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg",
    ],
    datePublished: "2026-12-04T06:06:00Z",
    dateModified: "2026-12-04T06:06:00Z",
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
        url: "https://www.buzzoriginals.com/images/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
    },
    keywords: [
      "Shah Rukh Khan Rinku Singh wedding",
      "Shah Rukh Khan Gauri Khan Lucknow",
      "Rinku Singh Priya Saroj wedding",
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
        name: "SRK & Gauri Khan at Rinku Singh Wedding",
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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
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
          <span className="text-[var(--lime)]">SRK &amp; Gauri Khan at Rinku Singh Wedding</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; NEWS</span>
          <span className="badge pink">Lucknow Arrival</span>
          <span className="badge">Shah Rukh Khan</span>
          <span className="badge">Rinku Singh Wedding</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Shah Rukh Khan and Gauri Khan Reach Lucknow to Bless Rinku Singh and Priya Saroj
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-04">December 4, 2026</time>
          <span>◆</span>
          <span>3 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; NEWS</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg"
            alt="Shah Rukh Khan and Gauri Khan Reach Lucknow for Rinku Singh and Priya Saroj's Wedding"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Shah Rukh Khan and Gauri Khan landed in Lucknow ahead of Rinku Singh and Priya Saroj&apos;s December 4 wedding celebrations. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=SRK%20and%20Gauri%20Khan%20Reach%20Lucknow%20for%20Rinku%20Singh's%20Wedding%20-%20https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Shah%20Rukh%20Khan%20and%20Gauri%20Khan%20Reach%20Lucknow%20for%20Rinku%20Singh%20and%20Priya%20Saroj's%20Wedding&url=https://www.buzzoriginals.com/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding"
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
              <strong>Lucknow Arrival:</strong> Shah Rukh Khan and Gauri Khan reached Lucknow for Rinku Singh and Priya Saroj&apos;s wedding celebrations.
            </li>
            <li>
              <strong>Wedding Venue &amp; Date:</strong> The wedding is on December 4, 2026, at a Ramada hotel on the Lucknow-Kanpur Road.
            </li>
            <li>
              <strong>KKR Connection:</strong> SRK co-owns Kolkata Knight Riders (KKR), Rinku&apos;s IPL team.
            </li>
            <li>
              <strong>The 2023 Promise:</strong> He had promised Rinku in 2023 that he would attend the wedding and dance.
            </li>
            <li>
              <strong>2,000-Guest Celebration:</strong> Around 2,000 guests from politics, cricket and Bollywood are expected.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Shah Rukh Khan</strong> has kept his word. The superstar landed in <strong>Lucknow</strong> with his wife{" "}
            <strong>Gauri Khan</strong> to join the wedding celebrations of cricketer <strong>Rinku Singh</strong> and Samajwadi Party MP{" "}
            <strong>Priya Saroj</strong>. Their airport look went viral within minutes, and fans of both Bollywood and cricket are talking about it.
          </p>

          <h2>What Happened at the Airport</h2>
          <p>
            Shah Rukh and Gauri were seen arriving in Lucknow, and videos of them quickly spread online. SRK wore a white T-shirt, a blue-grey bomber jacket and trousers. Gauri kept it simple in blue jeans and a white blazer.
          </p>
          <p>
            Reports say his manager <strong>Pooja Dadlani</strong> and his security team travelled with them. Fans on social media were thrilled that the actor made it.
          </p>

          <h2>The Promise Behind This Visit</h2>
          <p>
            This trip is about more than a wedding invite. It goes back to <strong>IPL 2023</strong>, when Rinku hit five sixes in a row in the last over to win a match for KKR. Soon after, Shah Rukh called him and made a promise. Rinku later shared it, and India.com carries the line as:
          </p>
          <blockquote>
            &ldquo;I will dance in your wedding.&rdquo;
          </blockquote>
          <p>
            Now, nearly three years later, he has turned up for it.
          </p>

          <h2>Why Rinku and SRK Share a Special Bond</h2>
          <ul>
            <li>
              KKR picked Rinku in <strong>2018</strong>, and he has been with the franchise since then.
            </li>
            <li>
              Rinku has often spoken about the support and guidance he gets from Shah Rukh.
            </li>
            <li>
              SRK is both the team owner and a mentor figure for him, which is why his presence means so much to Rinku.
            </li>
          </ul>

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
                    Expected guests
                  </td>
                  <td style={{ padding: "12px 16px" }}>Around 2,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Who Else Is on the Guest List</h2>
          <p>
            Reports say these names were invited. Not all of them are confirmed to attend:
          </p>
          <ul>
            <li>Prime Minister Narendra Modi (Rinku invited him in person)</li>
            <li>Rahul Gandhi</li>
            <li>UP Chief Minister Yogi Adityanath</li>
            <li>Suresh Raina, Kuldeep Yadav and Bhuvneshwar Kumar</li>
            <li>Gautam Gambhir</li>
            <li>Actor Vikrant Massey</li>
            <li>Bhojpuri singer Samar Singh</li>
          </ul>

          <h2>Pre-Wedding Moments Fans Loved</h2>
          <ul>
            <li>
              <strong>Mehendi and haldi:</strong> Functions began in the last days of November, and videos of both went viral.
            </li>
            <li>
              <strong>Priya&apos;s haldi:</strong> She reportedly left her haldi ceremony midway to attend Parliament, which shows how busy her schedule was.
            </li>
            <li>
              <strong>Sangeet:</strong> Rinku recreated Shah Rukh&apos;s famous arms-wide-open pose and proposed to Priya with a flower. Fans loved the SRK tribute.
            </li>
          </ul>

          <h2>Supporting Context</h2>
          <p>
            Shah Rukh was also invited to Rinku and Priya&apos;s engagement but could not come because of film commitments. That made this visit more important to fans, and the 2023 promise made it even bigger.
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
                  href="/kabhi-khushi-kabhie-gham-re-release-date"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Kabhi Khushi Kabhie Gham Returns to Theatres on December 11 for Its 25th Anniversary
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
                  href="/tedhi-hain-par-meri-hain-shooting-wrap"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Tedhi Hain Par Meri Hain: Jitendra Kumar and Mahvash Finish Shooting Their Romantic Comedy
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
            "ShahRukhKhan",
            "GauriKhan",
            "RinkuSingh",
            "PriyaSaroj",
            "RinkuSinghWedding",
            "Lucknow",
            "KKR",
            "BollywoodNews",
            "CelebrityWeddings",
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
