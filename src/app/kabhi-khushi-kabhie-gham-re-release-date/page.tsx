import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "K3G Re-Release on December 11: Kabhi Khushi Kabhie Gham",
  description:
    "Kabhi Khushi Kabhie Gham is back in theatres on December 11 for its 25th anniversary. Check the cast, Karan Johar's message and what we know so far.",
  keywords: [
    "Kabhi Khushi Kabhie Gham re-release",
    "K3G re-release date",
    "K3G 25th anniversary",
    "Kabhi Khushi Kabhie Gham 25 years",
    "Karan Johar K3G",
    "K3G December 11",
    "K3G cast",
    "Bollywood re-release 2026",
    "Hrithik Kareena K3G ad",
    "Kabhi Khushi Kabhie Gham",
    "K3G",
    "Karan Johar",
    "Shah Rukh Khan",
    "Kajol",
    "Hrithik Roshan",
    "Kareena Kapoor Khan",
    "Amitabh Bachchan",
    "Dharma Productions",
    "Bollywood News",
    "Movie Re-release",
  ],
  alternates: {
    canonical: "/kabhi-khushi-kabhie-gham-re-release-date",
  },
  openGraph: {
    title: "K3G Re-Release on December 11: Kabhi Khushi Kabhie Gham | Buzz Originals",
    description:
      "Kabhi Khushi Kabhie Gham is back in theatres on December 11 for its 25th anniversary. Check the cast, Karan Johar's message and what we know so far.",
    url: "https://www.buzzoriginals.com/kabhi-khushi-kabhie-gham-re-release-date",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/kabhi-khushi-kabhie-gham-re-release-date.jpg",
        width: 1024,
        height: 576,
        alt: "K3G Re-Release on December 11 — Kabhi Khushi Kabhie Gham 25th Anniversary",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "K3G Re-Release on December 11: Kabhi Khushi Kabhie Gham",
    description:
      "Kabhi Khushi Kabhie Gham is back in theatres on December 11 for its 25th anniversary. Check the cast, Karan Johar's message and what we know so far.",
    images: ["/images/kabhi-khushi-kabhie-gham-re-release-date.jpg"],
  },
};

