import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Eetha Review: Shraddha Kapoor's Film Divides Critics",
  description:
    "Eetha review roundup: Shraddha Kapoor leads a Lavani drama, but critics are split. Read the story, music, cast, ratings and the family row here.",
  keywords: [
    "Eetha movie review",
    "Eetha review",
    "Eetha Shraddha Kapoor",
    "Eetha story",
    "Eetha cast",
    "Eetha good or bad",
    "Eetha release date",
    "Eetha controversy",
    "Vithabai Narayangaonkar",
    "Laxman Utekar new film",
    "Eetha vs Maatrubhumi",
    "Eetha",
    "Shraddha Kapoor",
    "Laxman Utekar",
    "Eetha Review",
    "Bollywood News",
    "Movie Review",
    "Lavani",
    "Maddock Films",
    "Randeep Hooda",
  ],
  alternates: {
    canonical: "/eetha-movie-review-shraddha-kapoor",
  },
  openGraph: {
    title: "Eetha Review: Shraddha Kapoor's Film Divides Critics | Buzz Originals",
    description:
      "Eetha review roundup: Shraddha Kapoor leads a Lavani drama, but critics are split. Read the story, music, cast, ratings and the family row here.",
    url: "https://www.buzzoriginals.com/eetha-movie-review-shraddha-kapoor",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/eetha-movie-review-shraddha-kapoor.jpg",
        width: 1024,
        height: 576,
        alt: "Eetha Movie Review — Shraddha Kapoor Leads Laxman Utekar's Lavani Drama",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eetha Review: Shraddha Kapoor's Film Divides Critics",
    description:
      "Eetha review roundup: Shraddha Kapoor leads a Lavani drama, but critics are split. Read the story, music, cast, ratings and the family row here.",
    images: ["/images/eetha-movie-review-shraddha-kapoor.jpg"],
  },
};

