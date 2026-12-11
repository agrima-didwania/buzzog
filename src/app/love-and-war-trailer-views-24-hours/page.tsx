import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Love and War Trailer Views: 48 Million in 24 Hours",
  description:
    "Love and War trailer got 48.16 million YouTube views in 24 hours and ranks 8th among Bollywood trailers. Check reactions and release date.",
  keywords: [
    "Love and War trailer views",
    "Love and War trailer",
    "Love and War release date",
    "Love and War trailer reaction",
    "Love and War YouTube views",
    "most viewed Bollywood trailers on YouTube",
    "Ranbir Kapoor Alia Bhatt Vicky Kaushal",
    "Sanjay Leela Bhansali new movie",
    "Love and War January 2027",
    "Love and War",
    "Love and War Trailer",
    "Sanjay Leela Bhansali",
    "Ranbir Kapoor",
    "Alia Bhatt",
    "Vicky Kaushal",
    "Bollywood News",
    "Bollywood Trailers",
    "YouTube Trailer Views",
    "Entertainment News",
  ],
  alternates: {
    canonical: "/love-and-war-trailer-views-24-hours",
  },
  openGraph: {
    title: "Love and War Trailer Views: 48 Million in 24 Hours | Buzz Originals",
    description:
      "Love and War trailer got 48.16 million YouTube views in 24 hours and ranks 8th among Bollywood trailers. Check reactions and release date.",
    url: "https://www.buzzoriginals.com/love-and-war-trailer-views-24-hours",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/love-and-war-trailer-views-24-hours.jpg",
        width: 1024,
        height: 576,
        alt: "Love and War Trailer Views: 48 Million in 24 Hours — Ranbir Kapoor, Alia Bhatt and Vicky Kaushal",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Love and War Trailer Views: 48 Million in 24 Hours",
    description:
      "Love and War trailer got 48.16 million YouTube views in 24 hours and ranks 8th among Bollywood trailers. Check reactions and release date.",
    images: ["/images/love-and-war-trailer-views-24-hours.jpg"],
  },
};

export default function LoveAndWarTrailerViewsPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Love and War trailer gets 48 million views in 24 hours, but fans are split",
    description:
      "Love and War trailer got 48.16 million YouTube views in 24 hours and ranks 8th among Bollywood trailers. Check reactions and release date.",
    image: [
      "https://www.buzzoriginals.com/images/love-and-war-trailer-views-24-hours.jpg",
    ],
    datePublished: "2026-12-11T10:42:00Z",
    dateModified: "2026-12-11T10:42:00Z",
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
        "https://www.buzzoriginals.com/love-and-war-trailer-views-24-hours",
    },
    keywords: [
      "Love and War trailer views",
      "Love and War trailer",
      "Love and War release date",
      "Love and War trailer reaction",
      "Love and War YouTube views",
      "most viewed Bollywood trailers on YouTube",
      "Ranbir Kapoor Alia Bhatt Vicky Kaushal",
      "Sanjay Leela Bhansali new movie",
      "Love and War January 2027",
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
        name: "Movies",
        item: "https://www.buzzoriginals.com/movies",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Love and War Trailer Views",
        item:
          "https://www.buzzoriginals.com/love-and-war-trailer-views-24-hours",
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
          <Link href="/movies" className="hover:text-[var(--lime)] transition-colors">
            Movies
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Love and War Trailer Views</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; MOVIES</span>
          <span className="badge pink">48.16M in 24H</span>
          <span className="badge">Love &amp; War</span>
          <span className="badge">Jan 21, 2027</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Love and War trailer gets 48 million views in 24 hours, but fans are split
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-11">December 11, 2026</time>
          <span>◆</span>
          <span>5 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; MOVIES</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/love-and-war-trailer-views-24-hours.jpg"
            alt="Love and War Trailer Views: 48 Million in 24 Hours — Ranbir Kapoor, Alia Bhatt and Vicky Kaushal"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Sanjay Leela Bhansali&apos;s Love &amp; War trailer clocked 48.16 million YouTube views in 24 hours per Koimoi, splitting viewers over the VFX and period look. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Love%20and%20War%20Trailer%20Views%3A%2048%20Million%20in%2024%20Hours%20-%20https://www.buzzoriginals.com/love-and-war-trailer-views-24-hours"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Love%20and%20War%20trailer%20gets%2048%20million%20views%20in%2024%20hours%2C%20but%20fans%20are%20split&url=https://www.buzzoriginals.com/love-and-war-trailer-views-24-hours"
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
              <strong>24-Hour Count:</strong> The <strong>Love and War</strong> trailer crossed 48.16 million YouTube views in 24 hours, according to Koimoi.
            </li>
            <li>
              <strong>Top 10 Entry:</strong> It ranks 8th on the list of most-viewed Bollywood trailers in a day.
            </li>
            <li>
              <strong>Tight Chart Margins:</strong> It is only about 160,000 views ahead of <strong>Sikandar</strong> (48 million) and about 2.74 million short of <strong>Tu Jhoothi Main Makkaar</strong> (50.9 million).
            </li>
            <li>
              <strong>Divided Online Reaction:</strong> Fans liked the lead performances and the old-world look. Many did not like the VFX.
            </li>
            <li>
              <strong>Release Date:</strong> The film releases in theatres on January 21, 2027.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Sanjay Leela Bhansali</strong>&apos;s <strong>Love and War</strong> trailer picked up <strong>48.16 million views</strong> on YouTube in its first 24 hours, going by Koimoi&apos;s tracking. That makes it the eighth most-viewed Bollywood trailer in a single day. The trailer came out on Thursday, December 10, and the reactions since then have been very mixed.
          </p>

          <h2>How the numbers stack up</h2>
          <p>
            Eight spots in a list of Bollywood trailers sounds small, so here is what it means in real terms. <strong>Tu Jhoothi Main Makkaar</strong>, which also stars <strong>Ranbir Kapoor</strong>, sits one place above with 50.9 million views. <strong>Sikandar</strong> is right below with 48 million. <strong>Bhool Bhulaiyaa 3</strong> comes after that with 45.9 million.
          </p>
          <p>
            So <strong>Love and War</strong> got past a Salman Khan film by a very thin margin, and it missed the next spot by a little under 3 million views. A close finish on both sides.
          </p>
          <p>
            One thing to keep in mind: these figures come from Koimoi&apos;s live tracking. We did not find the makers sharing an official first-day number in the coverage we checked, so treat the count as close, not final.
          </p>

          <h2>What the trailer shows</h2>
          <p>
            The trailer runs for around three and a half minutes. It starts with two Indian Air Force fighter pilots, Samar (<strong>Ranbir Kapoor</strong>) and Karam (<strong>Vicky Kaushal</strong>), who are close friends. The story is set in 1971. <strong>Alia Bhatt</strong> plays Rozy, a cabaret performer, and she is the person who ends up between the two men.
          </p>
          <p>
            There is not much dialogue. The trailer relies on music, close-ups of the three leads and big set pieces, with a few lines near the end hinting at how the relationships change. The tagline Bhansali Productions posted with it says:
          </p>
          <blockquote>
            &ldquo;Love has no rules. War has no limits.&rdquo;
          </blockquote>

          <h2>What the director and the cast said at the launch</h2>
          <p>
            The trailer was launched at a multiplex in Mumbai with all three actors and Bhansali on stage. According to Bollywood Hungama, Bhansali told the audience, &ldquo;Put your phones down and clap loudly for these three!&rdquo; Later, he said:
          </p>
          <blockquote>
            &ldquo;Mehboob Khan saab had Raj Kapoor, Dilip Kumar and Nargis. I have Ranbir Kapoor, Vicky Kaushal and Alia Bhatt!&rdquo;
          </blockquote>
          <p>
            ANI reports that he was comparing his trio to the three leads of the 1949 classic <strong>Andaz</strong>.
          </p>
          <p>
            Ranbir Kapoor, who is back with Bhansali 19 years after his debut in <strong>Saawariya</strong>, got emotional while speaking about him. He said:
          </p>
          <blockquote>
            &ldquo;He challenges you, he tests your patience, he makes you question your capabilities.&rdquo;
          </blockquote>
          <p>
            Alia Bhatt spoke about returning to Bhansali&apos;s sets after <strong>Gangubai Kathiawadi</strong>:
          </p>
          <blockquote>
            &ldquo;I also get to be your Rozy&rdquo;
          </blockquote>
          <p>
            Vicky Kaushal, who is working with Bhansali for the first time, said:
          </p>
          <blockquote>
            &ldquo;Every actor dreams of doing just one film directed by Sanjay Leela Bhansali.&rdquo;
          </blockquote>
          <p>
            Action director <strong>Sham Kaushal</strong>, Vicky&apos;s father, was also at the event. Bhansali said Sham ji had once asked him, &ldquo;Mere bete ke saath kaam kar.&rdquo;
          </p>

          <h2>Why this cast is a big deal</h2>
          <p>
            This is the first time Ranbir, Alia and Vicky are in one film together. They have paired up before in different combinations. Ranbir and Alia were in <strong>Brahmastra: Part One – Shiva</strong>. Alia and Vicky shared the screen in <strong>Raazi</strong>. Ranbir and Vicky worked together on <strong>Sanju</strong>.
          </p>
          <p>
            For Bhansali, it is a reunion with Ranbir after <strong>Saawariya</strong> and with Alia after <strong>Gangubai Kathiawadi</strong>. Vicky is the new name in his set of leads.
          </p>

          <h2>How people reacted online</h2>
          <p>
            The views are high, but the reaction is not one-sided.
          </p>
          <p>
            Koimoi says the background score, the look of the film and the premise got praise, while the CGI and VFX were criticised. Koimoi also points out that the likes-to-views ratio looks weak.
          </p>
          <p>
            Other coverage shows the same split. Deccan Herald reports that many users on X felt the aerial action and some of the effects looked artificial, and some even said they looked AI-made. DesiBlitz collected comments that liked the retro look and the work of Ranbir and Vicky, but felt the love triangle story looked familiar. A few users compared it to older wartime romances. Others loved it and called it a big, dramatic Bhansali film.
          </p>
          <p>
            Here is the simple read. A big view count tells you people are curious. It does not tell you they liked what they saw. With the release about six weeks away, how the film is received after the next promo or song will matter more than day one numbers.
          </p>

          <h2>Love and War: quick facts</h2>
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
                    Director
                  </td>
                  <td style={{ padding: "12px 16px" }}>Sanjay Leela Bhansali</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Main cast
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Ranbir Kapoor, Alia Bhatt, Vicky Kaushal
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Also stars
                  </td>
                  <td style={{ padding: "12px 16px" }}>Supriya Pathak</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Producers
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Sanjay Leela Bhansali and Prerna Singh
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Trailer released
                  </td>
                  <td style={{ padding: "12px 16px" }}>December 10, 2026</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Trailer length
                  </td>
                  <td style={{ padding: "12px 16px" }}>About 3 minutes 30 seconds</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Theatrical release
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    January 21, 2027
                  </td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Languages
                  </td>
                  <td style={{ padding: "12px 16px" }}>Hindi, Tamil, Telugu</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Stay with <strong>Buzz OG</strong> for the latest Bollywood updates.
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
              Related Love &amp; War and Bollywood Stories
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
                  href="/vicky-kaushal-love-and-war-ranbir-warning-bhansali"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Vicky Kaushal says Ranbir warned him about SLB&apos;s script changes on Love &amp; War
                </Link>
              </li>
              <li>
                <Link
                  href="/bhansali-productions-gangubai-post-eetha-trailer-backlash"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Bhansali Productions Shares Gangubai Clip Amid Eetha Trailer Backlash
                </Link>
              </li>
              <li>
                <Link
                  href="/kbc-18-diwali-special-ranbir-kapoor-alia-bhatt-proposal-story"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → KBC 18 Diwali Special: Ramayana Cast Joins Big B, Ranbir Shares Alia Bhatt Proposal Story
                </Link>
              </li>
              <li>
                <Link
                  href="/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Stree 3 Will Be the Biggest Film in the Franchise, Promises Dinesh Vijan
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
            "Love and War",
            "Love and War Trailer",
            "Sanjay Leela Bhansali",
            "Ranbir Kapoor",
            "Alia Bhatt",
            "Vicky Kaushal",
            "Bollywood News",
            "Bollywood Trailers",
            "YouTube Trailer Views",
            "Entertainment News",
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
