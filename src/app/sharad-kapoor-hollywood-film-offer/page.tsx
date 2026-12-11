import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sharad Kapoor Update: Hollywood Offer, 99.9% Recovery",
  description:
    "Sharad Kapoor says he is 99.9% recovered and has a Hollywood film offer. Here is the latest on his health, his comeback, and what girlfriend Mansi said.",
  keywords: [
    "Sharad Kapoor Hollywood film",
    "Sharad Kapoor health update",
    "Sharad Kapoor viral video",
    "Sharad Kapoor Josh",
    "Sharad Kapoor girlfriend Mansi",
    "Sharad Kapoor news",
    "Bollywood news",
    "Sharad Kapoor 99.9% fine",
    "Sharad Kapoor Mansi Kapoor",
    "Sharad Kapoor comeback",
    "AICWA Sharad Kapoor",
    "Sonu Sood Sharad Kapoor",
  ],
  alternates: {
    canonical: "/sharad-kapoor-hollywood-film-offer",
  },
  openGraph: {
    title: "Sharad Kapoor Update: Hollywood Offer, 99.9% Recovery | Buzz Originals",
    description:
      "Sharad Kapoor says he is 99.9% recovered and has a Hollywood film offer. Here is the latest on his health, his comeback, and what girlfriend Mansi said.",
    url: "https://www.buzzoriginals.com/sharad-kapoor-hollywood-film-offer",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/sharad-kapoor-hollywood-film-offer.jpg",
        width: 1024,
        height: 576,
        alt: "Sharad Kapoor Update — Hollywood Offer, 99.9% Recovery and Girlfriend Mansi Speaks",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharad Kapoor Update: Hollywood Offer, 99.9% Recovery",
    description:
      "Sharad Kapoor says he is 99.9% recovered and has a Hollywood film offer. Here is the latest on his health, his comeback, and what girlfriend Mansi said.",
    images: ["/images/sharad-kapoor-hollywood-film-offer.jpg"],
  },
};

export default function SharadKapoorHollywoodPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Sharad Kapoor Update: Hollywood Offer, 99.9% Recovery and Girlfriend Mansi Speaks",
    description:
      "Sharad Kapoor says he is 99.9% recovered and has a Hollywood film offer. Here is the latest on his health, his comeback, and what girlfriend Mansi said.",
    image: [
      "https://www.buzzoriginals.com/images/sharad-kapoor-hollywood-film-offer.jpg",
    ],
    datePublished: "2026-11-16T06:28:00Z",
    dateModified: "2026-12-07T05:21:00Z",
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
      "@id": "https://www.buzzoriginals.com/sharad-kapoor-hollywood-film-offer",
    },
    keywords: [
      "Sharad Kapoor Hollywood film",
      "Sharad Kapoor health update",
      "Sharad Kapoor viral video",
      "Sharad Kapoor Josh",
      "Sharad Kapoor girlfriend Mansi",
      "Sharad Kapoor news",
      "Bollywood news",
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
        name: "Sharad Kapoor Update",
        item: "https://www.buzzoriginals.com/sharad-kapoor-hollywood-film-offer",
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
          <span className="text-[var(--lime)]">Sharad Kapoor Update</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ HEALTH &amp; COMEBACK UPDATE</span>
          <span className="badge pink">99.9% Fine</span>
          <span className="badge">Sharad Kapoor</span>
          <span className="badge">Hollywood Offer</span>
          <span className="badge">Bollywood News</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Sharad Kapoor Update: Hollywood Offer, 99.9% Recovery and Girlfriend Mansi Speaks
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <span>
            Updated <time dateTime="2026-12-07">December 7, 2026</time> (Published November 16, 2026)
          </span>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD UPDATE</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/sharad-kapoor-hollywood-film-offer.jpg"
            alt="Sharad Kapoor Update — Hollywood Offer, 99.9% Recovery and Girlfriend Mansi Speaks"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Sharad Kapoor says he is 99.9% recovered after his viral work appeal and upcoming January Hollywood offer, while girlfriend Mansi Kapoor shared details about their life together. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Sharad%20Kapoor%20Update%3A%20Hollywood%20Offer%2C%2099.9%25%20Recovery%20-%20https://www.buzzoriginals.com/sharad-kapoor-hollywood-film-offer"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Sharad%20Kapoor%20Update%3A%20Hollywood%20Offer%2C%2099.9%25%20Recovery%20and%20Girlfriend%20Mansi%20Speaks&url=https://www.buzzoriginals.com/sharad-kapoor-hollywood-film-offer"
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
              <strong>99.9% Recovery Update:</strong> In a new video posted on Bejuban Trust&apos;s Instagram alongside founder Hema Chaudhary, Sharad Kapoor says he is 99.9% fine and will return soon.
            </li>
            <li>
              <strong>Hollywood Offer &amp; Bollywood Loyalty:</strong> Sharad told HT City he has a Hollywood film offer planned for January, while asserting he is not leaving Bollywood.
            </li>
            <li>
              <strong>Industry Support:</strong> Shah Rukh Khan, Salman Khan, Sonu Sood (who met him and helped with medical support), and AICWA have backed the actor.
            </li>
            <li>
              <strong>Health &amp; Injury:</strong> Opened up about spending two to three years bedridden, depression after a 2024 harassment case, and a Barcelona football leg injury.
            </li>
            <li>
              <strong>Girlfriend Mansi Speaks:</strong> Mansi Kapoor told Bombay Times about their 17-year age gap, their Bandra home, their son Eklavya, and Sharad&apos;s private addiction treatment.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Sharad Kapoor</strong> is still one of the most talked-about names in Bollywood this month. His video asking for work went viral. Then came news of a Hollywood offer. Now he has shared a health update, and his girlfriend has opened up about their life together.
          </p>

          <h2>Who Is Sharad Kapoor?</h2>
          <p>
            Fans know Sharad from <strong>Josh (2000)</strong>, where he played a negative role opposite <strong>Shah Rukh Khan</strong> and <strong>Aishwarya Rai Bachchan</strong>. Known to many moviegoers for his standout turns in films like <strong>Dastak</strong> (1996), <strong>LOC Kargil</strong>, <strong>Hathyar</strong>, <strong>Aankhen</strong>, and <strong>Lakshya</strong>, he has been away from the screen for some time.
          </p>

          <h2>The Viral Video and Hollywood Offer</h2>
          <p>
            In his viral video, Sharad spoke about his personal and work struggles. He asked people he had worked with to help him find work. Many viewers thought he was in money trouble.
          </p>
          <p>
            Later, in an interview with <strong>HT City</strong>, he said he has a Hollywood film offer and plans to start in January. The film and studio have not been named.
          </p>
          <p>
            He also said he is not leaving Bollywood. &ldquo;This is my country,&rdquo; he said, adding that things would get back on track once he recovers fully.
          </p>
          <blockquote>
            &ldquo;I&apos;ve already got an offer for a Hollywood film, which I&apos;m going to start in January. I am also going to continue working on Bollywood projects. This is my country. As soon as I recover fully in two months, things will get back on track.&rdquo;
            <footer style={{ marginTop: "8px", fontSize: "13px", color: "var(--lime)", fontStyle: "normal" }}>
              — Sharad Kapoor in conversation with HT City
            </footer>
          </blockquote>
          <p>
            He cleared up the money talk too. He said he lived in New York for seven years, came back only a year ago, and does not need monetary help. His video was not meant to badmouth anyone, he said, because the industry feels like family.
          </p>

          <h2>New Health Update: &ldquo;99.9% Fine&rdquo;</h2>
          <p>
            Sharad has now shared a fresh video update. In it, he says he is <strong>99.9% fine</strong> and will be back on screen soon. According to <strong>Bharat Express</strong>, the video was posted on the Instagram account of <strong>Bejuban Trust</strong>, and its founder <strong>Hema Chaudhary</strong> appears with him.
          </p>
          <p>
            He also thanked fans for their love and said messages are coming in from Chennai, Bengal, Gujarat, the US and even Pakistan.
          </p>
          <p>
            He has not shared any official details about a new project yet.
          </p>

          <h2>Who Has Backed Him?</h2>
          <ul>
            <li>
              <strong>Shah Rukh Khan:</strong> Sharad said in an interview that SRK spoke to him and told him he was with him. He also said SRK would talk to his son Aryan Khan about him.
            </li>
            <li>
              <strong>Salman Khan:</strong> Reports say Salman called Sharad and offered help.
            </li>
            <li>
              <strong>Sonu Sood:</strong> Earlier, a meeting was only planned. Reports now say Sonu has met Sharad and helped with medical support.
            </li>
            <li>
              <strong>AICWA:</strong> The All Indian Cine Workers Association asked filmmakers, producers, casting directors, OTT platforms and TV channels to give him work.
            </li>
          </ul>

          <h2>Health, Depression and the Injury</h2>
          <p>
            In his earlier video, Sharad said he had been bedridden for two to three years. He also spoke about a 2024 sexual harassment case filed against him by Mumbai Police. He said the allegations left him feeling very low and he went into depression.
          </p>
          <p>
            He told HT City that he hurt his leg badly while playing football in Barcelona. His doctor advised two months of bed rest. He left his four dogs at a shelter for now and says this is temporary. He also plans to sell his house and move to a bigger bungalow where the dogs will have more space.
          </p>

          <h2>Girlfriend Mansi Breaks Her Silence</h2>
          <p>
            Sharad&apos;s personal life is now in the spotlight too. His girlfriend, <strong>Mansi Kapoor</strong>, spoke in an interview with <strong>Bombay Times</strong>. Here is what is reported so far:
          </p>
          <ul>
            <li>
              Mansi is 33 and Sharad is 50, a <strong>17-year age gap</strong>. She says the gap was never a problem for them.
            </li>
            <li>
              They met on Facebook in 2022. She moved into his Bandra home in November 2024.
            </li>
            <li>
              They have a young son, <strong>Eklavya</strong>. They never married formally, but she says they see each other as husband and wife.
            </li>
            <li>
              She said Sharad wanted to keep his private life quiet and was not sure how to introduce her.
            </li>
            <li>
              When people questioned the baby&apos;s paternity, she told them to take a DNA test if they doubted it.
            </li>
            <li>
              She also spoke about his addiction struggles. She said he is getting treatment away from the public eye and that she hopes he recovers.
            </li>
          </ul>
          <p>
            <em>
              These are Mansi&apos;s own statements from interviews. Sharad has not responded to them publicly yet.
            </em>
          </p>

          <h2>What Next for Sharad Kapoor?</h2>
          <p>
            For now, Sharad says he is focusing on recovery. The Hollywood film is planned for January, but no title or studio has been shared. Fans are waiting to see which project marks his real comeback.
          </p>
          <p>
            Follow <strong>Buzz OG</strong> for more Bollywood updates.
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
              Related Bollywood &amp; Industry Scoops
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
                  href="/maatrubhumi-review-cast-plot-release-details"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Maatrubhumi Review: Cast, Plot, Budget, Release Details and Early Reactions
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
              <li>
                <Link
                  href="/diljit-dosanjh-indore-concert-kisi-ke-baap-ka-hindustan-thodi-hai"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Diljit Dosanjh Recites “Kisi Ke Baap Ka Hindustan Thodi Hai” at Indore Concert After Song Ban
                </Link>
              </li>
              <li>
                <Link
                  href="/soni-razdan-100-cigarettes-gumrah-alia-bhatt"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Soni Razdan Smoked 100 Cigarettes in a Day on Gumrah Set Pregnant With Alia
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
            "Sharad Kapoor",
            "Hollywood Film",
            "Health Update",
            "Josh",
            "Mansi Kapoor",
            "Shah Rukh Khan",
            "Salman Khan",
            "Sonu Sood",
            "AICWA",
            "Bollywood News",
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
