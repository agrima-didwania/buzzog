import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "KWK 9: Ibrahim Ali Khan Shows Hearing Aid, Sara Talks Dating",
  description:
    "Ibrahim Ali Khan debuts on Koffee With Karan 9 with Sara. See what the promo shows about his hearing aid, Sara's dating reply and the release date.",
  keywords: [
    "Koffee With Karan 9 Sara Ali Khan Ibrahim Ali Khan",
    "KWK 9 promo",
    "Ibrahim Ali Khan hearing aid",
    "Ibrahim Ali Khan Koffee With Karan",
    "Sara Ali Khan dating",
    "Koffee With Karan 9 episode 9",
    "Koffee With Karan release date",
    "Koffee With Karan JioHotstar",
    "Saif Ali Khan children",
    "Koffee With Karan",
    "KWK 9",
    "Sara Ali Khan",
    "Ibrahim Ali Khan",
    "Karan Johar",
    "JioHotstar",
    "Bollywood News",
    "Saif Ali Khan",
    "Amrita Singh",
    "Nadaaniyan",
  ],
  alternates: {
    canonical: "/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
  },
  openGraph: {
    title: "KWK 9: Ibrahim Ali Khan Shows Hearing Aid, Sara Talks Dating | Buzz Originals",
    description:
      "Ibrahim Ali Khan debuts on Koffee With Karan 9 with Sara. See what the promo shows about his hearing aid, Sara's dating reply and the release date.",
    url: "https://www.buzzoriginals.com/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg",
        width: 1024,
        height: 576,
        alt: "KWK 9: Ibrahim Ali Khan Shows Hearing Aid and Sara Ali Khan Gets Candid on Dating",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "KWK 9: Ibrahim Ali Khan Shows Hearing Aid, Sara Talks Dating",
    description:
      "Ibrahim Ali Khan debuts on Koffee With Karan 9 with Sara. See what the promo shows about his hearing aid, Sara's dating reply and the release date.",
    images: ["/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg"],
  },
};

