import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gauri Khan's Torii Moves Bombay HC Against FDA Suspension",
  description:
    "Torii moved the Bombay High Court on Dec 11 against its FDA licence suspension. See what the plea says, what Tukaram Mundhe replied and what's next.",
  keywords: [
    "Gauri Khan Torii licence suspended",
    "Torii Bombay High Court",
    "Torii FDA petition",
    "Torii restaurant FDA action",
    "Gauri Khan restaurant Mumbai",
    "Torii Khar licence suspended",
    "Tukaram Mundhe Torii",
    "Safe Food Safe Maharashtra",
    "Maharashtra FDA crackdown",
    "Mumbai restaurants licence suspended",
    "NEUMA licence suspended",
    "Scarlett House Cafe licence suspended",
    "Abhayraj Kohli Torii",
    "Shah Rukh Khan",
    "Gauri Khan",
    "Torii",
    "Maharashtra FDA",
    "Tukaram Mundhe",
    "Bombay High Court",
    "Mumbai Restaurants",
    "Food Safety",
    "Bollywood News",
  ],
  alternates: {
    canonical: "/gauri-khan-torii-licence-suspended-fda",
  },
  openGraph: {
    title: "Gauri Khan's Torii Moves Bombay HC Against FDA Suspension | Buzz Originals",
    description:
      "Torii moved the Bombay High Court on Dec 11 against its FDA licence suspension. See what the plea says, what Tukaram Mundhe replied and what's next.",
    url: "https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/gauri-khan-torii-licence-suspended-fda.jpg",
        width: 1024,
        height: 576,
        alt: "Gauri Khan's Torii Restaurant in Khar Moves Bombay High Court Against Maharashtra FDA Suspension",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauri Khan's Torii Moves Bombay HC Against FDA Suspension",
    description:
      "Torii moved the Bombay High Court on Dec 11 against its FDA licence suspension. See what the plea says, what Tukaram Mundhe replied and what's next.",
    images: ["/images/gauri-khan-torii-licence-suspended-fda.jpg"],
  },
};

