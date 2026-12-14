import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shraddha Kapoor Says Rahul Mody Writes Her Ads and Videos",
  description:
    "Shraddha Kapoor called rumoured boyfriend Rahul Mody her secret ingredient and said he writes her ads and selfie videos. Here is what she said.",
  keywords: [
    "Shraddha Kapoor Rahul Mody",
    "Shraddha Kapoor",
    "Rahul Mody",
    "Shraddha Kapoor Rahul Mody relationship",
    "Shraddha Kapoor boyfriend",
    "Rahul Mody writer",
    "Shraddha Kapoor secret ingredient",
    "Shraddha Kapoor Palmonas ad",
    "Shraddha Kapoor Amrita Rao ad",
    "Palmonas mangalsutra ad",
    "Shraddha Kapoor Eetha",
    "Shraddha Kapoor dating rumours",
    "Bollywood news",
    "Bollywood Gossip",
    "Palmonas",
    "Amrita Rao",
    "Eetha",
    "Celebrity Relationships",
  ],
  alternates: {
    canonical: "/shraddha-kapoor-rahul-mody-secret-ingredient-ads",
  },
  openGraph: {
    title: "Shraddha Kapoor Says Rahul Mody Writes Her Ads and Videos | Buzz Originals",
    description:
      "Shraddha Kapoor called rumoured boyfriend Rahul Mody her secret ingredient and said he writes her ads and selfie videos. Here is what she said.",
    url: "https://www.buzzoriginals.com/shraddha-kapoor-rahul-mody-secret-ingredient-ads",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/shraddha-kapoor-rahul-mody-secret-ingredient-ads.jpg",
        width: 1024,
        height: 576,
        alt: "Shraddha Kapoor Says Rahul Mody Writes Her Ads and Videos",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shraddha Kapoor Says Rahul Mody Writes Her Ads and Videos",
    description:
      "Shraddha Kapoor called rumoured boyfriend Rahul Mody her secret ingredient and said he writes her ads and selfie videos. Here is what she said.",
    images: ["/images/shraddha-kapoor-rahul-mody-secret-ingredient-ads.jpg"],
  },
};

