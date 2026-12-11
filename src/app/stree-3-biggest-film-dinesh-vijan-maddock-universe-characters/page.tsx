import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Stree 3 Will Be the Biggest Film Yet, Says Dinesh Vijan",
  description:
    "Dinesh Vijan says Stree 3 will be the franchise's biggest film, with Maddock universe characters uniting. Script is ready. Here's what we know so far.",
  keywords: [
    "Stree 3",
    "Stree 3 release date",
    "Dinesh Vijan",
    "Stree 3 update",
    "Maddock Horror Comedy Universe",
    "MHCU",
    "Rajkummar Rao Shraddha Kapoor",
    "Stree 3 cast",
    "Amar Kaushik",
    "Stree 3 script",
    "Stree 3 biggest film",
    "Maddock Films",
    "Bollywood News",
    "Shraddha Kapoor",
    "Rajkummar Rao",
    "Horror Comedy",
    "Upcoming Bollywood Movies",
    "Stree 2",
  ],
  alternates: {
    canonical: "/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
  },
  openGraph: {
    title: "Stree 3 Will Be the Biggest Film Yet, Says Dinesh Vijan | Buzz Originals",
    description:
      "Dinesh Vijan says Stree 3 will be the franchise's biggest film, with Maddock universe characters uniting. Script is ready. Here's what we know so far.",
    url: "https://www.buzzoriginals.com/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters.jpg",
        width: 1024,
        height: 576,
        alt: "Stree 3 Will Be the Biggest Film Yet, Says Dinesh Vijan — Rajkummar Rao, Shraddha Kapoor, Pankaj Tripathi, Aparshakti Khurana and Abhishek Banerjee",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stree 3 Will Be the Biggest Film Yet, Says Dinesh Vijan",
    description:
      "Dinesh Vijan says Stree 3 will be the franchise's biggest film, with Maddock universe characters uniting. Script is ready. Here's what we know so far.",
    images: [
      "/images/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters.jpg",
    ],
  },
};

export default function Stree3BiggestFilmDineshVijanPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Stree 3 Will Be the Biggest Film in the Franchise, Promises Dinesh Vijan",
    description:
      "Dinesh Vijan says Stree 3 will be the franchise's biggest film, with Maddock universe characters uniting. Script is ready. Here's what we know so far.",
    image: [
      "https://www.buzzoriginals.com/images/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters.jpg",
    ],
    datePublished: "2026-12-08T05:58:00Z",
    dateModified: "2026-12-08T05:58:00Z",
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
        "https://www.buzzoriginals.com/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
    },
    keywords: [
      "Stree 3",
      "Stree 3 release date",
      "Dinesh Vijan",
      "Stree 3 update",
      "Maddock Horror Comedy Universe",
      "MHCU",
      "Rajkummar Rao Shraddha Kapoor",
      "Stree 3 cast",
      "Amar Kaushik",
      "Stree 3 script",
      "Stree 3 biggest film",
      "Maddock Films",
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
        name: "Stree 3 Update",
        item:
          "https://www.buzzoriginals.com/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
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
          <Link href="/movies" className="hover:text-[var(--lime)] transition-colors">
            Movies
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Stree 3 Update</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; MOVIES</span>
          <span className="badge pink">MHCU Crossover</span>
          <span className="badge">Stree 3</span>
          <span className="badge">Dinesh Vijan</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Stree 3 Will Be the Biggest Film in the Franchise, Promises Dinesh Vijan
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-08">December 8, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; MOVIES</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters.jpg"
            alt="Stree 3 Will Be the Biggest Film Yet, Says Dinesh Vijan — Rajkummar Rao, Shraddha Kapoor, Pankaj Tripathi, Aparshakti Khurana and Abhishek Banerjee"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Dinesh Vijan confirmed at Agenda AajTak 2026 that the Stree 3 script is complete and teased a big Maddock Horror Comedy Universe reunion. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Stree%203%20Will%20Be%20the%20Biggest%20Film%20Yet%2C%20Says%20Dinesh%20Vijan%20-%20https://www.buzzoriginals.com/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Stree%203%20Will%20Be%20the%20Biggest%20Film%20in%20the%20Franchise%2C%20Promises%20Dinesh%20Vijan&url=https://www.buzzoriginals.com/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters"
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
              <strong>Script Complete:</strong> Dinesh Vijan confirmed that the writing of <strong>Stree 3</strong> is finished.
            </li>
            <li>
              <strong>Biggest Scale Yet:</strong> He said it will probably be the biggest film in the <strong>Stree</strong> franchise.
            </li>
            <li>
              <strong>Universe Crossover:</strong> Characters from the <strong>Maddock Horror Comedy Universe (MHCU)</strong> are set to come together in the film.
            </li>
            <li>
              <strong>Release Window Unclear:</strong> The release date is not fully clear. Reports differ between late 2027 and 2028.
            </li>
            <li>
              <strong>Expected Leads:</strong> <strong>Rajkummar Rao</strong> and <strong>Shraddha Kapoor</strong> are expected to return.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            Good news for fans waiting on the next <strong>Stree</strong> film. Producer <strong>Dinesh Vijan</strong> says the script for <strong>Stree 3</strong> is ready. He also says the film will be bigger than anything <strong>Maddock Films</strong> has made in its horror-comedy world so far. And there is one more thing: he hinted that characters from the earlier films will share the screen this time.
          </p>

          <h2>What Dinesh Vijan Said</h2>
          <p>
            Vijan spoke about <strong>Stree 3</strong> at Agenda AajTak 2026. He said the team has completed the script and wants to make this part bigger than the ones before it.
          </p>
          <p>
            When it came to the wait, he asked fans to be patient, because a film of this size needs time. In his words:
          </p>
          <blockquote>
            &ldquo;It will probably be the biggest film in the franchise, so we will need that much time.&rdquo;
          </blockquote>
          <p>
            The bigger hint was about the crossover. Vijan said:
          </p>
          <blockquote>
            &ldquo;Iss bar Stree 3 mein sab milege&rdquo;
          </blockquote>
          <p>
            In simple words, he means that this time, everyone from the universe will meet in <strong>Stree 3</strong>.
          </p>

          <h2>Why Is the Film Taking Time?</h2>
          <p>
            There are two reasons that came out of his talk.
          </p>
          <p>
            First, the makers want people to miss the characters before they return. The <strong>Stree</strong> films also keep reaching audiences on TV and OTT after their theatre run, so the franchise stays in conversation even in the gap years.
          </p>
          <p>
            Second, director <strong>Amar Kaushik</strong> is busy with another project. Reports say Vijan indicated that work on <strong>Stree 3</strong> will move ahead once Kaushik finishes it. Kaushik has directed <strong>Stree</strong>, <strong>Bhediya</strong> and <strong>Stree 2</strong>, so the team clearly wants him on this one.
          </p>

          <h2>When Will Stree 3 Release?</h2>
          <p>
            This part is a little confusing right now.
          </p>
          <ul>
            <li>
              In January 2025, Maddock announced <strong>August 13, 2027</strong> as the release date.
            </li>
            <li>
              In October 2026, at FICCI Frames, Vijan reportedly said the film will come in <strong>2028</strong> and that shooting could begin towards the end of 2027.
            </li>
            <li>
              Reports from this week&apos;s talk are not fully the same. One says <strong>December 2027</strong>, while others say <strong>2028</strong>.
            </li>
          </ul>
          <p>
            So no date is locked yet. The old August 2027 date no longer looks likely. We will update this post once Maddock shares an official date.
          </p>

          <h2>Who Is Coming Back?</h2>
          <p>
            <strong>Rajkummar Rao</strong> and <strong>Shraddha Kapoor</strong> are expected to return as the lead pair. The first <strong>Stree</strong> also had <strong>Pankaj Tripathi</strong>, <strong>Aparshakti Khurana</strong> and <strong>Abhishek Banerjee</strong>, who became a big part of the franchise&apos;s charm.
          </p>
          <p>
            On the crossover side, one report names <strong>Akshay Kumar</strong>, <strong>Ayushmann Khurana</strong> and <strong>Varun Dhawan</strong> as part of the ensemble. Maddock has not shared an official cast list, so treat these names as unconfirmed for now.
          </p>

          <h2>Supporting Context: How the Maddock Universe Got Here</h2>
          <p>
            The Maddock Horror Comedy Universe began with <strong>Stree</strong> in 2018. Since then, it has grown one film at a time:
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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Film</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Release Date</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Stree
                  </td>
                  <td style={{ padding: "12px 16px" }}>August 31, 2018</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Bhediya
                  </td>
                  <td style={{ padding: "12px 16px" }}>November 25, 2022</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Munjya
                  </td>
                  <td style={{ padding: "12px 16px" }}>June 7, 2024</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Stree 2
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    August 15, 2024
                  </td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Thamma
                  </td>
                  <td style={{ padding: "12px 16px" }}>October 21, 2025</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Stree 2</strong> was a huge hit. It reportedly earned over ₹875 crore worldwide and became the highest-grossing Hindi film of 2024. That success is a big reason fans now expect <strong>Stree 3</strong> to go even bigger.
          </p>
          <p>
            <strong>Thamma</strong> also matters here. It carried cameos from the earlier films, which makes it the link joining all of them.
          </p>
          <p>
            Vijan has often described the universe like a family. Speaking earlier, he said:
          </p>
          <blockquote>
            &ldquo;I&apos;m from a joint family. We love a big family atmosphere.&rdquo;
          </blockquote>
          <p>
            When Maddock announced its future slate in January 2025, Vijan also said:
          </p>
          <blockquote>
            &ldquo;Our mission at Maddock has always been to innovate and entertain.&rdquo;
          </blockquote>
          <p>
            That slate included a big crossover film called <strong>Pehla Mahayudh</strong>, which is meant to bring characters from across the universe together.
          </p>

          <h2>One More Thing From the Same Talk</h2>
          <p>
            Vijan also spoke about Shraddha Kapoor&apos;s recent film <strong>Eetha</strong>. He recalled that she watched it in a Delhi theatre at Connaught Place, which shows how closely the team follows audience reactions.
          </p>
          <p>
            Stay tuned to <strong>Buzz OG</strong> for official Maddock Films casting news, MHCU updates and Bollywood release dates.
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
              Related Bollywood &amp; Movies Stories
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
                  href="/shraddha-kapoor-teary-eetha-theatre-visit-fans"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Shraddha Kapoor Gets Teary-Eyed at Eetha Screening, Thanks Fans for Their Love
                </Link>
              </li>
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
                  href="/3-idiots-2-not-shelved-source-denies-reports"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Is 3 Idiots 2 Really Shelved? Here Is What We Know
                </Link>
              </li>
              <li>
                <Link
                  href="/the-vvaan-2-announced-ektaa-kapoor-chhath"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → The Vvaan 2 Is Official: Ektaa Kapoor Announces Sequel on Chhath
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
            "Stree 3",
            "Dinesh Vijan",
            "Maddock Films",
            "MHCU",
            "Bollywood News",
            "Shraddha Kapoor",
            "Rajkummar Rao",
            "Horror Comedy",
            "Upcoming Bollywood Movies",
            "Stree 2",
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
