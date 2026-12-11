import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Orry Reacts to Sara Ali Khan on Koffee With Karan 9",
  description:
    "Sara Ali Khan said she regrets introducing Orry to her family on Koffee With Karan 9. Orry replied, “Game has only just begun.” Here is the full story.",
  keywords: [
    "Orry Sara Ali Khan",
    "Orry Sara Ali Khan fight",
    "Sara Ali Khan Orry fallout",
    "Koffee With Karan 9",
    "Sara Ali Khan KWK 9",
    "Ibrahim Ali Khan Orry",
    "Orry game has only just begun",
    "Orry latest news",
    "Amrita Singh Orry",
    "Bollywood gossip",
    "Orry",
    "Sara Ali Khan",
    "Ibrahim Ali Khan",
    "Amrita Singh",
    "Karan Johar",
    "Khatron Ke Khiladi 15",
    "Bollywood News",
  ],
  alternates: {
    canonical: "/orry-reacts-sara-ali-khan-koffee-with-karan-9",
  },
  openGraph: {
    title: "Orry Reacts to Sara Ali Khan on Koffee With Karan 9 | Buzz Originals",
    description:
      "Sara Ali Khan said she regrets introducing Orry to her family on Koffee With Karan 9. Orry replied, “Game has only just begun.” Here is the full story.",
    url: "https://www.buzzoriginals.com/orry-reacts-sara-ali-khan-koffee-with-karan-9",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/orry-reacts-sara-ali-khan-koffee-with-karan-9.jpg",
        width: 1024,
        height: 576,
        alt: "Orry Reacts to Sara Ali Khan and Ibrahim Ali Khan on Koffee With Karan 9",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orry Reacts to Sara Ali Khan on Koffee With Karan 9",
    description:
      "Sara Ali Khan said she regrets introducing Orry to her family on Koffee With Karan 9. Orry replied, “Game has only just begun.” Here is the full story.",
    images: ["/images/orry-reacts-sara-ali-khan-koffee-with-karan-9.jpg"],
  },
};

