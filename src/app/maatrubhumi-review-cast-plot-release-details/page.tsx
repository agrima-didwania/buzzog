import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Maatrubhumi Review: Cast, Plot, Budget & Release Details",
  description:
    "Salman Khan's Maatrubhumi is out in theatres. Read the cast, plot, budget, CBFC rating, early reactions and the box office clash with Eetha.",
  keywords: [
    "Maatrubhumi review",
    "Maatrubhumi cast",
    "Maatrubhumi plot",
    "Maatrubhumi release date",
    "Maatrubhumi box office",
    "Salman Khan new movie",
    "Maatrubhumi vs Eetha",
    "Maatrubhumi budget",
    "Battle of Galwan movie",
    "Salman Khan Chitrangda Singh",
    "Maatrubhumi story",
    "Maatrubhumi",
    "Salman Khan",
    "Chitrangda Singh",
    "Apoorva Lakhia",
    "Bollywood News",
    "Movie Review",
    "Galwan Valley",
    "Eetha",
    "Box Office",
    "Bollywood Movies December 2026",
  ],
  alternates: {
    canonical: "/maatrubhumi-review-cast-plot-release-details",
  },
  openGraph: {
    title: "Maatrubhumi Review: Cast, Plot, Budget & Release Details | Buzz Originals",
    description:
      "Salman Khan's Maatrubhumi is out in theatres. Read the cast, plot, budget, CBFC rating, early reactions and the box office clash with Eetha.",
    url: "https://www.buzzoriginals.com/maatrubhumi-review-cast-plot-release-details",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/maatrubhumi-review-cast-plot-release-details.jpg",
        width: 1024,
        height: 576,
        alt: "Maatrubhumi Review — Salman Khan as Colonel Bikkumalla Santosh Babu",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maatrubhumi Review: Cast, Plot, Budget & Release Details",
    description:
      "Salman Khan's Maatrubhumi is out in theatres. Read the cast, plot, budget, CBFC rating, early reactions and the box office clash with Eetha.",
    images: ["/images/maatrubhumi-review-cast-plot-release-details.jpg"],
  },
};