export default function Kwk9IbrahimSaraPromoPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating",
    description:
      "Ibrahim Ali Khan debuts on Koffee With Karan 9 with Sara. See what the promo shows about his hearing aid, Sara's dating reply and the release date.",
    image: [
      "https://www.buzzoriginals.com/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg",
    ],
    datePublished: "2026-12-07T06:23:00Z",
    dateModified: "2026-12-07T06:23:00Z",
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
        "https://www.buzzoriginals.com/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
    },
    keywords: [
      "Koffee With Karan 9 Sara Ali Khan Ibrahim Ali Khan",
      "KWK 9 promo",
      "Ibrahim Ali Khan hearing aid",
      "Sara Ali Khan dating",
      "Koffee With Karan 9 episode 9",
      "Koffee With Karan JioHotstar",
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
        name: "Reality Shows",
        item: "https://www.buzzoriginals.com/reality-shows",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "KWK 9: Sara & Ibrahim Promo",
        item: "https://www.buzzoriginals.com/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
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

      <Header activeNav="Reality Shows" />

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
          <Link
            href="/reality-shows"
            className="hover:text-[var(--lime)] transition-colors"
          >
            Reality Shows
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">KWK 9 Episode 9 Promo</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ KWK 9 EPISODE 9</span>
          <span className="badge pink">Sibling Special</span>
          <span className="badge">Bollywood &amp; Reality TV</span>
          <span className="badge">JioHotstar</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-07">December 7, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; REALITY SHOWS</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg"
            alt="Koffee With Karan Season 9 — Ibrahim Ali Khan Shows Hearing Aid and Sara Ali Khan Gets Candid on Dating"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Ibrahim Ali Khan makes his Koffee With Karan debut alongside sister Sara Ali Khan on Episode 9 of Season 9, streaming Wednesday at 7 pm on JioHotstar. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=KWK%209%3A%20Ibrahim%20Ali%20Khan%20Shows%20Hearing%20Aid%2C%20Sara%20Talks%20Dating%20-%20https://www.buzzoriginals.com/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=KWK%209%3A%20Ibrahim%20Ali%20Khan%20Shows%20Hearing%20Aid%2C%20Sara%20Talks%20Dating&url=https://www.buzzoriginals.com/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo"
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
              <strong>Promo Release:</strong> Karan Johar shared the new KWK 9 promo on Sunday, December 6, 2026.
            </li>
            <li>
              <strong>KWK Debut:</strong> This is Ibrahim Ali Khan&apos;s first time on Koffee With Karan, while Sara Ali Khan has appeared on the couch before.
            </li>
            <li>
              <strong>Hearing Aid Reveal:</strong> In the promo, Karan mentions Ibrahim was born with a hearing deficiency, and Ibrahim shows his hearing aid on camera.
            </li>
            <li>
              <strong>Sara on Dating:</strong> Sara answers a dating question and gives a funny warning about Ibrahim&apos;s future girlfriend.
            </li>
            <li>
              <strong>Release Date &amp; Time:</strong> Episode 9 streams on Wednesday, December 9, 2026, at 7 pm on The Peacock Hub on JioHotstar.
            </li>
            <li>
              <strong>Final Season Buzz:</strong> Season 9 is being called the last season of the show.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Koffee With Karan Season 9</strong> is back with a brother-sister episode.{" "}
            <strong>Sara Ali Khan</strong> and <strong>Ibrahim Ali Khan</strong> will sit on Karan Johar&apos;s couch together, and the new promo has already got fans talking. Ibrahim speaks about his hearing, Sara gets teased about her love life, and the two fight like real siblings.
          </p>
          <p>
            Here is everything we know from the promo, plus when and where you can watch the full episode.
          </p>

          <h2>When and Where to Watch the Sara and Ibrahim Episode?</h2>
          <p>
            The episode will stream on <strong>Wednesday, December 9, 2026, at 7 pm</strong>. You can watch it on <strong>The Peacock Hub on JioHotstar</strong>. It is Episode 9 of Season 9.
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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Show Detail</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Info</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Episode
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Koffee With Karan Season 9, Episode 9
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Guests
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Sara Ali Khan &amp; Ibrahim Ali Khan
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Streaming Date &amp; Time
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    Wednesday, December 9, 2026 at 7:00 PM
                  </td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Platform
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    The Peacock Hub on JioHotstar
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Karan shared the promo on Instagram with this caption:
          </p>
          <blockquote>
            &ldquo;A royal dose of sibling madness awaits you!!! Koffee with Karan Season 9, Episode 9, streaming Wednesday at 7pm, only on The Peacock Hub on JioHotstar&rdquo;
            <footer style={{ marginTop: "8px", fontSize: "13px", color: "var(--lime)", fontStyle: "normal" }}>
              — Karan Johar on Instagram (December 6, 2026)
            </footer>
          </blockquote>

          <h2>What Does Ibrahim Ali Khan Say About His Hearing Aid?</h2>
          <p>
            This is the part of the promo that people are talking about the most.
          </p>
          <p>
            In the clip, Karan brings up that Ibrahim was born with a hearing deficiency. Ibrahim does not avoid the topic. He says he still wears hearing aids, and he even shows the device to the camera.
          </p>
          <blockquote>
            &ldquo;It has been really hard to reach where I am right now.&rdquo;
            <footer style={{ marginTop: "8px", fontSize: "13px", color: "var(--lime)", fontStyle: "normal" }}>
              — Ibrahim Ali Khan in the KWK 9 Episode 9 promo
            </footer>
          </blockquote>
          <p>
            For a young actor who is just starting out, speaking so openly about this on a big show is a brave step. Many fans have called it one of the most real moments of the promo. We will know more about his journey when the full episode comes out.
          </p>

          <h2>What Did Sara Ali Khan Say About Dating?</h2>
          <p>
            Karan also asks Sara about her thoughts on dating. Her reply is short and clever: <strong>&ldquo;Dating is a slippery topic on your couch.&rdquo;</strong>
          </p>
          <p>
            Karan does not leave it there. He asks her, <strong>&ldquo;So, have you slipped?&rdquo;</strong> The promo cuts away before we hear her answer, which is exactly why fans want to watch the full episode.
          </p>
          <p>
            Sara has always been quick with her replies on this show, and this promo looks no different.
          </p>

          <h2>What Is Sara&apos;s Warning for Ibrahim&apos;s Future Girlfriend?</h2>
          <p>
            The promo also gives a small look at the rapid-fire round. Karan asks Sara what dating advice she would give to Ibrahim&apos;s future partner.
          </p>
          <p>
            Sara replies, <strong>&ldquo;Baap pe gaya hai.&rdquo;</strong> She is pointing at their father, Saif Ali Khan, and in simple words she means that Ibrahim has taken after him. Ibrahim looks surprised by the answer.
          </p>
          <p>
            The promo also shows Ibrahim&apos;s funny dance moves and the two of them playing games together.
          </p>

          <h2>Why Is This Episode Special?</h2>
          <p>There are three reasons fans are excited:</p>
          <ul>
            <li>
              <strong>Ibrahim&apos;s first KWK appearance:</strong> Sara has been on the couch before, but this is Ibrahim&apos;s debut on the show.
            </li>
            <li>
              <strong>Two siblings, one couch:</strong> Their teasing and banter make the promo feel light and fun.
            </li>
            <li>
              <strong>The final season:</strong> Reports say Season 9 is the last season of Koffee With Karan, so every episode feels a bit more special.
            </li>
          </ul>

          <h2>Who Are Sara and Ibrahim?</h2>
          <p>
            Sara and Ibrahim are the children of actors <strong>Saif Ali Khan</strong> and <strong>Amrita Singh</strong>. Sara is already an established actress. Ibrahim is newer to the industry.
          </p>
          <p>
            Karan Johar announced Ibrahim&apos;s film debut in January 2025 with an Instagram post. In that post, Karan wrote, <strong>&ldquo;I know this family for 40 years.&rdquo;</strong> Ibrahim made his debut opposite Khushi Kapoor in <strong>Nadaaniyan</strong>, which was released on Netflix. Karan has also known Sara&apos;s work closely, as he was a producer on <strong>Simmba</strong>, her second film.
          </p>
          <p>
            So this episode is also a bit of a family reunion for Karan, who has worked with Amrita, Saif and Sara over the years.
          </p>

          <h2>Final Thoughts</h2>
          <p>
            The promo has the right mix of fun and feelings. Sara brings the jokes, and Ibrahim brings a very honest moment. If the full episode is as good as the trailer, this could be one of the most talked-about episodes of the season. We will update this post once the episode is out.
          </p>
          <p>
            What part of the promo did you like the most? Tell us on <strong>Buzz OG&apos;s Instagram</strong>.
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
              Related KWK 9 &amp; Bollywood Stories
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
                  href="/koffee-with-karan-9-kareena-kapoor-saif-ali-khan-teaser"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Koffee With Karan 9: Kareena Kapoor Calls Herself No. 1, Saif Ali Khan Says He Is “Miscast”
                </Link>
              </li>
              <li>
                <Link
                  href="/saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Saif Ali Khan Calls Stabbing Night “Worst Night”: Kareena Kapoor’s Emotional Confession on KWK 9
                </Link>
              </li>
              <li>
                <Link
                  href="/ibrahim-ali-khan-palak-tiwari-breakup"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Ibrahim Ali Khan and Palak Tiwari Reportedly Break Up After 3 Years
                </Link>
              </li>
              <li>
                <Link
                  href="/janhvi-kapoor-peddi-controversy-koffee-with-karan-9"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Janhvi Kapoor Breaks Silence on Peddi Controversy on KWK 9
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
            "Koffee With Karan",
            "KWK 9",
            "Sara Ali Khan",
            "Ibrahim Ali Khan",
            "Karan Johar",
            "JioHotstar",
            "Bollywood News",
            "Saif Ali Khan",
            "Amrita Singh",
            "Nadaaniyan",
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
