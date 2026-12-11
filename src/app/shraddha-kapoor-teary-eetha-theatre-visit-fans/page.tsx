import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shraddha Kapoor Cries at Eetha Theatre Visit, Thanks Fans",
  description:
    "Shraddha Kapoor got teary during a surprise Eetha theatre visit and thanked fans. Read what she said, box office update and Siddhanth's reaction.",
  keywords: [
    "Shraddha Kapoor Eetha",
    "Eetha theatre visit",
    "Shraddha Kapoor emotional video",
    "Eetha box office collection",
    "Eetha movie",
    "Vithabai Narayangaonkar",
    "Shraddha Kapoor cries",
    "Siddhanth Kapoor Eetha",
    "Eetha vs Maatrubhumi",
    "Shraddha Kapoor",
    "Eetha",
    "Eetha Box Office",
    "Bollywood News",
    "Laxman Utekar",
    "Randeep Hooda",
    "Siddhanth Kapoor",
    "Maatrubhumi",
    "Lavani",
    "Maddock Films",
  ],
  alternates: {
    canonical: "/shraddha-kapoor-teary-eetha-theatre-visit-fans",
  },
  openGraph: {
    title: "Shraddha Kapoor Cries at Eetha Theatre Visit, Thanks Fans | Buzz Originals",
    description:
      "Shraddha Kapoor got teary during a surprise Eetha theatre visit and thanked fans. Read what she said, box office update and Siddhanth's reaction.",
    url: "https://www.buzzoriginals.com/shraddha-kapoor-teary-eetha-theatre-visit-fans",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/shraddha-kapoor-teary-eetha-theatre-visit-fans.jpg",
        width: 1024,
        height: 576,
        alt: "Shraddha Kapoor Gets Teary-Eyed at Eetha Screening, Thanks Fans for Their Love",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shraddha Kapoor Cries at Eetha Theatre Visit, Thanks Fans",
    description:
      "Shraddha Kapoor got teary during a surprise Eetha theatre visit and thanked fans. Read what she said, box office update and Siddhanth's reaction.",
    images: ["/images/shraddha-kapoor-teary-eetha-theatre-visit-fans.jpg"],
  },
};

