import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gauri Khan's Torii Licence Suspended by FDA: What Happened",
  description:
    "FDA suspended Gauri Khan's restaurant Torii in Khar on December 9. See what inspectors found, what the co-founder said earlier and what happens next.",
  keywords: [
    "Gauri Khan Torii licence suspended",
    "Torii restaurant FDA action",
    "Gauri Khan restaurant Mumbai",
    "Torii Khar licence suspended",
    "Tukaram Mundhe FDA Mumbai",
    "Maharashtra FDA crackdown",
    "Mumbai restaurants licence suspended",
    "Torii food safety violations",
    "Abhayraj Kohli Torii",
    "Gauri Khan",
    "Torii",
    "Shah Rukh Khan",
    "Maharashtra FDA",
    "Tukaram Mundhe",
    "Mumbai Restaurants",
    "Food Safety",
    "Bollywood News",
  ],
  alternates: {
    canonical: "/gauri-khan-torii-licence-suspended-fda",
  },
  openGraph: {
    title: "Gauri Khan's Torii Licence Suspended by FDA: What Happened | Buzz Originals",
    description:
      "FDA suspended Gauri Khan's restaurant Torii in Khar on December 9. See what inspectors found, what the co-founder said earlier and what happens next.",
    url: "https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/gauri-khan-torii-licence-suspended-fda.jpg",
        width: 1024,
        height: 576,
        alt: "Gauri Khan's Torii Restaurant in Khar Gets Food Licence Suspended by Maharashtra FDA",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauri Khan's Torii Licence Suspended by FDA: What Happened",
    description:
      "FDA suspended Gauri Khan's restaurant Torii in Khar on December 9. See what inspectors found, what the co-founder said earlier and what happens next.",
    images: ["/images/gauri-khan-torii-licence-suspended-fda.jpg"],
  },
};