export default function MaatrubhumiReviewPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Maatrubhumi Review: Cast, Plot, Budget, Release Details and Early Reactions",
    description:
      "Salman Khan's Maatrubhumi is out in theatres. Read the cast, plot, budget, CBFC rating, early reactions and the box office clash with Eetha.",
    image: [
      "https://www.buzzoriginals.com/images/maatrubhumi-review-cast-plot-release-details.jpg",
    ],
    datePublished: "2026-12-04T07:39:00Z",
    dateModified: "2026-12-04T07:39:00Z",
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
        "https://www.buzzoriginals.com/maatrubhumi-review-cast-plot-release-details",
    },
    keywords: [
      "Maatrubhumi review",
      "Maatrubhumi cast",
      "Salman Khan",
      "Chitrangda Singh",
      "Apoorva Lakhia",
      "Galwan Valley",
      "Eetha",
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
        name: "Maatrubhumi Review",
        item: "https://www.buzzoriginals.com/maatrubhumi-review-cast-plot-release-details",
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
          <span className="text-[var(--lime)]">Maatrubhumi Review</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ MOVIE REVIEW</span>
          <span className="badge pink">In Theatres Now</span>
          <span className="badge">Salman Khan</span>
          <span className="badge">Bollywood &amp; Movies</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Maatrubhumi Review: Cast, Plot, Budget, Release Details and Early Reactions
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
            src="/images/maatrubhumi-review-cast-plot-release-details.jpg"
            alt="Maatrubhumi Review — Salman Khan as Colonel Bikkumalla Santosh Babu in War Drama"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Salman Khan plays Colonel Bikkumalla Santosh Babu in Apoorva Lakhia&apos;s Maatrubhumi: May War Rest in Peace, in cinemas from December 4. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Maatrubhumi%20Review%3A%20Cast%2C%20Plot%2C%20Budget%20%26%20Release%20Details%20-%20https://www.buzzoriginals.com/maatrubhumi-review-cast-plot-release-details"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Maatrubhumi%20Review%3A%20Cast%2C%20Plot%2C%20Budget%2C%20Release%20Details%20and%20Early%20Reactions&url=https://www.buzzoriginals.com/maatrubhumi-review-cast-plot-release-details"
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
              <strong>Theatrical Release:</strong> Salman Khan&apos;s Maatrubhumi: May War Rest in Peace was released in theatres on December 4, 2026.
            </li>
            <li>
              <strong>Real-Life Inspiration:</strong> It is based on the June 2020 Galwan Valley clash between Indian and Chinese troops.
            </li>
            <li>
              <strong>Lead Cast:</strong> Salman plays Colonel Bikkumalla Santosh Babu. Chitrangda Singh plays the lead opposite him.
            </li>
            <li>
              <strong>Director &amp; Budget:</strong> The film is directed by Apoorva Lakhia and reportedly cost about Rs 125 crore.
            </li>
            <li>
              <strong>Box Office Clash:</strong> It clashes at the box office with Shraddha Kapoor&apos;s{" "}
              <Link href="/eetha-movie-review-shraddha-kapoor" className="text-[var(--lime)] underline">
                Eetha
              </Link>
              .
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Salman Khan&apos;s</strong> new film <strong>Maatrubhumi</strong> is finally in cinemas. The release came after months of delays, a title change and a lot of noise online. If you are planning to watch it this weekend, here is everything you should know first.
          </p>

          <h2>What is Maatrubhumi about?</h2>
          <p>
            <strong>Maatrubhumi</strong> is based on the real clash between Indian and Chinese soldiers in the Galwan Valley, eastern Ladakh, in June 2020. Salman plays <strong>Colonel Bikkumalla Santosh Babu</strong>, the officer who led the Indian troops that night.
          </p>
          <p>
            The film does not only show the fight. It also looks at the soldiers, their families, what they gave up, and what the conflict cost them as people.
          </p>
          <p>
            The film was first called <strong>Battle of Galwan</strong>. The makers changed the name to <strong>Maatrubhumi: May War Rest in Peace</strong> on March 16, 2026.
          </p>

          <h2>Maatrubhumi cast and crew</h2>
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
                    Lead Actor
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    Salman Khan as Colonel Bikkumalla Santosh Babu
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Female Lead
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Chitrangda Singh (her first film with Salman, seen as a big comeback)
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Supporting Cast
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Abhilash Chaudhary, Zeyn Shaw, Ankur Bhatia, Tenzin Bodh, Heera Sohal and Vipin Bhardwaj
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Director
                  </td>
                  <td style={{ padding: "12px 16px" }}>Apoorva Lakhia</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Distribution
                  </td>
                  <td style={{ padding: "12px 16px" }}>Jio Studios (all-India release)</td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Reported Budget
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    About Rs 125 crore
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Why was the release delayed?</h2>
          <p>
            This is the part many fans lost track of, so here is a quick timeline:
          </p>
          <ul>
            <li>
              The film was first set for <strong>April 17, 2026</strong>, but it did not release.
            </li>
            <li>
              Reports said the makers reshot parts of the film after objections from the Ministry of Defence.
            </li>
            <li>
              The title was changed in March. Even after that, the film waited a long time for CBFC clearance.
            </li>
            <li>
              A few reports said it might skip theatres and go straight to OTT. Reports at the time said the makers were committed to a theatrical release, and that is what happened.
            </li>
            <li>
              In late November, a report said the film got a <strong>U/A 16+ certificate</strong> with no cuts and no disclaimers.
            </li>
            <li>
              The <strong>December 4</strong> date was then locked, and Salman confirmed it would not change.
            </li>
          </ul>

          <h2>What are the early reactions?</h2>
          <p>
            The first reaction came from filmmaker <strong>Subhash Ghai</strong>. He watched a rough cut with Salman, Chitrangda, Apoorva Lakhia and several industry names, including Kabir Khan, Sooraj Barjatya, Riteish Deshmukh, David Dhawan and producer Siddharth Roy Kapur. Ghai posted on X that it was{" "}
            <strong>&ldquo;a must-watch film.&rdquo;</strong>
          </p>
          <p>
            A source close to the film also spoke about Salman&apos;s work:
          </p>
          <blockquote>
            &ldquo;It is Salman Khan at his finest.&rdquo;
          </blockquote>
          <p>
            The source compared his role to his earlier emotional films <strong>Bajrangi Bhaijaan</strong> and <strong>Sultan</strong>.
          </p>
          <p>
            <em>
              Keep in mind that these are comments from people close to the film, not from regular audiences or critics. Real opinions will start coming in over the opening weekend.
            </em>
          </p>

          <h2>Maatrubhumi vs Eetha: box office clash</h2>
          <p>
            Salman is not getting a solo release. Shraddha Kapoor&apos;s{" "}
            <Link href="/eetha-movie-review-shraddha-kapoor" className="text-[var(--lime)] underline">
              Eetha
            </Link>{" "}
            also opened on December 4, so screens and audiences are being split.
          </p>
          <ul>
            <li>
              Trade analyst Ramesh Bala expected <strong>Maatrubhumi</strong> to earn <strong>Rs 8 to 12 crore</strong> on day one. He said the weekend could reach <strong>Rs 24 to 36 crore</strong> if word of mouth is good. He expected <strong>Eetha</strong> to open at Rs 5 to 8 crore.
            </li>
            <li>
              Advance booking reports said the film sold over <strong>1.43 lakh tickets</strong> for day one, close to <strong>Rs 3 crore net</strong> before opening.
            </li>
            <li>
              Some reports said <strong>Eetha</strong> was giving it tough competition in pre-sales.
            </li>
            <li>
              Even with the clash, Salman publicly wished the <strong>Eetha</strong> team all the best. These numbers are estimates and trade predictions. Official collections will come after the weekend.
            </li>
          </ul>

          <h2>Should you watch it?</h2>
          <p>
            If you like emotional war dramas and Salman&apos;s serious side, this one is worth a look in theatres. If you are expecting a typical masala Salman film, go in with a different mindset. By all accounts, this is a story about soldiers and their families, not a pure action film.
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
              Related Maatrubhumi, Bollywood &amp; Movie Stories on Buzz Originals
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
                  href="/eetha-movie-review-shraddha-kapoor"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Eetha Movie Review: Shraddha Kapoor Impresses, But Critics Say the Film Is Too Loud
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
                  href="/salman-khan-teri-sexy-beauty-maatrubhumi-song"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Salman Khan’s ‘Teri Sexy Beauty’ Song From Maatrubhumi Sparks Fan Buzz
                </Link>
              </li>
              <li>
                <Link
                  href="/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Shah Rukh Khan Skips Rinku Singh&apos;s Wedding Despite 2023 Promise, Reports Say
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
            "Maatrubhumi",
            "SalmanKhan",
            "ChitrangdaSingh",
            "ApoorvaLakhia",
            "BollywoodNews",
            "MovieReview",
            "GalwanValley",
            "Eetha",
            "BoxOffice",
            "BollywoodMoviesDecember2026",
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
