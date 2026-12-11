import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Panchayat Season 5 Review: Story, Cast, Ratings & Verdict",
  description:
    "Panchayat Season 5 review: story, cast, what works, what doesn't, critic ratings and whether the new Phulera season is worth your time. Read now.",
  keywords: [
    "Panchayat Season 5 review",
    "Panchayat 5 review",
    "Panchayat Season 5 rating",
    "Panchayat Season 5 cast",
    "Panchayat Season 5 story",
    "Panchayat 5 Prime Video",
    "Sachiv Ji Rinki love story",
    "is Panchayat Season 5 worth watching",
    "Panchayat Season 5 release date",
    "Panchayat Season 5 critics review",
    "Panchayat Season 5",
    "Panchayat 5 Review",
    "Prime Video",
    "Jitendra Kumar",
    "Neena Gupta",
    "Raghubir Yadav",
    "Sanvikaa",
    "TVF",
    "Web Series Review",
    "OTT News",
    "Sachiv Ji",
    "Phulera",
  ],
  alternates: {
    canonical: "/panchayat-season-5-review",
  },
  openGraph: {
    title: "Panchayat Season 5 Review: Story, Cast, Ratings & Verdict | Buzz Originals",
    description:
      "Panchayat Season 5 review: story, cast, what works, what doesn't, critic ratings and whether the new Phulera season is worth your time. Read now.",
    url: "https://www.buzzoriginals.com/panchayat-season-5-review",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/panchayat-season-5-review.jpg",
        width: 1024,
        height: 576,
        alt: "Panchayat Season 5 Review — Story, Cast, Critic Ratings & Is It Worth Watching?",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Panchayat Season 5 Review: Story, Cast, Ratings & Verdict",
    description:
      "Panchayat Season 5 review: story, cast, what works, what doesn't, critic ratings and whether the new Phulera season is worth your time. Read now.",
    images: ["/images/panchayat-season-5-review.jpg"],
  },
};