export default function GauriKhanToriiLicenceSuspendedPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Gauri Khan's restaurant Torii gets its licence suspended by Maharashtra FDA",
    description:
      "FDA suspended Gauri Khan's restaurant Torii in Khar on December 9. See what inspectors found, what the co-founder said earlier and what happens next.",
    image: [
      "https://www.buzzoriginals.com/images/gauri-khan-torii-licence-suspended-fda.jpg",
    ],
    datePublished: "2026-12-11T09:20:00Z",
    dateModified: "2026-12-11T09:20:00Z",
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
      "@id": "https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda",
    },
    keywords: [
      "Gauri Khan Torii licence suspended",
      "Torii restaurant FDA action",
      "Gauri Khan restaurant Mumbai",
      "Torii Khar licence suspended",
      "Tukaram Mundhe FDA Mumbai",
      "Maharashtra FDA crackdown",
      "Mumbai restaurants licence suspended",
      "Torii food safety violations",
      "Abhayraj Kohli Torii",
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
        name: "News",
        item: "https://www.buzzoriginals.com/news",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Gauri Khan's Torii Licence Suspended",
        item: "https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda",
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

      <Header activeNav="News" />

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
          <Link href="/news" className="hover:text-[var(--lime)] transition-colors">
            News
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Torii FDA Action</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; NEWS</span>
          <span className="badge pink">FDA Crackdown</span>
          <span className="badge">Gauri Khan · Torii</span>
          <span className="badge">Khar West, Mumbai</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Gauri Khan&apos;s restaurant Torii gets its licence suspended by Maharashtra FDA
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-11">December 11, 2026</time>
          <span>◆</span>
          <span>4 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; NEWS</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/gauri-khan-torii-licence-suspended-fda.jpg"
            alt="Gauri Khan's Torii Restaurant in Khar Gets Food Licence Suspended by Maharashtra FDA"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Gauri Khan&apos;s restaurant Torii in Khar West, Mumbai, had its food licence suspended on December 9 during a Maharashtra FDA inspection drive. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Gauri%20Khan%27s%20Torii%20Licence%20Suspended%20by%20FDA%3A%20What%20Happened%20-%20https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Gauri%20Khan%27s%20restaurant%20Torii%20gets%20its%20licence%20suspended%20by%20Maharashtra%20FDA&url=https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda"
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
              <strong>Immediate Suspension:</strong> The FDA suspended Torii&apos;s licence on December 9, 2026, with immediate effect.
            </li>
            <li>
              <strong>Inspection Findings:</strong> Inspectors reported pests, poor food storage, missing paperwork and hygiene lapses among staff.
            </li>
            <li>
              <strong>Citywide Crackdown:</strong> Torii was part of a bigger drive led by Maharashtra Food Safety Commissioner <strong>Tukaram Mundhe</strong>. Across Mumbai, 54 places were inspected in one day.
            </li>
            <li>
              <strong>No Food Operations Until Re-Inspection:</strong> Suspended outlets cannot make, sell or distribute food until the FDA re-inspects and confirms the problems are fixed.
            </li>
            <li>
              <strong>Old Interview Resurfaces:</strong> Torii&apos;s co-founder made a comment about hair and insects in food in an interview last year. It has come up again in coverage of this news.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Gauri Khan</strong>&apos;s Mumbai restaurant <strong>Torii</strong> has lost its food licence for now. The <strong>Maharashtra Food and Drug Administration (FDA)</strong> suspended it on December 9 after an inspection at the Khar outlet. Torii was one of 25 food businesses in Mumbai hit by licence suspensions that day.
          </p>

          <h2>What the FDA found at Torii</h2>
          <p>
            According to the inspection findings, food at the Khar outlet was being prepared, handled and stored in unhygienic conditions. These are the issues reported:
          </p>
          <ul>
            <li>Ants and other pests, with no proper pest-control system in place</li>
            <li>Raw and cooked food kept together</li>
            <li>Veg and non-veg items kept in the same storage space</li>
            <li>Food items left uncovered</li>
            <li>Fridges not running at the required temperature</li>
            <li>No Food Safety Management Plan, and no water or food testing reports</li>
            <li>Staff without medical fitness certificates, and weak personal hygiene practices</li>
          </ul>
          <p>
            Most of this comes from the FDA&apos;s findings as reported by the news agency IANS and the Free Press Journal. Several of these points are described as what inspectors &ldquo;reportedly&rdquo; found, so the full inspection report is not public.
          </p>

          <h2>Torii was not the only one</h2>
          <p>
            The Torii action was part of a much wider sweep. On December 9, FDA teams inspected 54 food businesses in Mumbai. They suspended 25 licences and gave 29 improvement notices. Four more restaurants had their licences suspended through separate orders, which is why some outlets report a total of 29.
          </p>
          <p>
            Across Maharashtra, 34 food businesses lost their licences. The FDA also seized unsafe food stock reportedly worth Rs 35.77 lakh. Two FIRs were registered and two people were arrested.
          </p>
          <p>
            Some of the other names on the Mumbai list will sound familiar:
          </p>
          <ul>
            <li>Blinkit (Seven Bungalows, Versova)</li>
            <li>BigBasket (Sunil Shopping Centre, Andheri West)</li>
            <li>Subway (Lokhandwala)</li>
            <li>China Gate (Bandra West)</li>
            <li>Tibb&apos;s Frankie (Shastri Nagar)</li>
            <li>Cambay Tiger (Andheri)</li>
          </ul>
          <p>
            A packaged drinking water unit in Goregaon East also lost its licence. It scored only 67 out of 140 marks in its inspection.
          </p>

          <h2>The co-founder&apos;s old comment is back in the spotlight</h2>
          <p>
            In August 2025, Torii co-founder <strong>Abhayraj Kohli</strong> spoke to Pop Diaries about hygiene in restaurants. This is what he said:
          </p>
          <blockquote>
            &ldquo;A small, probably a fly or insect or a piece of hair that comes into your food, that&apos;s part and parcel of doing work.&rdquo;
          </blockquote>
          <p>
            He also said: &ldquo;It happens at your homes, it happens at your workplace, and it will happen at a restaurant, and nothing can change that.&rdquo;
          </p>
          <p>
            To be fair, that was not all he said. In the same interview he said restaurants like Torii give &ldquo;utmost and most importance&rdquo; to how food is treated, and that food storage matters as much as a clean kitchen. He also spoke about superfreezers for raw food like sushi and sashimi.
          </p>
          <p>
            That interview happened months before this FDA action. It is only getting attention again because of the suspension.
          </p>

          <h2>Supporting context</h2>
          <p>
            Who owns Torii? Gauri Khan is a co-owner. She is an interior designer and the wife of <strong>Shah Rukh Khan</strong>. The licence for the Khar restaurant is registered in the name of Ishwar Kundandas Jashnani, according to the Free Press Journal.
          </p>
          <p>
            Where is it? Torii is at Union Park in Khar West, Mumbai.
          </p>
          <p>
            Torii has been in the news for food before. In 2025, an influencer accused the restaurant of serving fake paneer. The restaurant denied it, and the team said the post was later taken down.
          </p>
          <p>
            This is not the FDA&apos;s first big name. The same FDA team led by Mundhe suspended the licence of the well-known Cafe Mondegar in Colaba in September this year over storage and drainage issues.
          </p>

          <h2>What happens next</h2>
          <p>
            A suspension is not a permanent closure. The FDA has said all suspended places must stay off food business until a re-inspection shows the issues have been corrected. If Torii fixes everything and passes, it can apply to start again. There is no date for that yet.
          </p>
          <p>
            Torii&apos;s side of the story is yet not available. We will update this post if the restaurant or Gauri Khan responds.
          </p>
          <p>
            Stay tuned to <strong>Buzz OG</strong> for more Bollywood news, Mumbai updates and breaking entertainment scoops.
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
              Related Bollywood &amp; News Stories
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
                  href="/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Shah Rukh Khan Skips Rinku Singh&apos;s Wedding Despite 2023 Promise, Reports Say
                </Link>
              </li>
              <li>
                <Link
                  href="/amitabh-bachchan-jalsa-property-dispute"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Amitabh Bachchan’s Jalsa Property Dispute: What Is Going On?
                </Link>
              </li>
              <li>
                <Link
                  href="/farah-khan-fake-fire-video-clickbait"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Farah Khan Reacts to Fake House Fire Videos: “Clickbait Can’t Be Everything”
                </Link>
              </li>
              <li>
                <Link
                  href="/dia-mirza-diwali-video-bmc-bombay-high-court"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Dia Mirza Diwali Video Row: Court Says Put It Back, BMC Still Hasn’t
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
            "Gauri Khan",
            "Torii",
            "Shah Rukh Khan",
            "Maharashtra FDA",
            "Tukaram Mundhe",
            "Mumbai Restaurants",
            "Food Safety",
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
