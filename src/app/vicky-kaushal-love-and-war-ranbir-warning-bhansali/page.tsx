import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Vicky Kaushal on Love & War: What Ranbir Warned Him",
  description:
    "Vicky Kaushal says Ranbir warned him about Bhansali's script changes. Here's what he said at the Love & War trailer launch, plus plot and release date.",
  keywords: [
    "Vicky Kaushal Love & War",
    "Love & War trailer",
    "Love & War release date",
    "Sanjay Leela Bhansali new film",
    "Ranbir Kapoor Alia Bhatt Vicky Kaushal",
    "Love & War cast",
    "Love & War plot",
    "Vicky Kaushal Bhansali",
    "Love & War January 2027",
    "Vicky Kaushal",
    "Ranbir Kapoor",
    "Alia Bhatt",
    "Sanjay Leela Bhansali",
    "Love & War",
    "Bollywood News",
    "Trailer Launch",
    "Bollywood 2027",
  ],
  alternates: {
    canonical: "/vicky-kaushal-love-and-war-ranbir-warning-bhansali",
  },
  openGraph: {
    title: "Vicky Kaushal on Love & War: What Ranbir Warned Him | Buzz Originals",
    description:
      "Vicky Kaushal says Ranbir warned him about Bhansali's script changes. Here's what he said at the Love & War trailer launch, plus plot and release date.",
    url: "https://www.buzzoriginals.com/vicky-kaushal-love-and-war-ranbir-warning-bhansali",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/vicky-kaushal-love-and-war-ranbir-warning-bhansali.jpg",
        width: 1024,
        height: 576,
        alt: "Vicky Kaushal on Love & War: What Ranbir Kapoor Warned Him About Sanjay Leela Bhansali",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vicky Kaushal on Love & War: What Ranbir Warned Him",
    description:
      "Vicky Kaushal says Ranbir warned him about Bhansali's script changes. Here's what he said at the Love & War trailer launch, plus plot and release date.",
    images: [
      "/images/vicky-kaushal-love-and-war-ranbir-warning-bhansali.jpg",
    ],
  },
};

export default function VickyKaushalLoveAndWarPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Vicky Kaushal says Ranbir warned him about SLB's script changes on Love & War",
    description:
      "Vicky Kaushal says Ranbir warned him about Bhansali's script changes. Here's what he said at the Love & War trailer launch, plus plot and release date.",
    image: [
      "https://www.buzzoriginals.com/images/vicky-kaushal-love-and-war-ranbir-warning-bhansali.jpg",
    ],
    datePublished: "2026-12-11T08:50:00Z",
    dateModified: "2026-12-11T08:50:00Z",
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
        "https://www.buzzoriginals.com/vicky-kaushal-love-and-war-ranbir-warning-bhansali",
    },
    keywords: [
      "Vicky Kaushal Love & War",
      "Love & War trailer",
      "Love & War release date",
      "Sanjay Leela Bhansali new film",
      "Ranbir Kapoor Alia Bhatt Vicky Kaushal",
      "Love & War cast",
      "Love & War plot",
      "Vicky Kaushal Bhansali",
      "Love & War January 2027",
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
        name: "Vicky Kaushal on Love & War",
        item:
          "https://www.buzzoriginals.com/vicky-kaushal-love-and-war-ranbir-warning-bhansali",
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
          <span className="text-[var(--lime)]">Vicky Kaushal on Love &amp; War</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; MOVIES</span>
          <span className="badge pink">Trailer Launch</span>
          <span className="badge">Love &amp; War</span>
          <span className="badge">Releases Jan 21, 2027</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Vicky Kaushal says Ranbir warned him about SLB&apos;s script changes on Love &amp; War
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
            src="/images/vicky-kaushal-love-and-war-ranbir-warning-bhansali.jpg"
            alt="Vicky Kaushal on Love & War: What Ranbir Kapoor Warned Him About Sanjay Leela Bhansali"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Ranbir Kapoor, Alia Bhatt and Vicky Kaushal in Love &amp; War. At the December 10 trailer launch in Mumbai, Vicky recalled Ranbir warning him about Sanjay Leela Bhansali&apos;s constant script changes. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Vicky%20Kaushal%20on%20Love%20%26%20War%3A%20What%20Ranbir%20Warned%20Him%20-%20https://www.buzzoriginals.com/vicky-kaushal-love-and-war-ranbir-warning-bhansali"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Vicky%20Kaushal%20says%20Ranbir%20warned%20him%20about%20SLB%27s%20script%20changes%20on%20Love%20%26%20War&url=https://www.buzzoriginals.com/vicky-kaushal-love-and-war-ranbir-warning-bhansali"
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
              <strong>Script Changes on Set:</strong> Vicky says Ranbir warned him that Bhansali keeps changing scenes and the script during the shoot.
            </li>
            <li>
              <strong>The Daily Warning:</strong> Ranbir used to tell him, &ldquo;Everything is going to change tomorrow&rdquo;. Vicky says it did.
            </li>
            <li>
              <strong>Ten-Year Dream:</strong> This is Vicky&apos;s first film with Bhansali. He says he had wanted this for about ten years.
            </li>
            <li>
              <strong>Trailer &amp; Release Date:</strong> The trailer is out. <strong>Love &amp; War</strong> releases worldwide on January 21, 2027.
            </li>
            <li>
              <strong>1971 Period Setting:</strong> The film is set during the 1971 Bangladesh Liberation War. It is a love triangle between two fighter pilots and a cabaret performer.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Vicky Kaushal</strong> is finally in a <strong>Sanjay Leela Bhansali</strong> film, and he says <strong>Ranbir Kapoor</strong> gave him a heads-up before he started: nothing stays the same on an SLB set. Vicky shared this at the <strong>Love &amp; War</strong> trailer launch in Mumbai on Thursday, December 10, 2026. He also said the whole experience still hasn&apos;t fully sunk in.
          </p>

          <h2>What Vicky said at the trailer launch</h2>
          <p>
            Vicky, Ranbir, <strong>Alia Bhatt</strong> and Bhansali all came for the launch. Vicky spent a good part of his time on stage thanking the director.
          </p>
          <p>
            He said every actor dreams of getting at least one Bhansali film in their career, and that he had carried this dream for around a decade. He thanked Bhansali for choosing him and said he must have done some good deeds to get here.
          </p>
          <p>
            He also had a lot to say about his co-stars. He had worked with both Ranbir and Alia before, so he didn&apos;t need to explain how good they are. What stood out to him was how kind they were. He called them some of the best people he has met in the film industry, and thanked them for holding his hand through the shoot.
          </p>

          <h2>The &ldquo;everything will change tomorrow&rdquo; part</h2>
          <p>
            Vicky said Ranbir and Alia handled the Bhansali world like veterans. He felt more like a front-bench student who had to give his best in every scene. The team rehearsed a lot and brainstormed a lot.
          </p>
          <p>
            Ranbir told him early on that they would have to act a lot. At the end of each day, Ranbir would remind him that everything would change by the next morning. According to Vicky, it did, again and again.
          </p>
          <p>
            He didn&apos;t treat it as a complaint. Vicky said Ranbir and Alia had told him Bhansali pushes actors until they find something in themselves they didn&apos;t know was there. He believes that is why an SLB performance feels different from anything else, and he thanked the director for testing the cast and helping them grow.
          </p>

          <h2>What Vicky has said about Bhansali before</h2>
          <p>
            This isn&apos;t the first time Vicky has talked about working with Bhansali. His earlier comments make the trailer-launch remarks easier to understand.
          </p>
          <ul>
            <li>
              <strong>GQ India (Dec 2024 to Jan 2025 issue):</strong> Vicky said that after more than a week on set, things were surprisingly calm. That was the opposite of the stories he had heard about the director&apos;s temper.
            </li>
            <li>
              <strong>GQ India, as reported by Daily Jagran:</strong> He said he was spellbound watching Bhansali work. In his words, &ldquo;You can&apos;t just randomly talk about unrelated things when he&apos;s tuned in.&rdquo; He added that Bhansali engages fully when the talk is creative.
            </li>
            <li>
              <strong>The Hollywood Reporter India:</strong> Vicky admitted that the process can feel unsettling at first, especially when you haven&apos;t locked in one emotional choice yet. He described it as &ldquo;very nerve-racking in the beginning&rdquo;, while also calling it exciting.
            </li>
          </ul>
          <p>
            Put together, the pattern is clear. Vicky has said the same thing for two years: the set is intense, but he loves being pushed.
          </p>

          <h2>About the Love &amp; War trailer</h2>
          <p>
            The official trailer runs 3 minutes and 36 seconds and was unveiled in Mumbai on December 10, 2026. Here is what it shows:
          </p>
          <ul>
            <li>
              The story is set in 1971, during the Bangladesh Liberation War.
            </li>
            <li>
              <strong>Ranbir Kapoor</strong> plays Samar and <strong>Vicky Kaushal</strong> plays Karam. They are best friends and Indian Air Force fighter pilots.
            </li>
            <li>
              <strong>Alia Bhatt</strong> plays Rozy, a cabaret performer. Both men fall for her, and their friendship gets tested.
            </li>
            <li>
              There are big cabaret scenes, period sets and aerial combat shots. Some outlets report that part of the flying footage was shot with real IAF MiG-21s.
            </li>
          </ul>
          <p>
            Bhansali has written, directed and produced the film. He has also said before that it is not his usual style. Fans of his period dramas won&apos;t see the same big pillars, costumes and horses this time. He has also cleared up the rumour that it is a remake of <strong>Sangam</strong>. It isn&apos;t.
          </p>

          <h2>Release date, runtime and languages</h2>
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
                    Release date
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    January 21, 2027, worldwide (Republic Day weekend)
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Runtime
                  </td>
                  <td style={{ padding: "12px 16px" }}>Reported as 2 hours 45 minutes</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Languages
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Hindi, Tamil and Telugu (Variety reports international distributor Marudhar Entertainment Network will release it with English subtitles)
                  </td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Formats
                  </td>
                  <td style={{ padding: "12px 16px" }}>The Week says it will also come in IMAX</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The film has had a long road. It was announced in January 2024 and was first aimed at a Christmas 2025 release. It was later pushed to 2026, and now it has settled on January 2027.
          </p>

          <h2>How people reacted to the trailer</h2>
          <p>
            The early reaction looks mixed. Many people praised the performances, especially Ranbir and Vicky. Some viewers online also felt that parts of the VFX looked artificial, and a few memes followed. Since the trailer is only a few days old, this will probably settle once people see the full film.
          </p>

          <h2>Why this film matters</h2>
          <p>
            Ranbir is back with Bhansali after 19 years, since his debut in <strong>Saawariya</strong> (2007). Alia worked with the director on <strong>Gangubai Kathiawadi</strong>. Vicky is the new name in this group. Hearing him call it a dream, and also admit it keeps him on his toes, makes the January 21 wait a bit more interesting.
          </p>
          <p>
            Stay tuned to <strong>Buzz OG</strong> for more Bollywood news, trailer breakdowns and upcoming 2027 releases.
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
                  href="/ranbir-kapoor-directorial-debut-last-decade-as-actor"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Ranbir Kapoor on His Directorial Debut &amp; His Last Decade as an Actor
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
            "Vicky Kaushal",
            "Ranbir Kapoor",
            "Alia Bhatt",
            "Sanjay Leela Bhansali",
            "Love & War",
            "Bollywood News",
            "Trailer Launch",
            "Bollywood 2027",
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
