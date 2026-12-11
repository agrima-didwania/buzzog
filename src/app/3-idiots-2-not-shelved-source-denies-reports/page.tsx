import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "3 Idiots 2 Not Shelved? Source Denies Reports | Buzz OG",
  description:
    "Reports said 3 Idiots 2 is on hold, but a source says it is very much on. Here is what Hirani, Aamir Khan and the reports say so far.",
  keywords: [
    "3 Idiots 2",
    "3 Idiots sequel",
    "3 Idiots 2 shelved",
    "Rajkumar Hirani Akshay Kumar film",
    "Aamir Khan 3 Idiots 2",
    "3 Idiots sequel update",
    "3 Idiots 2 release date",
    "Aamir Khan",
    "Rajkumar Hirani",
    "R Madhavan",
    "Sharman Joshi",
    "Akshay Kumar",
    "Bollywood News",
    "Bollywood Sequels",
  ],
  alternates: {
    canonical: "/3-idiots-2-not-shelved-source-denies-reports",
  },
  openGraph: {
    title: "3 Idiots 2 Not Shelved? Source Denies Reports | Buzz OG",
    description:
      "Reports said 3 Idiots 2 is on hold, but a source says it is very much on. Here is what Hirani, Aamir Khan and the reports say so far.",
    url: "https://www.buzzoriginals.com/3-idiots-2-not-shelved-source-denies-reports",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/3-idiots-2-not-shelved-source-denies-reports.jpg",
        width: 1024,
        height: 576,
        alt: "Is 3 Idiots 2 Really Shelved? Here Is What We Know — Aamir Khan, R Madhavan and Sharman Joshi",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "3 Idiots 2 Not Shelved? Source Denies Reports | Buzz OG",
    description:
      "Reports said 3 Idiots 2 is on hold, but a source says it is very much on. Here is what Hirani, Aamir Khan and the reports say so far.",
    images: ["/images/3-idiots-2-not-shelved-source-denies-reports.jpg"],
  },
};

