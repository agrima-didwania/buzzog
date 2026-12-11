import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tedhi Hain Par Meri Hain Wraps Shoot: Jitendra, Mahvash",
  description:
    "Jitendra Kumar and Mahvash have wrapped shooting for Tedhi Hain Par Meri Hain in Rajasthan. Check cast, story, crew and the mid-2027 release plan.",
  keywords: [
    "Tedhi Hain Par Meri Hain",
    "Jitendra Kumar new movie",
    "Mahvash new movie",
    "Tedhi Hain Par Meri Hain release date",
    "Tedhi Hain Par Meri Hain cast",
    "Jitendra Kumar Mahvash film",
    "Tedhi Hai Par Meri Hai",
    "upcoming romantic comedy 2027",
    "Remo D'Souza presents",
    "Jayesh Pradhaan",
    "RJ Mahvash",
    "Bollywood News",
    "Remo D'Souza",
    "Upcoming Movies 2027",
    "Romantic Comedy",
    "Entertainment News",
  ],
  alternates: {
    canonical: "/tedhi-hain-par-meri-hain-shooting-wrap",
  },
  openGraph: {
    title: "Tedhi Hain Par Meri Hain Wraps Shoot: Jitendra, Mahvash | Buzz Originals",
    description:
      "Jitendra Kumar and Mahvash have wrapped shooting for Tedhi Hain Par Meri Hain in Rajasthan. Check cast, story, crew and the mid-2027 release plan.",
    url: "https://www.buzzoriginals.com/tedhi-hain-par-meri-hain-shooting-wrap",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/tedhi-hain-par-meri-hain-shooting-wrap.jpg",
        width: 1024,
        height: 576,
        alt: "Tedhi Hain Par Meri Hain Wraps Shoot — Jitendra Kumar and Mahvash",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tedhi Hain Par Meri Hain Wraps Shoot: Jitendra, Mahvash",
    description:
      "Jitendra Kumar and Mahvash have wrapped shooting for Tedhi Hain Par Meri Hain in Rajasthan. Check cast, story, crew and the mid-2027 release plan.",
    images: ["/images/tedhi-hain-par-meri-hain-shooting-wrap.jpg"],
  },
};

export default function TedhiHainParMeriHainWrapPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Tedhi Hain Par Meri Hain: Jitendra Kumar and Mahvash Finish Shooting Their Romantic Comedy",
    description:
      "Jitendra Kumar and Mahvash have wrapped shooting for Tedhi Hain Par Meri Hain in Rajasthan. Check cast, story, crew and the mid-2027 release plan.",
    image: [
      "https://www.buzzoriginals.com/images/tedhi-hain-par-meri-hain-shooting-wrap.jpg",
    ],
    datePublished: "2026-12-03T10:02:00Z",
    dateModified: "2026-12-03T10:02:00Z",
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
      "@id": "https://www.buzzoriginals.com/tedhi-hain-par-meri-hain-shooting-wrap",
    },
    keywords: [
      "Tedhi Hain Par Meri Hain",
      "Jitendra Kumar",
      "Mahvash",
      "RJ Mahvash",
      "Bollywood News",
      "Remo D'Souza",
      "Upcoming Movies 2027",
      "Romantic Comedy",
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
        name: "Tedhi Hain Par Meri Hain Shooting Wrap",
        item: "https://www.buzzoriginals.com/tedhi-hain-par-meri-hain-shooting-wrap",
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
          <span className="text-[var(--lime)]">Tedhi Hain Par Meri Hain Shooting Wrap</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; MOVIES</span>
          <span className="badge pink">Shooting Wrapped</span>
          <span className="badge">Jitendra Kumar</span>
          <span className="badge">Mahvash</span>
          <span className="badge">Mid-2027 Release</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Tedhi Hain Par Meri Hain: Jitendra Kumar and Mahvash Finish Shooting Their Romantic Comedy
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-03">December 3, 2026</time>
          <span>◆</span>
          <span>3 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; MOVIES</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/tedhi-hain-par-meri-hain-shooting-wrap.jpg"
            alt="Tedhi Hain Par Meri Hain Wraps Shoot — Jitendra Kumar and Mahvash in Rajasthan"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Jitendra Kumar and Mahvash have wrapped shooting their romantic comedy Tedhi Hain Par Meri Hain in Mandawa, Rajasthan. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Tedhi%20Hain%20Par%20Meri%20Hain%20Wraps%20Shoot%20-%20https://www.buzzoriginals.com/tedhi-hain-par-meri-hain-shooting-wrap"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Tedhi%20Hain%20Par%20Meri%20Hain%3A%20Jitendra%20Kumar%20and%20Mahvash%20Finish%20Shooting&url=https://www.buzzoriginals.com/tedhi-hain-par-meri-hain-shooting-wrap"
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
              <strong>Shooting Is Complete:</strong> The final schedule was filmed in Mandawa, Rajasthan.
            </li>
            <li>
              <strong>Lead Pair:</strong> Jitendra Kumar and Mahvash play the leads.
            </li>
            <li>
              <strong>Director &amp; Writer:</strong> Jayesh Pradhaan directs, while Pradeep Singh wrote the film.
            </li>
            <li>
              <strong>Presented By:</strong> Remo D&apos;Souza is presenting the film.
            </li>
            <li>
              <strong>Release Window:</strong> The makers say it will release in mid-2027. No exact date is out yet.
            </li>
            <li>
              <strong>Jitendra&apos;s Next Release:</strong> His next screen outing is{" "}
              <Link href="/panchayat-season-5-release-date-3-december" className="text-[var(--lime)] underline">
                Panchayat Season 5
              </Link>
              , which arrives on Prime Video on December 3.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Jitendra Kumar</strong> and <strong>Mahvash</strong> have finished shooting their new rom-com,{" "}
            <em>Tedhi Hain Par Meri Hain</em>. The film was shot in <strong>Mandawa, Rajasthan</strong>, and the makers announced the wrap on{" "}
            <strong>December 1, 2026</strong>. The film is aiming for a <strong>mid-2027 release</strong>.
          </p>

          <h2>Shoot Wrapped in Mandawa</h2>
          <p>
            The makers have confirmed that the film&apos;s last shooting schedule is done. The team filmed in{" "}
            <strong>Mandawa</strong>, a town in Rajasthan. The film is called an unconventional love story that mixes comedy, romance and emotion.
          </p>
          <p>
            After the wrap, the producers said they were now looking ahead to{" "}
            <strong>&ldquo;taking the film into its next phase.&rdquo;</strong> That means editing and post-production will come next.
          </p>

          <h2>What Jitendra Kumar Said</h2>
          <p>
            Jitendra spoke about what pulled him towards the film. He said the characters were written with a lot of depth, and the writing was{" "}
            <strong>&ldquo;making the story compelling on paper.&rdquo;</strong>
          </p>
          <p>
            He also had kind words for the team. According to IANS, he said the team made the film{" "}
            <strong>&ldquo;particularly special.&rdquo;</strong> He thanked the producers and the crew for the whole experience.
          </p>

          <h2>What Mahvash Said</h2>
          <p>
            Mahvash says her role was tough. It needed a lot of preparation and physical effort. She also said that parts like this don&apos;t come often, because they let an actor try something new.
          </p>
          <p>
            She feels her character is different from the usual female leads she has been offered. The film also shows relationships as they really are, not as perfect ones. When she first joined the project, she described the story as{" "}
            <strong>&ldquo;wonderfully chaotic.&rdquo;</strong>
          </p>

          <h2>What Is the Film About?</h2>
          <p>
            The story is about an unusual relationship. The film looks at love through its flaws, its surprises and its small quirks. The makers want to show that real relationships are not neat and perfect, and that this is what makes them special.
          </p>
          <p>
            <strong>Remo D&apos;Souza</strong>, who presents the film, said earlier that the film{" "}
            <strong>&ldquo;celebrates imperfection.&rdquo;</strong> That line is also the heart of the title.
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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Name</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Lead actors
                  </td>
                  <td style={{ padding: "12px 16px" }}>Jitendra Kumar, Mahvash</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Director
                  </td>
                  <td style={{ padding: "12px 16px" }}>Jayesh Pradhaan</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Writer
                  </td>
                  <td style={{ padding: "12px 16px" }}>Pradeep Singh</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Presented by
                  </td>
                  <td style={{ padding: "12px 16px" }}>Remo D&apos;Souza</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Producers
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Gaurav Aggarwal (VVAA Films), Vishal Tyagi (Kuree Studio), Ishan Shilpi Verma (Shaisha Motion Pictures), Anwar Ali Khan
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Shoot location
                  </td>
                  <td style={{ padding: "12px 16px" }}>Mandawa, Rajasthan</td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Release
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    Mid-2027
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>More Things to Know</h2>
          <ul>
            <li>
              <strong>Mahvash&apos;s character:</strong> She plays <strong>Nagma</strong>, one of the lead characters, according to earlier reports.
            </li>
            <li>
              <strong>Her part finished earlier:</strong> RJ Mahvash wrapped her own portion of the shoot on{" "}
              <strong>November 19</strong>, before the full film wrapped on <strong>December 1</strong>.
            </li>
            <li>
              <strong>Jitendra&apos;s next release:</strong> He is back as Abhishek Tripathi (Sachiv Ji) in{" "}
              <Link href="/panchayat-season-5-review" className="text-[var(--lime)] underline">
                Panchayat Season 5
              </Link>
              , which streams on Prime Video from December 3. So his fans have something to watch before this film arrives.
            </li>
            <li>
              <strong>No trailer yet:</strong> The makers have not shared a trailer, a teaser or an exact release date.
            </li>
          </ul>

          <h2>Final Thoughts</h2>
          <p>
            Jitendra Kumar has built his name on simple, relatable roles. Mahvash is trying something different from her usual space. A fresh pair and a story about imperfect love could work well for Gen Z viewers. We will update this post when the trailer or release date comes out.
          </p>
          <p>
            Stay tuned to <strong>Buzz OG</strong> for more Bollywood news and updates.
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
              Related Bollywood &amp; Movie Stories on Buzz Originals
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
                  href="/panchayat-season-5-review"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Panchayat Season 5 Review: Story, Cast, Critic Ratings and Is It Worth Watching?
                </Link>
              </li>
              <li>
                <Link
                  href="/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Yeh Prem Mol Liya Earns Back Its Full Budget Before Release: Here&apos;s How
                </Link>
              </li>
              <li>
                <Link
                  href="/panchayat-season-5-release-date-3-december"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Panchayat Season 5 Is Streaming Today: Here Is Everything to Know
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
            "TedhiHainParMeriHain",
            "JitendraKumar",
            "Mahvash",
            "RJMahvash",
            "BollywoodNews",
            "RemoDSouza",
            "UpcomingMovies2027",
            "RomanticComedy",
            "EntertainmentNews",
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