export default function ShraddhaKapoorTearyEethaTheatreVisitPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Shraddha Kapoor Gets Teary-Eyed at Eetha Screening, Thanks Fans for Their Love",
    description:
      "Shraddha Kapoor got teary during a surprise Eetha theatre visit and thanked fans. Read what she said, box office update and Siddhanth's reaction.",
    image: [
      "https://www.buzzoriginals.com/images/shraddha-kapoor-teary-eetha-theatre-visit-fans.jpg",
    ],
    datePublished: "2026-12-07T08:06:00Z",
    dateModified: "2026-12-07T08:06:00Z",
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
        "https://www.buzzoriginals.com/shraddha-kapoor-teary-eetha-theatre-visit-fans",
    },
    keywords: [
      "Shraddha Kapoor Eetha",
      "Eetha theatre visit",
      "Shraddha Kapoor emotional video",
      "Eetha box office collection",
      "Eetha movie",
      "Vithabai Narayangaonkar",
      "Shraddha Kapoor cries",
      "Siddhanth Kapoor Eetha",
      "Eetha vs Maatrubhumi",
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
        name: "Shraddha Kapoor Eetha Theatre Visit",
        item:
          "https://www.buzzoriginals.com/shraddha-kapoor-teary-eetha-theatre-visit-fans",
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
          <span className="text-[var(--lime)]">Shraddha Kapoor Eetha Visit</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; BOX OFFICE</span>
          <span className="badge pink">Theatre Reaction</span>
          <span className="badge">Shraddha Kapoor</span>
          <span className="badge">Eetha</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Shraddha Kapoor Gets Teary-Eyed at Eetha Screening, Thanks Fans for Their Love
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-07">December 7, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; BOX OFFICE</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/shraddha-kapoor-teary-eetha-theatre-visit-fans.jpg"
            alt="Shraddha Kapoor Gets Teary-Eyed at Eetha Screening, Thanks Fans for Their Love"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Shraddha Kapoor as Vithabai Narayangaonkar in Eetha. Fans welcomed her with loud cheers during surprise theatre visits in Mumbai and Thane. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Shraddha%20Kapoor%20Cries%20at%20Eetha%20Theatre%20Visit%2C%20Thanks%20Fans%20-%20https://www.buzzoriginals.com/shraddha-kapoor-teary-eetha-theatre-visit-fans"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Shraddha%20Kapoor%20Gets%20Teary-Eyed%20at%20Eetha%20Screening%2C%20Thanks%20Fans%20for%20Their%20Love&url=https://www.buzzoriginals.com/shraddha-kapoor-teary-eetha-theatre-visit-fans"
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
              <strong>Emotional Mumbai Surprise:</strong> Shraddha Kapoor made a surprise visit to a Mumbai cinema hall during a screening of <strong>Eetha</strong> and cried as fans cheered for her.
            </li>
            <li>
              <strong>Candid Fan Moment:</strong> A fan told her his mom cried a lot during the film, and Shraddha answered with a laugh.
            </li>
            <li>
              <strong>Box Office Clash:</strong> <strong>Eetha</strong> was released on December 4, the same day as Salman Khan&apos;s <strong>Maatrubhumi</strong>.
            </li>
            <li>
              <strong>Biopic Role:</strong> The film is directed by <strong>Laxman Utekar</strong>. Shraddha plays <strong>Vithabai Narayangaonkar</strong>, a well-known Lavani and Tamasha artist.
            </li>
            <li>
              <strong>Opening Weekend Estimate:</strong> Early trackers put the India net opening weekend at roughly ₹23 to ₹29 crore (details below).
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            A video of <strong>Shraddha Kapoor</strong> getting emotional inside a cinema hall in Mumbai is spreading fast online, showing the actor moved to tears as real audiences cheered her performance in <strong>Eetha</strong>.
          </p>

          <h2>What Happened at the Theatre?</h2>
          <p>
            A video of Shraddha Kapoor at a cinema in Mumbai is going around online. She walked in without warning while <strong>Eetha</strong> was playing, and the audience gave her a loud, warm welcome. She was seen wiping her eyes and finding it hard to speak, as fans praised her work.
          </p>
          <p>
            One fan from the crowd told her that his mother had cried a lot while watching the film. Shraddha laughed through her tears and said:
          </p>
          <blockquote>
            &ldquo;Aapko is avatar mein mil gayi hoon main.&rdquo;
          </blockquote>
          <p>
            It was a light moment in the middle of an emotional one, and fans loved it.
          </p>

          <h2>Was This Her First Theatre Visit for Eetha?</h2>
          <p>
            No, on Saturday evening, December 5, she also surprised audiences at a theatre in Thane. The crowd there cheered and clapped, and she looked overwhelmed by the love. One fan reportedly called <strong>Eetha</strong> a film that can win a National Award, a line that spread fast on social media.
          </p>

          <h2>What Did Shraddha Say to Fans?</h2>
          <p>
            Even before the theatre visits, she had posted a thank-you video on Instagram. In it she said:
          </p>
          <blockquote>
            &ldquo;I am feeling overwhelmed by the response I have received for Eetha.&rdquo;
          </blockquote>
          <p>
            She also said she was &ldquo;addicted&rdquo; to all the love she was getting. She added that she was watching fan videos, and that she planned to visit theatres. That promise is exactly what the surprise visits delivered.
          </p>

          <h2>Siddhanth Kapoor&apos;s Emotional Reaction</h2>
          <p>
            Shraddha&apos;s brother was also in tears. In a viral clip from the screening, <strong>Siddhanth Kapoor</strong> hugs her and breaks down, while co-star <strong>Randeep Hooda</strong> cheers in the background. He later wrote on Instagram:
          </p>
          <blockquote>
            &ldquo;Take a bow Queen.&rdquo;
          </blockquote>
          <p>
            This is not the first time he has shown such emotion. When the <strong>Eetha</strong> teaser came out, he wrote that he had tears of gratitude.
          </p>

          <h2>Supporting Context: What Is Eetha About?</h2>
          <p>
            <strong>Eetha</strong> is a biographical musical drama. It is based on the life of <strong>Vithabai Bhau Mang Narayangaonkar</strong>, one of the biggest names in Maharashtrian Tamasha and Lavani folk theatre. <strong>Laxman Utekar</strong>, who made <strong>Chhaava</strong>, directed it, and Dinesh Vijan&apos;s <strong>Maddock Films</strong> produced it.
          </p>
          <p>
            A few more facts that help you understand the story:
          </p>
          <ul>
            <li>
              Vithabai was born in Pandharpur and started performing as a child. She earned the title &ldquo;Tamasha Samradni&rdquo;, which means Empress of Tamasha.
            </li>
            <li>
              She was honoured by the President of India in 1957 and again in 1990.
            </li>
            <li>
              <strong>Randeep Hooda</strong> plays her husband, Anna Sawant Merchant.
            </li>
            <li>
              The teaser showed Shraddha with a nine-month baby bump, preparing to give birth backstage and then going back on stage soon after.
            </li>
            <li>
              Before release, Shraddha also visited the Pandharpur Vitthal-Rukmini temple as part of the promotions.
            </li>
          </ul>

          <h2>How Hard Was the Role?</h2>
          <p>
            Very hard, going by what she has shared. She has said she started from scratch to play Vithabai. She also revealed that she suffered a muscle tear while shooting the Lavani dance scenes, and the shoot had to pause for a while. That helps explain why the audience reaction hit her so hard.
          </p>

          <h2>Eetha Box Office: How Is the Film Doing?</h2>
          <p>
            Numbers differ a little from one tracker to another, and weekend figures are still early estimates. Here is what major outlets reported for India net collection:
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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Day</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>India Net Estimate</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 1 (Friday)
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    About ₹6.15 crore (some reports slightly lower; Outlook called it Shraddha&apos;s lowest opening in nine years)
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 2 (Saturday)
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    About ₹9.75 crore (clear jump)
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Day 3 (Sunday)
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    ₹7.89 crore (early reports) to ₹13 crore (Sacnilk) / ₹12.80 crore (Bollywood Hungama)
                  </td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    3-Day Weekend Total
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    ₹28.90 crore (Sacnilk) / ₹28.09 crore (Bollywood Hungama)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            On the clash with Salman Khan&apos;s film: the two films were very close on day one, with <strong>Maatrubhumi</strong> slightly ahead. By day three, Outlook reported that <strong>Eetha</strong> had moved ahead.
          </p>

          <h2>What Are Critics Saying?</h2>
          <p>
            Reviews so far lean positive but not over the top. Free Press Journal gave it 3 stars, and India TV also gave 3 out of 5. Audience response, going by the theatre videos, looks stronger than the numbers on the opening day suggested.
          </p>

          <h2>Why This Moment Matters</h2>
          <p>
            <strong>Eetha</strong> is a solo-lead film for Shraddha, and the pressure on it is high. Seeing an actor cry in front of real audiences, instead of at a planned press event, is what makes this clip so shareable. Fans are not only watching the film, but they are also connecting with the actor behind it. If word of mouth keeps growing, the coming weekdays will show how long the film can hold on.
          </p>
          <p>
            Stay tuned to <strong>Buzz OG</strong> for more Bollywood news, box office updates and theatre reactions.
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
              Related Eetha &amp; Bollywood Stories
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
                  href="/eetha-movie-review-shraddha-kapoor"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Eetha Movie Review: Shraddha Kapoor Impresses, But Critics Say the Film Is Too Loud
                </Link>
              </li>
              <li>
                <Link
                  href="/maatrubhumi-review-cast-plot-release-details"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Maatrubhumi Review: Cast, Plot, Budget, Release Details and Early Reactions
                </Link>
              </li>
              <li>
                <Link
                  href="/shraddha-kapoor-reacts-eetha-trailer-criticism"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Shraddha Kapoor Reacts to Eetha Trailer Criticism: What She Said About Playing Vithabai
                </Link>
              </li>
              <li>
                <Link
                  href="/3-idiots-2-not-shelved-source-denies-reports"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Is 3 Idiots 2 Really Shelved? Here Is What We Know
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
            "Shraddha Kapoor",
            "Eetha",
            "Eetha Box Office",
            "Bollywood News",
            "Laxman Utekar",
            "Randeep Hooda",
            "Siddhanth Kapoor",
            "Maatrubhumi",
            "Lavani",
            "Maddock Films",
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