export default function GauriKhanToriiLicenceSuspendedPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Gauri Khan's Torii moves Bombay High Court after FDA licence suspension",
    description:
      "Torii moved the Bombay High Court on Dec 11 against its FDA licence suspension. See what the plea says, what Tukaram Mundhe replied and what's next.",
    image: [
      "https://www.buzzoriginals.com/images/gauri-khan-torii-licence-suspended-fda.jpg",
    ],
    datePublished: "2026-12-11T09:20:00Z",
    dateModified: "2026-12-14T06:55:00Z",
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
      "@id": "https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda",
    },
    keywords: [
      "Gauri Khan Torii licence suspended",
      "Torii Bombay High Court",
      "Torii FDA petition",
      "Torii restaurant FDA action",
      "Gauri Khan restaurant Mumbai",
      "Torii Khar licence suspended",
      "Tukaram Mundhe Torii",
      "Safe Food Safe Maharashtra",
      "Maharashtra FDA crackdown",
      "Mumbai restaurants licence suspended",
      "NEUMA licence suspended",
      "Scarlett House Cafe licence suspended",
      "Abhayraj Kohli Torii",
      "Shah Rukh Khan",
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
        name: "Torii Moves Bombay High Court",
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
          <Link href="/news" className="hover:text-[var(--lime)] transition-colors">
            News
          </Link>
          <span>/</span>
          <span className="text-[var(--lime)]">Torii Moves Bombay HC</span>
        </nav>

        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="badge lime">⚡ BOLLYWOOD &amp; NEWS</span>
          <span className="badge pink">Bombay HC Plea</span>
          <span className="badge">Gauri Khan · Torii</span>
          <span className="badge">Khar West, Mumbai</span>
        </div>

        {/* Article Headline */}
        <h1
          className="disp text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-4"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          Gauri Khan&apos;s Torii moves Bombay High Court after FDA licence suspension
        </h1>

        {/* Byline & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--mist)] pb-6 mb-8 border-b border-white/[0.08]">
          <span>By Buzz Originals Entertainment Desk</span>
          <span>◆</span>
          <time dateTime="2026-12-14">Updated December 14, 2026</time>
          <span>◆</span>
          <span>5 MIN READ</span>
          <span>◆</span>
          <span className="text-[var(--lime)]">BOLLYWOOD &amp; NEWS</span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 border border-white/[0.08] shadow-2xl">
          <Image
            src="/images/gauri-khan-torii-licence-suspended-fda.jpg"
            alt="Gauri Khan's Torii Restaurant in Khar Moves Bombay High Court Against Maharashtra FDA Suspension"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
            className="object-cover"
          />
        </div>
        <p className="text-xs font-mono text-[var(--mist)] text-center mb-8">
          Gauri Khan&apos;s Khar restaurant Torii has moved the Bombay High Court challenging the Maharashtra FDA&apos;s December 9 licence suspension order. (Photo: Buzz Originals)
        </p>

        {/* Social Share Bar */}
        <div className="flex items-center gap-3 mb-10 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--mist)]">
            Share Story:
          </span>
          <a
            href="https://api.whatsapp.com/send?text=Gauri%20Khan%27s%20Torii%20Moves%20Bombay%20HC%20Against%20FDA%20Suspension%20-%20https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Gauri%20Khan%27s%20Torii%20moves%20Bombay%20High%20Court%20after%20FDA%20licence%20suspension&url=https://www.buzzoriginals.com/gauri-khan-torii-licence-suspended-fda"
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
              <strong>Licence suspended:</strong> The Maharashtra FDA suspended Torii&apos;s licence on December 9, 2026, with immediate effect. The inspection took place a day earlier.
            </li>
            <li>
              <strong>Torii went to court:</strong> On December 11, licence-holder Ishwar Kundandas Jashnani filed a plea in the Bombay High Court to set the suspension aside.
            </li>
            <li>
              <strong>The 84 percent claim:</strong> Torii says the inspecting officer scored it 84 percent and recommended an improvement notice, not a shutdown.
            </li>
            <li>
              <strong>FDA&apos;s reply:</strong> Commissioner <strong>Tukaram Mundhe</strong> says the action is part of a statewide drive and that the FDA does not act on names.
            </li>
            <li>
              <strong>Hearing:</strong> The case was listed for December 14 before a division bench led by Chief Justice Mahesh Tripathi.
            </li>
            <li>
              <strong>Citywide crackdown:</strong> Torii was one of 25 Mumbai businesses suspended in the drive. In Maharashtra, 34 lost their licences.
            </li>
            <li>
              <strong>Old interview resurfaces:</strong> A comment by Torii&apos;s co-founder about hair and insects in food, made last year, is back in the news.
            </li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="article-content">
          <p className="article-lead">
            <strong>Gauri Khan</strong>&apos;s <strong>Torii</strong> is now fighting its licence suspension in court. Two days after the <strong>Maharashtra Food and Drug Administration (FDA)</strong> shut the Khar restaurant, its licence-holder moved the <strong>Bombay High Court</strong> on December 11. Torii says it scored 84 percent in the inspection and should have got a warning first. The FDA says it acts on hygiene, not on who owns a place.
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

          <h2>What Torii told the High Court</h2>
          <p>
            The plea was filed by <strong>Ishwar Kundandas Jashnani</strong>, the person whose name the licence is in. Senior advocate <strong>Venkatesh Dhond</strong> mentioned it for an urgent hearing on Friday, December 11. Some outlets simply say Gauri Khan moved the court, but the petition itself is in Jashnani&apos;s name.
          </p>
          <p>
            According to Bar and Bench, the petition says:
          </p>
          <ul>
            <li>The inspecting officer scored Torii 84 percent and recommended an improvement notice.</li>
            <li>The senior officer who signed the suspension was not present at the inspection.</li>
            <li>No food or water samples were sent for lab testing, and no customer reported falling ill.</li>
            <li>For small lapses, food safety law usually means an improvement notice with at least 14 days to fix things.</li>
            <li>Routine kitchen notes, like moving ice bags off a chiller floor or labelling open jars, were used as grounds to shut the restaurant.</li>
            <li>The closure is costing the restaurant money every day and puts its staff&apos;s jobs at risk.</li>
          </ul>
          <p>
            Torii wants the suspension order cancelled. Until the case is decided, it also wants a stay on the order and wants the FDA stopped from publicising the inspection. The plea calls the FDA&apos;s drive a &ldquo;misplaced mission&rdquo;.
          </p>
          <p>
            These are Torii&apos;s claims. The court has not ruled on any of them.
          </p>

          <h2>What the FDA chief said</h2>
          <p>
            Mundhe spoke to reporters in Nagpur on Friday. He said the action against Torii is part of the &ldquo;Safe Food, Safe Maharashtra&rdquo; drive, which covers restaurants across the state. Asked about court challenges, he said, &ldquo;Let anyone approach the court.&rdquo; He added that the FDA will answer there.
          </p>
          <p>
            He also pushed back on the idea that celebrity places are being picked out.
          </p>
          <blockquote>
            &ldquo;We never take action based on someone&apos;s name or address.&rdquo;
          </blockquote>
          <p>
            In another remark reported by Inshorts, he said a licence can be suspended even at a 99 percent score if the FDA sees a risk to public health.
          </p>

          <h2>Torii was not the only one</h2>
          <p>
            The Torii action was part of a much wider sweep. The FDA&apos;s Mumbai drive covered 54 food businesses. By December 9, the FDA had suspended 25 licences and given 29 improvement notices. Four more restaurants had their licences suspended through separate orders, which is why some outlets report a total of 29.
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
            Has Torii been in the news for food before? Yes. In 2025, an influencer accused the restaurant of serving fake paneer. The restaurant denied it, and the team said the post was later taken down.
          </p>
          <p>
            Is this the FDA&apos;s first big name? No. The same FDA team led by Mundhe suspended the licence of the well-known Cafe Mondegar in Colaba in September this year over storage and drainage issues. Days before Torii, Business Standard reports, the FDA also suspended <strong>NEUMA</strong>, co-founded by Karan Johar, and <strong>Scarlett House Cafe</strong>, co-founded by Malaika Arora.
          </p>

          <h2>What happens next</h2>
          <p>
            The case was listed for hearing on December 14. The High Court can stay the suspension, ask the FDA to file its reply, or leave the order as it is until a fuller hearing.
          </p>
          <p>
            A suspension is still not a permanent closure. Suspended places must stay off food business until the court gives relief or an FDA re-inspection shows the issues are fixed. If Torii gets either, it can reopen. There is no date for that yet.
          </p>
          <p>
            We will update this post once there is a ruling or a statement from Torii or Gauri Khan.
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
                  → Amitabh Bachchan&apos;s Jalsa Property Dispute: What Is Going On?
                </Link>
              </li>
              <li>
                <Link
                  href="/farah-khan-fake-fire-video-clickbait"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Farah Khan Reacts to Fake House Fire Videos: &ldquo;Clickbait Can&apos;t Be Everything&rdquo;
                </Link>
              </li>
              <li>
                <Link
                  href="/dia-mirza-diwali-video-bmc-bombay-high-court"
                  style={{ color: "var(--paper)", textDecoration: "none" }}
                  className="hover:text-[var(--lime)] transition-colors"
                >
                  → Dia Mirza Diwali Video Row: Court Says Put It Back, BMC Still Hasn&apos;t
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
            "Bombay High Court",
            "Safe Food Safe Maharashtra",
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