export default function OrryReactsSaraAliKhanKwk9Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Orry Says “Game Has Only Just Begun” After Sara and Ibrahim Ali Khan Speak on Koffee With Karan 9",
    description:
      "Sara Ali Khan said she regrets introducing Orry to her family on Koffee With Karan 9. Orry replied, “Game has only just begun.” Here is the full story.",
    image: [
      "https://www.buzzoriginals.com/images/orry-reacts-sara-ali-khan-koffee-with-karan-9.jpg",
    ],
    datePublished: "2026-12-11T06:59:00Z",
    dateModified: "2026-12-11T06:59:00Z",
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
        "https://www.buzzoriginals.com/orry-reacts-sara-ali-khan-koffee-with-karan-9",
    },
    keywords: [
      "Orry Sara Ali Khan",
      "Orry Sara Ali Khan fight",
      "Sara Ali Khan Orry fallout",
      "Koffee With Karan 9",
      "Sara Ali Khan KWK 9",
      "Ibrahim Ali Khan Orry",
      "Orry game has only just begun",
      "Amrita Singh Orry",
      "Bollywood gossip",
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
        name: "Orry Reacts to Sara Ali Khan",
        item:
          "https://www.buzzoriginals.com/orry-reacts-sara-ali-khan-koffee-with-karan-9",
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
          <span className="text-[var(--lime)]">Orry Reacts to Sara Ali Khan</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; GOSSIP</span>
          <span className="badge pink">KWK 9 Fallout</span>
          <span className="badge">Orry · Sara Ali Khan</span>
          <span className="badge">Ibrahim Ali Khan</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Orry Says &ldquo;Game Has Only Just Begun&rdquo; After Sara and Ibrahim Ali Khan Speak on Koffee With Karan 9
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-11">December 11, 2026</time>
          <span>◆</span>
          <span>5 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; GOSSIP</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/orry-reacts-sara-ali-khan-koffee-with-karan-9.jpg"
            alt="Orry Reacts to Sara Ali Khan and Ibrahim Ali Khan on Koffee With Karan 9"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Ibrahim Ali Khan, Sara Ali Khan and Orry. After the siblings addressed the fallout on Koffee With Karan Season 9, Orry responded in his Instagram comments. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Orry%20Reacts%20to%20Sara%20Ali%20Khan%20on%20Koffee%20With%20Karan%209%20-%20https://www.buzzoriginals.com/orry-reacts-sara-ali-khan-koffee-with-karan-9"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Orry%20Says%20%22Game%20Has%20Only%20Just%20Begun%22%20After%20Sara%20and%20Ibrahim%20Ali%20Khan%20Speak%20on%20Koffee%20With%20Karan%209&url=https://www.buzzoriginals.com/orry-reacts-sara-ali-khan-koffee-with-karan-9"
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
              <strong>Sara&apos;s Regret:</strong> Sara Ali Khan said on <strong>Koffee With Karan 9</strong> that she regrets introducing Orry to her mother and brother.
            </li>
            <li>
              <strong>Ibrahim&apos;s One Word:</strong> Ibrahim Ali Khan first said &ldquo;no comment&rdquo;, then called Orry &ldquo;irrelevant&rdquo; in the rapid-fire round.
            </li>
            <li>
              <strong>Orry Fires Back:</strong> Orry replied to a fan comment on Instagram, writing that the &ldquo;game has only just begun&rdquo;.
            </li>
            <li>
              <strong>Liking Critics&apos; Comments:</strong> India TV reports that Orry also liked many comments on his post, including ones that criticised him.
            </li>
            <li>
              <strong>Month-by-Month Escalation:</strong> The fallout became public in January 2026 and has grown through interviews, podcasts and Instagram posts since then.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Orry</strong> has answered <strong>Sara Ali Khan</strong> and <strong>Ibrahim Ali Khan</strong>, and it does not sound like he is ready to let this go. The siblings spoke about him on <strong>Koffee With Karan 9</strong> this week. Soon after, an Instagram user told Orry to leave them alone. His reply: the story is far from over. Here is everything that happened, and how this fight got here.
          </p>

          <h2>What Ibrahim Said About Orry on KWK 9</h2>
          <p>
            Karan Johar brought up Orry&apos;s remarks about the Ali Khan family, and Ibrahim was the first to get the question.
          </p>
          <p>
            He did not want to get into it. &ldquo;Let&apos;s go on the high road and say, no comment. I don&apos;t waste my time with these kinds of things. Okay, I am joking. No comment!&rdquo; he said.
          </p>
          <p>
            Then came the rapid-fire round. When Karan asked him to describe Orry in one word, Ibrahim said, &ldquo;Irrelevant.&rdquo; Free Press Journal also reports that he accused Orry of spreading rumours.
          </p>

          <h2>What Sara Ali Khan Said About Orry</h2>
          <p>
            Ibrahim passed the question to his sister, and Sara gave the longer answer. She sounded more sad than angry.
          </p>
          <p>
            She said Orry was a good friend to her, and that she feels &ldquo;a slight sense of sorriness for inflicting him on my family&rdquo;. She also said that bringing him into her mother&apos;s and brother&apos;s lives may have been a mistake.
          </p>
          <p>
            She ended with:
          </p>
          <blockquote>
            &ldquo;I wish him the best, and I wish him peace and distance from me.&rdquo;
          </blockquote>

          <h2>Orry&apos;s Reply: &ldquo;Game Has Only Just Begun&rdquo;</h2>
          <p>
            The answer from Orry&apos;s side came within a day or so, and it came in the comments section.
          </p>
          <p>
            On his latest Instagram post, a user wrote: &ldquo;They ended you with so much grace… Now leave them alone.&rdquo;
          </p>
          <p>
            Orry replied:
          </p>
          <blockquote>
            &ldquo;If they ended me, whh would they have to tell me to leave them alone? Game has only just begun and they have opened the door to it (sic).&rdquo;
          </blockquote>
          <p>
            India TV also noticed that he liked a lot of the comments under that post. That included comments that made fun of him, like &ldquo;Ibrahim cooked you&rdquo; and &ldquo;Orry need a response reel asap.&rdquo; Other users were harsher, and some brought up an allegation that Orry had mocked someone&apos;s disability. That claim comes only from fan comments, and we have not seen it confirmed anywhere.
          </p>

          <h2>How the Sara Ali Khan and Orry Fight Started</h2>
          <p>
            If you are catching up, this is the timeline as reported so far.
          </p>
          <ul>
            <li>
              <strong>Before the fight:</strong> Sara and Orry were often seen together at parties, holidays and events. Orry has said they became friends in college. In a 2023 Reddit AMA, he said they drifted apart after graduation and got close again during the pandemic.
            </li>
            <li>
              <strong>January 2026:</strong> Orry posted an Instagram Reel about the &ldquo;3 worst names&rdquo;. He did not name anyone, but social media users guessed he meant Sara, her mother <strong>Amrita Singh</strong> and actor <strong>Palak Tiwari</strong>. The post was later deleted. Sara and Ibrahim unfollowed Orry, while Orry says he had unfollowed them long before.
            </li>
            <li>
              <strong>The interviews:</strong> On a show hosted by Neha Dhupia and Angad Bedi, Orry named Sara and Amrita when asked about the most famous person he had unfollowed or blocked. He said: &ldquo;Uska maa ne mujhe bohot daanta. Amrita Ali Khan. So I unfollowed her too.&rdquo; In another interview, quoted by Hindustan Times, he said: &ldquo;Pretending to be friends with Sara means pretending to be ok with the trauma her mother put me through and I just don&apos;t think I can do that anymore.&rdquo;
            </li>
            <li>
              <strong>The digs at Sara&apos;s career:</strong> Replying to a joke question on Instagram about what was holding something together, Orry wrote: &ldquo;Sara Ali Khan&apos;s hits.&rdquo; Later, ahead of <strong>Khatron Ke Khiladi 15</strong>, where he is a contestant, he joked: &ldquo;If Rohit Shetty could do it for her, he could definitely do it for me.&rdquo;
            </li>
            <li>
              <strong>The Ibrahim comment:</strong> On Elvish Yadav&apos;s podcast, Orry reportedly called Ibrahim &ldquo;besharam&rdquo;, which set off another round of online fights.
            </li>
          </ul>

          <h2>Supporting Context: Why This Episode Matters to Fans</h2>
          <p>
            Sara and Ibrahim are the children of Saif Ali Khan and Amrita Singh. Their parents separated in 2004, when Sara was nine and Ibrahim was three. On the show, Karan pointed out that Sara became a &ldquo;second mom&rdquo; to her younger brother.
          </p>
          <p>
            That is why the Orry questions landed the way they did. Many of Orry&apos;s remarks were about Amrita Singh, and Sara answered with that in mind.
          </p>
          <p>
            The same episode had a few other talked-about moments. Ibrahim spoke about online trolling over his acting and said he wears a hearing aid. Sara and Ibrahim also joked about his sweet message to Alia Bhatt. Karan Johar apologised to Ibrahim for how his film debut went.
          </p>
          <p>
            The episode is streaming on <strong>JioHotstar</strong>.
          </p>

          <h2>What to Watch Next</h2>
          <p>
            Orry&apos;s &ldquo;game&rdquo; line is a big promise, and fans are already asking for a response reel. Whether he follows through, or whether Sara and Ibrahim stay quiet, is the thing to watch from here. We will update this post if either side says more.
          </p>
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
              Related KWK 9 &amp; Orry Stories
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
                  href="/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating
                </Link>
              </li>
              <li>
                <Link
                  href="/orry-sara-ali-khan-disappeared-friendship-fallout"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Orry on His Fallout With Sara Ali Khan: Why the Friendship Disappeared
                </Link>
              </li>
              <li>
                <Link
                  href="/ibrahim-ali-khan-palak-tiwari-breakup"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Ibrahim Ali Khan and Palak Tiwari Breakup Buzz: What Reports Say
                </Link>
              </li>
              <li>
                <Link
                  href="/orry-halloween-2026-janhvi-khushi-kapoor-competition"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Orry Names Janhvi and Khushi Kapoor as His Biggest Halloween Competition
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
            "Orry",
            "Sara Ali Khan",
            "Ibrahim Ali Khan",
            "Koffee With Karan 9",
            "Amrita Singh",
            "Karan Johar",
            "Khatron Ke Khiladi 15",
            "Bollywood News",
            "Bollywood Gossip",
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