export default function KabhiKhushiKabhieGhamReReleasePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Kabhi Khushi Kabhie Gham Returns to Theatres on December 11 for Its 25th Anniversary",
    description:
      "Kabhi Khushi Kabhie Gham is back in theatres on December 11 for its 25th anniversary. Check the cast, Karan Johar's message and what we know so far.",
    image: [
      "https://www.buzzoriginals.com/images/kabhi-khushi-kabhie-gham-re-release-date.jpg",
    ],
    datePublished: "2026-12-03T10:32:00Z",
    dateModified: "2026-12-03T10:32:00Z",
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
      "@id": "https://www.buzzoriginals.com/kabhi-khushi-kabhie-gham-re-release-date",
    },
    keywords: [
      "Kabhi Khushi Kabhie Gham re-release",
      "K3G re-release date",
      "K3G 25th anniversary",
      "Karan Johar",
      "Shah Rukh Khan",
      "Kajol",
      "Hrithik Roshan",
      "Kareena Kapoor Khan",
      "Dharma Productions",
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
        name: "Kabhi Khushi Kabhie Gham Re-Release",
        item: "https://www.buzzoriginals.com/kabhi-khushi-kabhie-gham-re-release-date",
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
          <span className="text-[var(--lime)]">Kabhi Khushi Kabhie Gham Re-Release</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; MOVIES</span>
          <span className="badge pink">Re-Release: Dec 11</span>
          <span className="badge">K3G 25th Anniversary</span>
          <span className="badge">Karan Johar</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Kabhi Khushi Kabhie Gham Returns to Theatres on December 11 for Its 25th Anniversary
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
            src="/images/kabhi-khushi-kabhie-gham-re-release-date.jpg"
            alt="Kabhi Khushi Kabhie Gham (K3G) Re-Release on December 11 for 25th Anniversary"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Kabhi Khushi Kabhie Gham returns to cinemas on December 11, 2026, celebrating 25 years of the Raichands. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Kabhi%20Khushi%20Kabhie%20Gham%20Re-Releases%20on%20December%2011%20-%20https://www.buzzoriginals.com/kabhi-khushi-kabhie-gham-re-release-date"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Kabhi%20Khushi%20Kabhie%20Gham%20Returns%20to%20Theatres%20on%20December%2011%20for%20Its%2025th%20Anniversary&url=https://www.buzzoriginals.com/kabhi-khushi-kabhie-gham-re-release-date"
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
              <strong>Re-Release Date:</strong> K3G re-releases in theatres on December 11, 2026, which is a Friday.
            </li>
            <li>
              <strong>25th Anniversary Milestone:</strong> The re-release marks the film&apos;s 25th anniversary after first releasing in December 2001.
            </li>
            <li>
              <strong>Official Announcement:</strong> Karan Johar shared the news on social media through Dharma Productions.
            </li>
            <li>
              <strong>Iconic Cast:</strong> Stars Amitabh Bachchan, Jaya Bachchan, Shah Rukh Khan, Kajol, Hrithik Roshan and Kareena Kapoor Khan, with Rani Mukerji in a special role.
            </li>
            <li>
              <strong>Long-Hinted Plan:</strong> Karan had teased this 25-year re-release plan back in 2024.
            </li>
            <li>
              <strong>Rohan &amp; Poo Reunion:</strong> Hrithik and Kareena recently came together again as Rohan and Poo in an anniversary ad.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            The Raichand family is coming back to the big screen. <strong>Karan Johar</strong> has announced that{" "}
            <em>Kabhi Khushi Kabhie Gham</em> (K3G) will re-release in theatres on{" "}
            <strong>December 11, 2026</strong>, as the film completes 25 years. If you grew up watching it on TV, this will be your first chance to see it in a cinema hall.
          </p>

          <h2>What Karan Johar Said</h2>
          <p>
            Karan shared the announcement with a short, emotional note:
          </p>
          <blockquote>
            &ldquo;The love for the Raichands continues, and we&apos;re bringing them back to where they belong – the big screen! Relive the magic, the music and all the emotions as Kabhi Khushi Kabhie Gham re-releases in theatres on 11th December to celebrate its 25th anniversary.&rdquo;
          </blockquote>
          <p>
            Fans reacted quickly. Some asked for a special re-premiere with the full cast and crew. Others joked that they were ready to cry all over again.
          </p>

          <h2>K3G Re-Release Date at a Glance</h2>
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
                    Film
                  </td>
                  <td style={{ padding: "12px 16px" }}>Kabhi Khushi Kabhie Gham (2001)</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Re-release date
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    December 11, 2026
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Where
                  </td>
                  <td style={{ padding: "12px 16px" }}>Theatres</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Director
                  </td>
                  <td style={{ padding: "12px 16px" }}>Karan Johar</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Producer
                  </td>
                  <td style={{ padding: "12px 16px" }}>Yash Johar, under Dharma Productions</td>
                </tr>
                <tr style={{ background: "rgba(255, 255, 255, 0.04)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Occasion
                  </td>
                  <td style={{ padding: "12px 16px" }}>25 years of the film</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Why K3G Still Matters After 25 Years</h2>
          <p>
            The story follows the Raichand family. It deals with strict parents, big expectations, love, anger and the long road back to forgiveness. Nothing about it is small. The sets are huge, the costumes are loud, and the emotions are even louder.
          </p>
          <p>
            Over the years, the film has stayed alive in everyday life. People still quote its dialogues at family functions. Its songs still play at weddings. Its characters, especially Poo, are still copied in memes and reels. Many younger viewers have only seen it on television, so a big-screen show feels like a new experience for them.
          </p>

          <h2>Supporting Context: How the Build-Up Started</h2>
          <ul>
            <li>
              <strong>Karan hinted at this in 2024:</strong> At the trailer launch of <em>Bad Newz</em>, Karan was asked if he would bring K3G back. He said: <em>&ldquo;I feel ki jab K3G ke 25 saal honge, then I think we should re-release the film.&rdquo;</em> He also admitted that he had not watched the film in about 23 years, because he usually does not rewatch his own work. He called the trend of re-releasing old films <strong>&ldquo;fantastic&rdquo;</strong> and said it reminds everyone that Hindi cinema is special.
            </li>
            <li>
              <strong>The Hrithik–Kareena reunion:</strong> In November 2026, Hrithik Roshan and Kareena Kapoor Khan came back as Rohan and Poo in a short ad made with Karan Johar. It was shot to look like the Raichand home and recreates some famous moments from the film, with <em>&ldquo;You Are My Soniya&rdquo;</em> playing in the background. Karan also appears in it. The campaign, which is with Airbnb, invites fans to experience a Raichand House stay in Mumbai.
            </li>
            <li>
              <strong>No sequel plan:</strong> Karan has said before that he does not want to make a K3G sequel. The reason he gave was that he does not want to disturb the nostalgia people feel for the original.
            </li>
          </ul>

          <h2>Why Old Films Are Coming Back to Theatres</h2>
          <p>
            Re-releases of older Hindi films have become popular in recent years. They work for two reasons. Older viewers get to relive a film with their families. Younger viewers get to see a classic the way it was meant to be seen. With K3G, there is an extra pull because the film is tied to family time and big festive-style viewing.
          </p>

          <h2>Final Thoughts</h2>
          <p>
            Twenty-five years later, K3G still brings families together. If you plan to watch it in a theatre, mark <strong>December 11</strong> on your calendar. Book early and take your family along.
          </p>
          <p>
            Stay tuned to <strong>Buzz OG</strong> for more Bollywood news and movie updates.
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
                  href="/tedhi-hain-par-meri-hain-shooting-wrap"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Tedhi Hain Par Meri Hain: Jitendra Kumar and Mahvash Finish Shooting Their Romantic Comedy
                </Link>
              </li>
              <li>
                <Link
                  href="/karan-johar-kareena-kapoor-diwali-pout-pic"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Karan Johar and Kareena Kapoor’s Diwali Pout Picture Goes Viral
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
            "KabhiKhushiKabhieGham",
            "K3G",
            "KaranJohar",
            "ShahRukhKhan",
            "Kajol",
            "HrithikRoshan",
            "KareenaKapoorKhan",
            "AmitabhBachchan",
            "DharmaProductions",
            "BollywoodNews",
            "MovieReRelease",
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