export default function EethaMovieReviewPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Eetha Movie Review: Shraddha Kapoor Impresses, But Critics Say the Film Is Too Loud",
    description:
      "Eetha review roundup: Shraddha Kapoor leads a Lavani drama, but critics are split. Read the story, music, cast, ratings and the family row here.",
    image: [
      "https://www.buzzoriginals.com/images/eetha-movie-review-shraddha-kapoor.jpg",
    ],
    datePublished: "2026-12-04T06:54:00Z",
    dateModified: "2026-12-04T06:54:00Z",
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
      "@id": "https://www.buzzoriginals.com/eetha-movie-review-shraddha-kapoor",
    },
    keywords: [
      "Eetha movie review",
      "Eetha review",
      "Shraddha Kapoor",
      "Laxman Utekar",
      "Vithabai Narayangaonkar",
      "Randeep Hooda",
      "Maddock Films",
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
        name: "Movies",
        item: "https://www.buzzoriginals.com/movies",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Eetha Movie Review",
        item: "https://www.buzzoriginals.com/eetha-movie-review-shraddha-kapoor",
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

      <Header activeNav="Movies" />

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
          <Link href="/movies" className="hover:text-[var(--lime)] transition-colors">
            Movies
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Eetha Movie Review</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ MOVIE REVIEW</span>
          <span className="badge pink">Critics Split</span>
          <span className="badge">Shraddha Kapoor</span>
          <span className="badge">Bollywood &amp; Movies</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Eetha Movie Review: Shraddha Kapoor Impresses, But Critics Say the Film Is Too Loud
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-04">December 4, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; MOVIE REVIEW</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/eetha-movie-review-shraddha-kapoor.jpg"
            alt="Eetha Movie Review — Shraddha Kapoor as Lavani and Tamasha Artist"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Shraddha Kapoor leads Laxman Utekar&apos;s Eetha, which released in cinemas on December 4, 2026 alongside Maatrubhumi. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Eetha%20Movie%20Review%3A%20Shraddha%20Kapoor%27s%20Film%20Divides%20Critics%20-%20https://www.buzzoriginals.com/eetha-movie-review-shraddha-kapoor"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Eetha%20Movie%20Review%3A%20Shraddha%20Kapoor%20Impresses%2C%20But%20Critics%20Say%20the%20Film%20Is%20Too%20Loud&url=https://www.buzzoriginals.com/eetha-movie-review-shraddha-kapoor"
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
              <strong>Theatrical Release:</strong> Eetha was released on 4 December 2026 and is directed by Laxman Utekar of Chhaava fame.
            </li>
            <li>
              <strong>Lead Role:</strong> Shraddha Kapoor plays a Dalit folk artist who rises in a Tamasha troupe.
            </li>
            <li>
              <strong>Split Critic Verdict:</strong> Critics are divided — one review gave it 4.5 stars, while The Hollywood Reporter India called it loud and shallow.
            </li>
            <li>
              <strong>Music &amp; Effort Praised:</strong> Most reviewers praise Ajay-Atul&apos;s music and Kapoor&apos;s hard work.
            </li>
            <li>
              <strong>Family Legal Row:</strong> Vithabai&apos;s family has asked the CBFC and the I&amp;B Ministry to act on how she is shown.
            </li>
            <li>
              <strong>Box Office Clash:</strong> It is clashing at the box office with Salman Khan&apos;s Maatrubhumi.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Shraddha Kapoor</strong> is back on the big screen after two years, and{" "}
            <em>Eetha</em> is finally in cinemas from <strong>4 December 2026</strong>. The film is based on the life of Marathi Tamasha and Lavani legend{" "}
            <strong>Vithabai Bhau Mang Narayangaonkar</strong>. Early reviews are split. Some call it a grand musical. Others say the film shouts too much and feels too little.
          </p>
          <p>
            Here is a simple breakdown of what critics are saying, what the film is about, and why it was in the news even before release.
          </p>

          <h2>What Is Eetha About?</h2>
          <p>
            The film follows <strong>Eetha</strong>, played by Shraddha Kapoor. She grows up poor and faces caste and gender bias. She joins a Tamasha troupe, becomes a star performer and then faces betrayal. The story covers about four decades of her life.
          </p>
          <p>
            The makers say it is inspired by <strong>Vithabai Narayangaonkar</strong>, one of Maharashtra&apos;s best-known Lavani and Tamasha artists. In the film, the name is changed to <strong>Vithabai Bhau Gavkar</strong>. The story is written by Kshitij Patwardhan. It is produced by Dinesh Vijan, Laxman Utekar and Karishma Sharma under Maddock Films and Kathputli Creations.
          </p>

          <h2>Cast and Crew</h2>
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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Role</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Details</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Lead
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    Shraddha Kapoor
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Also starring
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Randeep Hooda, Mohammed Zeeshan Ayyub, Siddharth Jadhav, Ishtiyak Khan and Anant Joshi
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Director
                  </td>
                  <td style={{ padding: "12px 16px" }}>Laxman Utekar</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Music
                  </td>
                  <td style={{ padding: "12px 16px" }}>Ajay-Atul, with Shreya Ghoshal singing</td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Runtime
                  </td>
                  <td style={{ padding: "12px 16px" }}>172 minutes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>What Critics Are Saying</h2>
          <p>
            <strong>The Hollywood Reporter India</strong> was the harshest. Critic Rahul Desai said the idea is right for today, as it puts a woman at the centre of a period drama. But he felt the filmmaking is too aggressive. In his view, almost every scene is staged as a big emotional moment, so the feelings stop landing. He also felt the second half is weak because the revenge track is wrapped up in a quick montage. He called Kapoor&apos;s work hard-working, but said it was not the right fit. He liked Siddharth Jadhav and found Mohammed Zeeshan Ayyub better than the role allowed.
          </p>
          <p>
            <strong>Koimoi</strong> was far more positive, though only after the first 15 minutes. Writer Trishha Gaur said she was hooked by the sound design, music and colours. She felt Kapoor looked confident and natural on screen. She also said it was too early for a final verdict.
          </p>
          <p>
            A <strong>Prokerala</strong> review gave the film <strong>4.5 stars</strong> and called it a celebration of Lavani, courage and art.
          </p>
          <p>
            So the real split is this. Some viewers love the scale and music. Others feel the film hammers every emotion too hard.
          </p>

          <h2>Shraddha Kapoor&apos;s Performance</h2>
          <p>
            Almost every review agrees on one thing: Kapoor puts in the effort. Fans were also curious about her dance work. Outlook India reported that she suffered a muscle injury while shooting the Lavani scenes. Utekar said earlier that the team did a one-week workshop to understand the{" "}
            <strong>&ldquo;aadaye and nazakat&rdquo;</strong> of the art form.
          </p>
          <p>
            This is her first big-screen release since <em>Stree 2</em>, so the pressure on her is high.
          </p>

          <h2>Music and Lavani</h2>
          <p>
            Music is the heart of the film. <strong>Ajay-Atul</strong> have composed the songs, and <strong>Shreya Ghoshal</strong> is one of the voices. Even the critic who disliked the film&apos;s style pointed out that the sound and music work very hard in nearly every scene. The song <em>Sindoor Se</em> has also been in the news for another reason, which is explained below.
          </p>

          <h2>The Legal Row Around Eetha</h2>
          <p>
            The film&apos;s release came with some trouble. Vithabai Narayangaonkar&apos;s family has raised objections, as reported by The Hollywood Reporter India, citing India Today.
          </p>
          <ul>
            <li>
              The family, through advocate Nikhil Kamble, sent a legal notice to the makers on <strong>26 November</strong>.
            </li>
            <li>
              They say the makers refused a pre-release screening on <strong>27 November</strong>.
            </li>
            <li>
              They pointed out that the June teaser said <em>&ldquo;Based on Incredible True Events&rdquo;</em>, while the 30 October trailer said <em>&ldquo;Inspired by Incredible True Events&rdquo;</em>.
            </li>
            <li>
              They objected to a promotional line using a casteist slur. They also objected to the dialogue <em>&ldquo;Soch rahi is baar izzat kama lu&rdquo;</em>.
            </li>
            <li>
              They also object to the song <em>Sindoor Se</em>, which shows Eetha in intimate scenes with a merchant, played by <strong>Randeep Hooda</strong>. The family says no such relationship existed.
            </li>
            <li>
              According to the family, the CBFC cleared the film with a <strong>U/A 16+ certificate</strong> on 27 November. On <strong>30 November</strong>, they approached the I&amp;B Ministry, asking it to review or suspend the certificate.
            </li>
            <li>
              They are also demanding that the flagged content be removed and that a disclaimer be added saying the film does not show Vithabai&apos;s real life. At the time of writing, these are the family&apos;s claims. As such, there is no detailed reply from the makers.
            </li>
          </ul>

          <h2>Box Office Clash</h2>
          <p>
            <em>Eetha</em> is releasing on the same day as Salman Khan&apos;s{" "}
            <Link href="/maatrubhumi-trailer-release-date-salman-khan" className="text-[var(--lime)] underline">
              <em>Maatrubhumi</em>
            </Link>
            . Utekar has said that healthy competition is good and that both films can do well. Booking reports have also put the two films head to head.
          </p>

          <h2>Final Verdict</h2>
          <p>
            <em>Eetha</em> has a strong subject, big music and a lead actor who clearly worked hard. Whether it works for you depends on how you feel about loud, dramatic filmmaking. If you enjoy grand musicals, it may be worth a watch on the big screen. If you want a quieter, deeper story, the early critics suggest you may be disappointed.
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
              Related Eetha, Bollywood &amp; Movie Stories on Buzz Originals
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
                  href="/shraddha-kapoor-reacts-eetha-trailer-criticism"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Shraddha Kapoor Reacts to Eetha Trailer Criticism
                </Link>
              </li>
              <li>
                <Link
                  href="/eetha-trailer-shraddha-kapoor-vithabai-narayangaonkar"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Eetha Trailer Out: Shraddha Kapoor Becomes Tamasha Queen Vithabai Narayangaonkar
                </Link>
              </li>
              <li>
                <Link
                  href="/maatrubhumi-trailer-release-date-salman-khan"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Maatrubhumi Trailer Gets CBFC Nod: Salman Khan Fans, Get Ready
                </Link>
              </li>
              <li>
                <Link
                  href="/bhansali-productions-gangubai-post-eetha-trailer-backlash"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Bhansali Productions Shares Gangubai Kathiawadi Post Amid Eetha Trailer Debate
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
            "Eetha",
            "ShraddhaKapoor",
            "LaxmanUtekar",
            "EethaReview",
            "BollywoodNews",
            "MovieReview",
            "VithabaiNarayangaonkar",
            "Lavani",
            "MaddockFilms",
            "RandeepHooda",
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