export default function ThreeIdiots2NotShelvedPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: "Is 3 Idiots 2 Really Shelved? Here Is What We Know",
    description:
      "Reports said 3 Idiots 2 is on hold, but a source says it is very much on. Here is what Hirani, Aamir Khan and the reports say so far.",
    image: [
      "https://www.buzzoriginals.com/images/3-idiots-2-not-shelved-source-denies-reports.jpg",
    ],
    datePublished: "2026-12-07T06:43:00Z",
    dateModified: "2026-12-07T06:43:00Z",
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
        "https://www.buzzoriginals.com/3-idiots-2-not-shelved-source-denies-reports",
    },
    keywords: [
      "3 Idiots 2",
      "3 Idiots sequel",
      "3 Idiots 2 shelved",
      "Rajkumar Hirani Akshay Kumar film",
      "Aamir Khan 3 Idiots 2",
      "3 Idiots sequel update",
      "3 Idiots 2 release date",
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
        name: "3 Idiots 2 Not Shelved?",
        item: "https://www.buzzoriginals.com/3-idiots-2-not-shelved-source-denies-reports",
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
          <span className="text-[var(--lime)]">3 Idiots 2 Update</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ SEQUEL STATUS CHECK</span>
          <span className="badge pink">Trending Report</span>
          <span className="badge">Aamir Khan</span>
          <span className="badge">Rajkumar Hirani</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Is 3 Idiots 2 Really Shelved? Here Is What We Know
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-07">December 7, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; SEQUELS</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/3-idiots-2-not-shelved-source-denies-reports.jpg"
            alt="Is 3 Idiots 2 Really Shelved — Aamir Khan, R Madhavan and Sharman Joshi"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Aamir Khan, R Madhavan and Sharman Joshi in 3 Idiots (2009). Sources are divided on whether Rajkumar Hirani&apos;s sequel is on hold or still moving ahead. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=3%20Idiots%202%20Not%20Shelved%3F%20Source%20Denies%20Reports%20-%20https://www.buzzoriginals.com/3-idiots-2-not-shelved-source-denies-reports"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Is%203%20Idiots%202%20Really%20Shelved%3F%20Source%20Denies%20Reports&url=https://www.buzzoriginals.com/3-idiots-2-not-shelved-source-denies-reports"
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
              <strong>Mid-Day Shelving Claim:</strong> Mid-Day reported that Rajkumar Hirani has put 3 Idiots 2 on the back burner because the script was not working.
            </li>
            <li>
              <strong>Akshay Kumar Buzz:</strong> The same report said Hirani is now working on a film with Akshay Kumar.
            </li>
            <li>
              <strong>Filmfare Source Denial:</strong> A source close to the project told Filmfare that the shelving reports are baseless and the sequel is still on.
            </li>
            <li>
              <strong>No Official Word Yet:</strong> Hirani, Aamir Khan and the production team have not made any official statement.
            </li>
            <li>
              <strong>Early Stage Only:</strong> The Akshay Kumar project is also unconfirmed and still at a very early stage.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            &ldquo;All is well&rdquo; is a hard line to give up on. Fans of <strong>3 Idiots</strong> got a scare on Sunday, <strong>6 December 2026</strong>, when reports said the sequel had been put on hold. Hours later, a source said the opposite. Let&apos;s sort out what is confirmed and what is not.
          </p>

          <h2>What the Shelving Reports Said</h2>
          <p>
            The first report came from <strong>Mid-Day</strong>. It said Hirani and his writing team had spent several months on the sequel&apos;s story but could not get it to a level he was happy with. So the project was reportedly paused.
          </p>
          <p>
            The report added that Hirani had started working on a different film with <strong>Akshay Kumar</strong> in mind. One source in that report put it this way:
          </p>
          <blockquote>
            &ldquo;Far too early at this stage to talk about a film being locked.&rdquo;
            <footer style={{ marginTop: "8px", fontSize: "13px", color: "var(--lime)", fontStyle: "normal" }}>
              — Source quoted in Mid-Day report
            </footer>
          </blockquote>
          <p>
            The news spread quickly. NDTV, WION, News18 and Times Now all ran their own versions through the day, and fans started asking the same question: is <strong>3 Idiots 2</strong> over before it began?
          </p>

          <h2>The Denial: &ldquo;The Sequel Is Very Much On&rdquo;</h2>
          <p>
            Later the same day, <strong>Filmfare</strong> spoke to a source close to the project. The source rejected the shelving reports and said the sequel <strong>&ldquo;is very much on.&rdquo;</strong> Filmfare&apos;s headline also used the word <strong>baseless</strong> for the earlier reports.
          </p>
          <p>
            The source is unnamed, so this is a claim and not a confirmation. But it does mean the story has two sides right now.
          </p>

          <h2>What Is Official and What Is Not</h2>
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
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Claim</th>
                  <th style={{ padding: "12px 16px", color: "var(--lime)" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    3 Idiots 2 is in development
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    Aamir Khan said so himself earlier this year
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    The sequel is shelved
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Reported by Mid-Day, denied by a source to Filmfare, no official word
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Hirani is making a film with Akshay Kumar
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    Reported only, not confirmed, still early
                  </td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    A release date or shooting schedule
                  </td>
                  <td style={{ padding: "12px 16px" }}>Nothing announced</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Supporting Context: What Aamir and Hirani Said Before</h2>
          <p>
            <strong>Aamir Khan</strong> confirmed the sequel in an interview with <strong>Amar Ujala</strong> around April 2026. He said Hirani was working on it with writer <strong>Abhijat Joshi</strong>. About the story, Aamir said:
          </p>
          <blockquote>
            &ldquo;I&apos;ve heard the story, and it&apos;s wonderful.&rdquo;
            <footer style={{ marginTop: "8px", fontSize: "13px", color: "var(--lime)", fontStyle: "normal" }}>
              — Aamir Khan in conversation with Amar Ujala (April 2026)
            </footer>
          </blockquote>
          <p>
            Glamsham reports that Hirani had earlier hinted the new story would meet the original characters again after nearly 20 years. It also reports that Aamir later said Hirani would soon narrate the final script to him. If that is correct, the project was still moving forward not long ago. Because the exact month of that comment is not matched across other outlets, it should be treated as a single-outlet report for now.
          </p>

          <h2>Why Fans Care So Much</h2>
          <p>
            <strong>3 Idiots</strong> came out in 2009 and is one of the most loved films in Hindi cinema. It was directed by Hirani and produced by Vidhu Vinod Chopra. Aamir Khan played Rancho, with <strong>R Madhavan</strong> as Farhan and <strong>Sharman Joshi</strong> as Raju. It is based on Chetan Bhagat&apos;s novel <strong>Five Point Someone</strong>, and it won Best Film at the 55th Filmfare Awards.
          </p>
          <p>
            A sequel with the same trio is the kind of news that gets people talking within minutes. That is also why every small update, true or not, gets so much attention.
          </p>

          <h2>Why Scripts Take Time With Hirani</h2>
          <p>
            Hirani is known for taking his time with scripts. A sequel to a film this loved has an extra problem: the story has to feel fresh and still match what fans remember. A long writing process does not always mean a film is dead. It can also mean the team is being careful. Of course, it can also mean the story really is stuck. Right now, only the makers know.
          </p>

          <h2>What to Watch For Next</h2>
          <p>
            The simplest way to settle this is an official word from <strong>Rajkumar Hirani</strong>, <strong>Aamir Khan</strong> or <strong>Vidhu Vinod Chopra Films</strong>. Until then, treat both the shelving claim and the denial as unconfirmed. We will update this post as soon as something official comes out.
          </p>
          <p>
            Stay with <strong>Buzz OG</strong> for the latest Bollywood updates.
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
              Related Bollywood &amp; Sequel Stories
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
                  href="/munna-bhai-3-farhad-samji-writing-script"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Munna Bhai 3 Update: Farhad Samji Writing Script as Fans Debate Hirani Franchise Future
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
                  href="/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating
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
            "3 Idiots 2",
            "3 Idiots sequel",
            "Aamir Khan",
            "Rajkumar Hirani",
            "R Madhavan",
            "Sharman Joshi",
            "Akshay Kumar",
            "Bollywood News",
            "Bollywood Sequels",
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