export default function PanchayatSeason5ReviewPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Panchayat Season 5 Review: Story, Cast, Critic Ratings and Is It Worth Watching?",
    description:
      "Panchayat Season 5 review: story, cast, what works, what doesn't, critic ratings and whether the new Phulera season is worth your time. Read now.",
    image: ["https://www.buzzoriginals.com/images/panchayat-season-5-review.jpg"],
    datePublished: "2026-12-03T09:35:00Z",
    dateModified: "2026-12-03T09:35:00Z",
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
      "@id": "https://www.buzzoriginals.com/panchayat-season-5-review",
    },
    keywords: [
      "Panchayat Season 5 review",
      "Panchayat 5 review",
      "Panchayat Season 5 rating",
      "Panchayat Season 5 cast",
      "Panchayat Season 5 story",
      "Prime Video",
      "Jitendra Kumar",
      "TVF",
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
        name: "Web Series",
        item: "https://www.buzzoriginals.com/web-series",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Panchayat Season 5 Review",
        item: "https://www.buzzoriginals.com/panchayat-season-5-review",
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

      <Header activeNav="Web Series" />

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
          <Link href="/web-series" className="hover:text-[var(--lime)] transition-colors">
            Web Series
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Panchayat Season 5 Review</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ SERIES REVIEW</span>
          <span className="badge pink">2.5 – 3.5 / 5 Critics Split</span>
          <span className="badge">Panchayat Season 5</span>
          <span className="badge">Prime Video</span>
          <span className="badge">Jitendra Kumar</span>
          <span className="badge">TVF</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Panchayat Season 5 Review: Story, Cast, Critic Ratings and Is It Worth Watching?
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-03">December 3, 2026</time>
          <span>◆</span>
          <span>5 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">WEB SERIES REVIEW</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/panchayat-season-5-review.jpg"
            alt="Panchayat Season 5 Review — Story, Cast, Critic Ratings and Is It Worth Watching?"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Panchayat Season 5 is now streaming on Amazon Prime Video with 8 episodes centered on Sachiv Ji, Rinki, and post-election Phulera. (Photo: Buzz Originals / Prime Video)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Review:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Panchayat%20Season%205%20Review:%20Story,%20Cast,%20Ratings%20%26%20Verdict%20-%20https://www.buzzoriginals.com/panchayat-season-5-review"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Panchayat%20Season%205%20Review:%20Story,%20Cast,%20Ratings%20%26%20Verdict&url=https://www.buzzoriginals.com/panchayat-season-5-review"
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
              <strong>Now Streaming:</strong> <em>Panchayat Season 5</em> started streaming on Prime Video on <strong>December 3, 2026</strong>.
            </li>
            <li>
              <strong>Format &amp; Crew:</strong> It has <strong>eight episodes</strong> and is directed by <strong>Deepak Kumar Mishra</strong>.
            </li>
            <li>
              <strong>Romance Takes Center Stage:</strong> The new season mostly focuses on the <strong>Sachiv Ji and Rinki love story</strong>, and village politics takes a back seat.
            </li>
            <li>
              <strong>New Village Leadership:</strong> <strong>Kranti Devi</strong> is now the Pradhan after Manju Devi lost the election in Season 4.
            </li>
            <li>
              <strong>Split Critic Verdict:</strong> Critics are split. Ratings range from <strong>2.5 to 3.5 stars</strong> in the reviews checked.
            </li>
            <li>
              <strong>Cast Shines, Pacing Drags:</strong> Most reviewers agree on two things: the cast is excellent, and the season runs longer than it needs to.
            </li>
            <li>
              <strong>Standout Episode:</strong> The <strong>Holi sequence in the third episode</strong> is one of the most praised parts.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            Phulera is back. <strong>Panchayat Season 5</strong> is now streaming on{" "}
            <strong>Prime Video</strong>, and fans have already started asking one big thing: is it as good as the old seasons?
          </p>

          <p>
            The early reviews are mixed. Some critics enjoyed the warm village feel and the{" "}
            <strong>Sachiv Ji and Rinki love story</strong>. Others felt the show is getting slow and a bit tired. Here is a simple breakdown of the story, the cast, what is working, what is not, and what critics are saying.
          </p>

          <h2>Quick Facts</h2>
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
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>Show</td>
                  <td style={{ padding: "12px 16px" }}>Panchayat Season 5</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>Platform</td>
                  <td style={{ padding: "12px 16px" }}>Amazon Prime Video</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Release date
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    December 3, 2026
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>Episodes</td>
                  <td style={{ padding: "12px 16px" }}>8</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>Director</td>
                  <td style={{ padding: "12px 16px" }}>Deepak Kumar Mishra</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>Producer</td>
                  <td style={{ padding: "12px 16px" }}>The Viral Fever (TVF)</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>Music</td>
                  <td style={{ padding: "12px 16px" }}>Anurag Saikia</td>
                </tr>
                <tr>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Availability
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    India and over 240 countries and territories
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>What Is Panchayat Season 5 About?</h2>
          <p>
            The story starts right after the Season 4 election. <strong>Manju Devi</strong> and{" "}
            <strong>Pradhan Ji (Brij Bhushan Dubey)</strong> lost. <strong>Kranti Devi</strong>, wife of{" "}
            <strong>Banrakas (Bhushan)</strong>, won and is the new Pradhan.
          </p>
          <p>
            Losing the election hits Pradhan Ji hard. As per India TV&apos;s review, he is so upset that he stays inside his house and does not step out. The village power balance has also changed, and Banrakas now has more influence.
          </p>
          <p>
            Meanwhile, <strong>Abhishek Tripathi</strong>, better known as Sachiv Ji, is caught between two things. One is his MBA dream, and the season shows him preparing for an interview. The other is his relationship with <strong>Rinki</strong>, who is the daughter of the former Pradhan. Outlook India points out that Sachiv Ji struggles to tell Rinki what he feels about their future. He also practises how he will talk to her father about marriage.
          </p>
          <p>
            The big question that runs through all eight episodes is simple: will Sachiv Ji and Rinki get their happy ending? The answer comes in the last episode, so we are not spoiling it here.
          </p>

          <h2>Who Is in the Cast?</h2>
          <ul>
            <li><strong>Jitendra Kumar</strong> as Abhishek Tripathi (Sachiv Ji)</li>
            <li><strong>Neena Gupta</strong> as Manju Devi</li>
            <li><strong>Raghubir Yadav</strong> as Brij Bhushan Dubey (Pradhan Ji)</li>
            <li><strong>Sunita Rajwar</strong> as Kranti Devi</li>
            <li><strong>Durgesh Kumar</strong> as Banrakas (Bhushan)</li>
            <li><strong>Faisal Malik</strong> as Prahlad</li>
            <li><strong>Chandan Roy</strong> as Vikas</li>
            <li><strong>Sanvikaa</strong> as Rinki</li>
            <li><strong>Ashok Pathak</strong> as Binod</li>
          </ul>

          <h2>What Is Working in Panchayat 5</h2>
          <ul>
            <li>
              <strong>The cast:</strong> With such a strong group of actors, even simple scenes become fun to watch. India TV says Jitendra Kumar shows a more angry, heartbroken side of Sachiv Ji this time, and it works. Faisal Malik&apos;s emotional scenes and comic timing also get a mention.
            </li>
            <li>
              <strong>The Holi sequence:</strong> Both Free Press Journal and Outlook India single this out. FPJ calls it the highlight of the show, and it features a song for Udit Narayan fans in episode three. Outlook says the colour moment between Sachiv Ji and Rinki adds a sweet romantic touch.
            </li>
            <li>
              <strong>The real look and feel:</strong> The costumes, locations and art direction feel natural, not fake or over-edited. FPJ called this a breath of fresh air in the age of heavy CGI.
            </li>
            <li>
              <strong>Emotional family moments:</strong> India TV highlights the scenes where parents worry before sending their daughter to her new home, and the way Pradhan Ji reacts to his daughter&apos;s love marriage. The review says these scenes feel very real and relatable.
            </li>
          </ul>

          <h2>What Is Not Working</h2>
          <ul>
            <li>
              <strong>It is too long:</strong> Both Free Press Journal and India TV say the story could have been shorter. FPJ feels it needed two fewer episodes, and India TV feels six would have been enough. FPJ also says some scenes drag on, like the fan-cleaning scene.
            </li>
            <li>
              <strong>Too much love story, too little panchayat:</strong> The show is named after the village council, but FPJ says the political side is pushed into the background. This is one of the main complaints.
            </li>
            <li>
              <strong>Uneven writing:</strong> FPJ says Raghubir Yadav is let down by his role, which changes in tone too suddenly after the first episode. It also says Neena Gupta fans may feel let down as she gets less screen time.
            </li>
            <li>
              <strong>A slow start:</strong> Hindi outlets Patrika and Amar Ujala both mention in their review headlines that the story takes time to pick up. India TV says things get really interesting only after the fourth episode.
            </li>
            <li>
              <strong>The songs:</strong> India TV feels the songs do not leave much impact and sometimes feel forced into the story. The soundtrack by <strong>Anurag Saikia</strong> includes tracks like <em>&ldquo;Rang Dali Re&rdquo;</em>, <em>&ldquo;Manwa Na Maane&rdquo;</em>, <em>&ldquo;Panchayat Reimorph&rdquo;</em> and <em>&ldquo;Tomorrow Is Mine&rdquo;</em>.
            </li>
          </ul>

          <h2>What Are Critics Saying? Ratings at a Glance</h2>
          <div className="overflow-x-auto my-6">
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "rgba(255, 255, 255, 0.03)",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "rgba(223, 255, 0, 0.08)",
                    borderBottom: "1px solid rgba(223, 255, 0, 0.2)",
                  }}
                >
                  <th
                    style={{
                      padding: "14px 16px",
                      textAlign: "left",
                      color: "var(--lime)",
                      fontFamily: "var(--font-space-mono)",
                      fontSize: "13px",
                    }}
                  >
                    Outlet
                  </th>
                  <th
                    style={{
                      padding: "14px 16px",
                      textAlign: "left",
                      color: "var(--lime)",
                      fontFamily: "var(--font-space-mono)",
                      fontSize: "13px",
                    }}
                  >
                    Rating
                  </th>
                  <th
                    style={{
                      padding: "14px 16px",
                      textAlign: "left",
                      color: "var(--lime)",
                      fontFamily: "var(--font-space-mono)",
                      fontSize: "13px",
                    }}
                  >
                    Overall feel
                  </th>
                </tr>
              </thead>
              <tbody style={{ fontSize: "14.5px" }}>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>India TV</td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    3.5 / 5
                  </td>
                  <td style={{ padding: "12px 16px", color: "#d4d4d8" }}>
                    Warm and entertaining, a bit long
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>NDTV</td>
                  <td style={{ padding: "12px 16px", color: "var(--lime)", fontWeight: "bold" }}>
                    3.5 / 5
                  </td>
                  <td style={{ padding: "12px 16px", color: "#d4d4d8" }}>
                    Says Phulera is still worth a visit
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#fff" }}>
                    Free Press Journal
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--magenta)", fontWeight: "bold" }}>
                    2.5 / 5
                  </td>
                  <td style={{ padding: "12px 16px", color: "#d4d4d8" }}>
                    Strong acting, but falls short of old seasons; a one-time watch
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <em>The Telegraph</em> and <em>Indian Express</em> also hint at the same split. They talk about the show&apos;s old charm but also wonder if the magic is fading, and say tiredness has crept in. This is not new. Season 4 reviews also spoke about signs of fatigue, so some critics have felt this for a while.
          </p>

          <h2>Jitendra Kumar&apos;s Take</h2>
          <p>
            At the Season 5 trailer launch on the Panchayat set in Sehore, Madhya Pradesh,{" "}
            <strong>Jitendra Kumar</strong> spoke to DNA India about how fans treat him like the real Sachiv Ji. He said fans often come to him with their problems:
          </p>
          <blockquote>
            &ldquo;Main sach ka sachiv nahi hu, bas ek actor hu jo sachiv ka role kar raha hu.&rdquo;
          </blockquote>
          <p>
            When he was asked if he would like to lead a film on <em>Panchayat</em>, he laughed and said:
          </p>
          <blockquote>
            &ldquo;Jitna zyada milta rahe, utna acha hai.&rdquo;
          </blockquote>

          <h2>Supporting Context: Where Did Season 4 End?</h2>
          <p>
            If you need a quick refresher before watching, here is what you need to know:
          </p>
          <ul>
            <li>
              <strong>Manju Devi</strong> lost the Panchayat election, and <strong>Kranti Devi</strong> became the new Pradhan.
            </li>
            <li>
              <strong>Abhishek</strong> had cleared the CAT exam, which opened the door to an MBA.
            </li>
            <li>
              <strong>Prahlad</strong> was offered a chance to contest an MLA election.
            </li>
            <li>
              <strong>Abhishek and Rinki</strong> had grown closer but kept their relationship quiet.
            </li>
          </ul>
          <p>
            The Season 5 trailer, which came out in late November, hinted at all of these threads. It also teased that Rinki&apos;s father may find out about the relationship.
          </p>

          <h2>Is Panchayat Season 5 Worth Watching?</h2>
          <p>
            Based on the reviews, <strong>yes, if you love Phulera and its people</strong>. You will get the same warm, simple village feel, great acting, and a love story that finally moves forward.
          </p>
          <p>
            But go in with the right expectations. If you want sharp village politics and fresh jokes like the early seasons, you may feel it is slower and longer than needed. Critics call it comforting and well acted, but not the strongest season.
          </p>

          <h2>Final Words</h2>
          <p>
            <em>Panchayat Season 5</em> is like going back to your village home. It is warm, familiar and full of people you love, but it also moves slowly. The cast keeps it going, and the Sachiv Ji and Rinki track gives fans the closure they have waited for.
          </p>
          <p>
            Follow <strong>Buzz OG</strong> for more OTT news, web series reviews and entertainment updates.
          </p>

          {/* Related Stories */}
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
              Related Web Series &amp; OTT Scoops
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
                  href="/panchayat-season-5-release-date-3-december"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Panchayat Season 5 Is Streaming Today: Here Is Everything to Know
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
                  href="/student-of-the-year-after-dark-review"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Student of the Year: After Dark Review – Shanaya Kapoor’s Dark Campus Thriller Gets Mixed Reactions
                </Link>
              </li>
              <li>
                <Link
                  href="/chandan-roy-aakhri-ride-interview"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Chandan Roy Says His Mumbai Struggles Helped Him Play a Desperate Cab Driver in Aakhri Ride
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
            "Panchayat Season 5",
            "Panchayat 5 Review",
            "Prime Video",
            "Jitendra Kumar",
            "Neena Gupta",
            "Raghubir Yadav",
            "Sanvikaa",
            "TVF",
            "Web Series Review",
            "OTT News",
            "Sachiv Ji",
            "Phulera",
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