export default function ShraddhaKapoorRahulModyAdsPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      'Shraddha Kapoor says Rahul Mody is the "secret ingredient" behind her ads and videos',
    description:
      "Shraddha Kapoor called rumoured boyfriend Rahul Mody her secret ingredient and said he writes her ads and selfie videos. Here is what she said.",
    image: [
      "https://www.buzzoriginals.com/images/shraddha-kapoor-rahul-mody-secret-ingredient-ads.jpg",
    ],
    datePublished: "2026-12-14T06:37:00Z",
    dateModified: "2026-12-14T06:37:00Z",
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
        "https://www.buzzoriginals.com/shraddha-kapoor-rahul-mody-secret-ingredient-ads",
    },
    keywords: [
      "Shraddha Kapoor Rahul Mody",
      "Shraddha Kapoor",
      "Rahul Mody",
      "Shraddha Kapoor Rahul Mody relationship",
      "Shraddha Kapoor boyfriend",
      "Rahul Mody writer",
      "Shraddha Kapoor secret ingredient",
      "Shraddha Kapoor Palmonas ad",
      "Shraddha Kapoor Amrita Rao ad",
      "Palmonas mangalsutra ad",
      "Shraddha Kapoor Eetha",
      "Shraddha Kapoor dating rumours",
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
        name: "Shraddha Kapoor & Rahul Mody",
        item:
          "https://www.buzzoriginals.com/shraddha-kapoor-rahul-mody-secret-ingredient-ads",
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
          <span className="text-[var(--lime)]">Shraddha Kapoor &amp; Rahul Mody</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; GOSSIP</span>
          <span className="badge pink">Secret Ingredient</span>
          <span className="badge">Shraddha Kapoor</span>
          <span className="badge">Rahul Mody</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Shraddha Kapoor says Rahul Mody is the &ldquo;secret ingredient&rdquo; behind her ads and videos
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-14">December 14, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/shraddha-kapoor-rahul-mody-secret-ingredient-ads.jpg"
            alt="Shraddha Kapoor Says Rahul Mody Writes Her Ads and Videos"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Shraddha Kapoor and writer Rahul Mody. Shraddha named him the creative force behind her selfie video scripts and brand ads. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Shraddha%20Kapoor%20Says%20Rahul%20Mody%20Writes%20Her%20Ads%20and%20Videos%20-%20https://www.buzzoriginals.com/shraddha-kapoor-rahul-mody-secret-ingredient-ads"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Shraddha%20Kapoor%20Says%20Rahul%20Mody%20Writes%20Her%20Ads%20and%20Videos&url=https://www.buzzoriginals.com/shraddha-kapoor-rahul-mody-secret-ingredient-ads"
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
              <strong>Creative Brain:</strong> Shraddha named Rahul Mody as the creative force behind her social media videos and ad campaigns.
            </li>
            <li>
              <strong>Scripts &amp; Ads:</strong> She said he writes her scripts, including the selfie video scripts, and the recent ads with Amrita Rao.
            </li>
            <li>
              <strong>Relationship Status:</strong> She said he is close to her heart, but neither of them has officially confirmed a relationship.
            </li>
            <li>
              <strong>Writer Credentials:</strong> Rahul is a writer, best known for <strong>Tu Jhoothi Main Makkaar</strong>.
            </li>
            <li>
              <strong>Palmonas Campaign:</strong> The Amrita Rao ads are for Palmonas, the jewellery brand Shraddha co-founded.
            </li>
            <li>
              <strong>Latest Release:</strong> Her latest film, <strong>Eetha</strong>, released in theatres on December 4, 2026.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Shraddha Kapoor</strong> has finally said out loud who writes her funny selfie videos and brand ads. It&apos;s <strong>Rahul Mody</strong>, the man fans have been linking her with since 2024. In a recent interaction, Shraddha said, &ldquo;We have a secret ingredient, and that is Rahul Mody.&rdquo; She also said he is close to her heart. The news was reported by IANS on December 14, 2026.
          </p>

          <h2>What Shraddha Said About Rahul</h2>
          <p>
            According to the IANS report, Shraddha said Rahul looks after the creative side and the branding, and that he is &ldquo;seeing everything&rdquo;. She listed the scripts for her selfie videos and the recent ads with <strong>Amrita Rao</strong>.
          </p>
          <p>
            Then she went further and said Rahul is writing all her ads. So this is not a small side role. By her own account, the person behind the jokes and the lines you see on her page is the same person she calls her secret ingredient.
          </p>

          <h2>Who Is Rahul Mody?</h2>
          <p>
            Rahul Mody is a writer. He is best known for working on <strong>Tu Jhoothi Main Makkaar</strong>, the film in which Shraddha starred opposite Ranbir Kapoor. Some reports also call him a writer-director.
          </p>
          <p>
            The dating talk began in 2024, when the two were seen together after the film. They kept turning up at events and weddings, and fans kept noticing.
          </p>
          <p>
            Shraddha added fuel when she shared a cosy picture with him on her page. The caption was a playful Hindi line about someone taking her heart and her sleep. Even so, the two have never officially confirmed that they are a couple.
          </p>
          <p>
            Shraddha has also cheered for his work in public before. She once shared an ad of his featuring Aneet Padda and called him talented, as reported by Bollywood Hungama.
          </p>

          <h2>The Amrita Rao Ad She Mentioned</h2>
          <p>
            Shraddha pointed to the recent ads with Amrita Rao, so here is what that campaign is.
          </p>
          <p>
            The ad is for the mangalsutra range from <strong>Palmonas</strong>, the jewellery brand Shraddha co-founded. In the film, Shraddha plays herself and refuses to let the brand sign another ambassador. The joke is that a mangalsutra is supposed to suit a married woman, and Shraddha isn&apos;t married. So Amrita Rao walks in as the &ldquo;obvious choice&rdquo;.
          </p>
          <p>
            That choice is a callback to <strong>Vivah</strong> (2006), where Amrita played a soft-spoken bride. Her &ldquo;jal lijiye&rdquo; line became an internet favourite. Shraddha then pushes back and asks why a mangalsutra shouldn&apos;t suit her.
          </p>
          <p>
            The range is nine-carat gold, has over 500 designs, and starts at Rs 9,000. It is made for daily wear.
          </p>

          <h2>Supporting Context: Shraddha and Palmonas</h2>
          <p>
            Palmonas was founded in 2022 by Pallavi Mohadikar and Amol Patwari. Shraddha joined as a co-founder in March 2024. That means she is not just the face of the brand. She has money and a say in it, which is why the campaigns matter to her.
          </p>
          <p>
            One thing to keep in mind: in the IANS report, Shraddha did not name a brand when she said Rahul writes &ldquo;all the ads&rdquo;. The Amrita Rao campaign is the only specific one she mentioned.
          </p>

          <h2>Shraddha&apos;s Work Right Now</h2>
          <p>
            <Link
              href="/eetha-movie-review-shraddha-kapoor"
              style={{ color: "var(--lime)", textDecoration: "underline" }}
            >
              <strong>Eetha</strong>
            </Link>{" "}
            hit theatres on December 4, 2026. It is directed by Laxman Utekar and produced by Maddock Films. The cast includes Randeep Hooda and Mohammed Zeeshan Ayyub. The story is inspired by the life of Vithabai Bhau Mang Narayangaonkar, the Tamasha and Lavani performer known as the &ldquo;Tamasha Samradnyi&rdquo;. IANS says the film has been getting good reviews.
          </p>

          <h2>Why Fans Are Talking About It</h2>
          <p>
            Fans have been connecting dots for two years, and this is the closest Shraddha has come to speaking about Rahul in public. The reported quote does not use any label for the relationship. It says he is close to her heart and that he writes her content. Everything beyond that is still a rumour.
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
              Related Shraddha Kapoor &amp; Bollywood Stories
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
                  href="/shraddha-kapoor-reacts-eetha-trailer-criticism"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Shraddha Kapoor Reacts to Eetha Trailer Trolling: &ldquo;I Can&apos;t Even Handle My WhatsApp&rdquo;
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
            "Shraddha Kapoor",
            "Rahul Mody",
            "Bollywood Gossip",
            "Palmonas",
            "Amrita Rao",
            "Eetha",
            "Bollywood News",
            "Celebrity Relationships",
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
