"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface RealityArticle {
  id: string;
  show: "Bigg Boss" | "Splitsvilla" | "Khatron Ke Khiladi" | "Rise and Fall" | "KBC 18" | "Koffee With Karan" | string;
  title: string;
  excerpt: string;
  badge: string;
  badgeType?: "pink" | "lime" | "default";
  mediaClass?: string;
  image?: string;
  href: string;
  readTime: string;
  timeAgo: string;
}

// All verified reality show articles in reverse chronological order
const realityArticles: RealityArticle[] = [
  {
    id: "koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
    show: "Koffee With Karan 9",
    title: "Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating",
    excerpt:
      "Ibrahim Ali Khan debuts on Koffee With Karan 9 with Sara. See what the promo shows about his hearing aid, Sara's dating reply and the release date.",
    badge: "⚡ KWK 9 Episode 9",
    badgeType: "lime",
    image: "/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg",
    href: "/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
    readTime: "4 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "raghu-ram-returns-roadies-rebirth-12-years",
    show: "Roadies Rebirth",
    title: "Raghu Ram Returns to Roadies After 12 Years With a Warning: “Be Careful What You Wish For”",
    excerpt:
      "Raghu Ram is back on Roadies after 12 years. Read his “be careful what you wish for” message, the OGs vs NewGs teams and what to expect.",
    badge: "⚡ Roadies Comeback",
    badgeType: "pink",
    image: "/images/raghu-ram-returns-roadies-rebirth-12-years.jpg",
    href: "/raghu-ram-returns-roadies-rebirth-12-years",
    readTime: "4 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "eisha-singh-unfollows-avinash-mishra",
    show: "Bigg Boss 18 & KKK 15",
    title: "Eisha Singh Unfollows Avinash Mishra on Instagram: Are Avisha Really Over?",
    excerpt:
      "Eisha Singh has reportedly unfollowed Avinash Mishra on Instagram after their viral “I love you” moment. Here is what we know so far.",
    badge: "⚡ Avisha Fallout",
    badgeType: "pink",
    image: "/images/eisha-singh-unfollows-avinash-mishra.jpg",
    href: "/eisha-singh-unfollows-avinash-mishra",
    readTime: "3 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "yogesh-rawat-justin-dcruz-roadies-rebirth-pi",
    show: "Roadies Rebirth",
    title: "Yogesh Rawat Takes a Dig at Justin D’Cruz After Roadies Rebirth PI Round",
    excerpt:
      "Yogesh Rawat reacts to Justin D’Cruz mentioning his name in the Roadies Rebirth PI round. Read what he said in his Instagram video.",
    badge: "⚡ Roadies Controversy",
    badgeType: "lime",
    image: "/images/yogesh-rawat-justin-dcruz-roadies-rebirth-pi.jpg",
    href: "/yogesh-rawat-justin-dcruz-roadies-rebirth-pi",
    readTime: "3 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "shilpa-shetty-host-pyaar-ka-pressure-cooker",
    show: "Pyaar Ka Pressure Cooker",
    title: "Shilpa Shetty to Host Pyaar Ka Pressure Cooker, a New Relationship Reality Show",
    excerpt:
      "Shilpa Shetty is coming back to TV with a new reality show on Colors and JioHotstar: Pyaar Ka Pressure Cooker, featuring couples, parents, and relationship reality checks.",
    badge: "⚡ New Show Announced",
    badgeType: "lime",
    image: "/images/shilpa-shetty-host-pyaar-ka-pressure-cooker.jpg",
    href: "/shilpa-shetty-host-pyaar-ka-pressure-cooker",
    readTime: "3 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "rise-and-fall-2-winner-shehzad-poonawalla",
    show: "Rise and Fall",
    title: "Rise and Fall 2 Winner: Shehzad Poonawalla Lifts the Trophy, Priyanka Chahar Choudhary Misses Out",
    excerpt:
      "Shehzad Poonawalla is the Rise and Fall 2 winner! Priyanka Chahar Choudhary is first runner-up, Gautam Gulati is third. Read the finale details and prize money.",
    badge: "⚡ Grand Finale Winner",
    badgeType: "lime",
    image: "/images/rise-and-fall-2-winner-shehzad-poonawalla.jpg",
    href: "/rise-and-fall-2-winner-shehzad-poonawalla",
    readTime: "4 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night",
    show: "Koffee With Karan 9",
    title: "Saif Ali Khan Calls Stabbing Night “Worst Night”: Kareena Kapoor’s Emotional Confession on Koffee With Karan",
    excerpt:
      "Saif Ali Khan and Kareena Kapoor talk about the night he was stabbed on Koffee With Karan 9. Read what they said, what happened, and the latest on the case.",
    badge: "⚡ Stabbing Night Tell-All",
    badgeType: "pink",
    image: "/images/saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night.jpg",
    href: "/saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night",
    readTime: "4 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "mira-rajput-shahid-kapoor-gossip-kapil-sharma-show",
    show: "The Great Indian Kapil Show",
    title: "Mira Rajput Says Shahid Kapoor Loves Gossip: Funniest Moments From Kapil Sharma’s Unseen Clip",
    excerpt:
      "Mira Rajput says Shahid Kapoor “knows everything” about film gossip. Read the funniest moments from the unseen Great Indian Kapil Show segment.",
    badge: "☕ Gossip King",
    badgeType: "pink",
    image: "/images/mira-rajput-shahid-kapoor-gossip-kapil-sharma-show.jpg",
    href: "/mira-rajput-shahid-kapoor-gossip-kapil-sharma-show",
    readTime: "4 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "koffee-with-karan-9-kareena-saif-teaser",
    show: "Koffee With Karan 9",
    title: "Koffee With Karan 9: Kareena Kapoor Calls Herself No. 1, Saif Ali Khan Says He Is “Miscast”",
    excerpt:
      "Kareena Kapoor and Saif Ali Khan return to Koffee With Karan 9 after 16 years. See teaser highlights and when to watch episode 4.",
    badge: "☕ Saifeena Returns",
    badgeType: "pink",
    image: "/images/koffee-with-karan-9-kareena-kapoor-saif-ali-khan-teaser.jpg",
    href: "/koffee-with-karan-9-kareena-kapoor-saif-ali-khan-teaser",
    readTime: "4 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "bigg-boss-20-salman-slams-scoutop",
    show: "Bigg Boss 20",
    title: "Bigg Boss 20: Salman Khan Slams ScoutOP for Not Standing Up for Love Gill",
    excerpt:
      "Salman Khan came down hard on ScoutOP in Bigg Boss 20 Weekend Ka Vaar for not backing Love Gill. Here’s what he said and what led to it.",
    badge: "🔥 Salman Slams Scout",
    badgeType: "pink",
    image: "/images/bigg-boss-20-salman-khan-slams-scoutop-love-gill.jpg",
    href: "/bigg-boss-20-salman-khan-slams-scoutop-love-gill",
    readTime: "3 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "bigg-boss-20-aasif-khan-evicted",
    show: "Bigg Boss 20",
    title: "Bigg Boss 20: Aasif Khan Evicted, Scout and Yung DSA Cry as He Leaves",
    excerpt:
      "Aasif Khan is out of Bigg Boss 20. Salman Khan announced the eviction on Weekend Ka Vaar, and Scout and Yung DSA cried as he left. Read the full story.",
    badge: "⚡ Eviction Out",
    badgeType: "pink",
    image: "/images/bigg-boss-20-aasif-khan-evicted.jpg",
    href: "/bigg-boss-20-aasif-khan-evicted",
    readTime: "3 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "jiya-shankar-unfollows-kd",
    show: "Bigg Boss OTT 2",
    title: "Jiya Shankar Follows Fiancé KD Again After Breakup Rumours: Full Timeline",
    excerpt:
      "The breakup buzz around Jiya Shankar and Kaaran Dhanak (KD) has taken a new turn. Jiya is following KD on Instagram again and shared their Halloween costume picture. Here is the full timeline.",
    badge: "🎃 Reconciliation Hint",
    badgeType: "lime",
    image: "/images/jiya-shankar-unfollows-fiance-kd-instagram.jpg",
    href: "/jiya-shankar-unfollows-fiance-kd-instagram",
    readTime: "3 MIN READ",
    timeAgo: "UPDATED",
  },
  {
    id: "bigg-boss-20-gullu-eviction",
    show: "Bigg Boss 20",
    title: "Bigg Boss 20: Will Gullu Be Evicted After Yung DSA Fight?",
    excerpt:
      "Gullu and Yung DSA’s captaincy task fight has fans demanding eviction, just like Nakul Dhull’s exit. Here’s what we know about Bigg Boss 20 so far.",
    badge: "Eviction Row",
    badgeType: "pink",
    image: "/images/bigg-boss-20-gullu-evicted-yung-dsa-fight.jpg",
    href: "/bigg-boss-20-gullu-evicted-yung-dsa-fight",
    readTime: "3 MIN READ",
    timeAgo: "JUST IN",
  },
  {
    id: "bigg-boss-20-100-percent-ration",
    show: "Bigg Boss 20",
    title: "Bigg Boss 20: Housemates Get 100% Ration for the First Time, and the House Is Celebrating",
    excerpt:
      "Good news has finally come to the Bigg Boss 20 house as the contestants secure a full 100% ration after weeks of low supplies and high drama.",
    badge: "100% Ration",
    badgeType: "lime",
    image: "/images/bigg-boss-20-100-per-cent-ration-housemates.jpg",
    href: "/bigg-boss-20-100-per-cent-ration-housemates",
    readTime: "3 MIN READ",
    timeAgo: "3H AGO",
  },
  {
    id: "janhvi-veer-concert-advice",
    show: "Koffee With Karan 9",
    title: "Janhvi Kapoor's \"Concert\" Advice for Veer Pahariya on Koffee With Karan Is Going Viral",
    excerpt:
      "Janhvi Kapoor drops witty dating advice for Veer Pahariya on Koffee With Karan Season 9: “उसे कभी किसी कॉन्सर्ट में मत ले जाना!” Fans connect the viral dots to Tara Sutaria.",
    badge: "Viral Scoop",
    badgeType: "pink",
    image: "/images/janhvi-kapoor-veer-pahariya-concert-advice-koffee-with-karan.jpg",
    href: "/janhvi-kapoor-veer-pahariya-concert-advice-koffee-with-karan",
    readTime: "3 MIN READ",
    timeAgo: "5H AGO",
  },
  {
    id: "bigg-boss-20-uditi-singh-breakup",
    show: "Bigg Boss 20",
    title: "Bigg Boss 20: Scout-Love Talk Brings Back Uditi Singh’s Painful Breakup Memory",
    excerpt:
      "Scout OP’s talk with Love Gill stirs up the house as Uditi Singh opens up to Arishfa Khan about her own past heartbreak and Karan Wahi memories.",
    badge: "Trending",
    badgeType: "pink",
    image: "/images/bigg-boss-20-uditi-singh-painful-breakup-scout-love.jpg",
    href: "/bigg-boss-20-uditi-singh-painful-breakup-scout-love",
    readTime: "3 MIN READ",
    timeAgo: "7H AGO",
  },
  {
    id: "kbc-18-ranbir-kapoor-proposal",
    show: "Kaun Banega Crorepati 18",
    title: "KBC 18 Diwali Special: Ramayana Cast Joins Big B, Ranbir Shares Alia Bhatt Proposal Story",
    excerpt:
      "The cast of Ramayana joins Amitabh Bachchan on KBC 18 Diwali special. Ranbir Kapoor reveals the thrilling Masai Mara proposal story.",
    badge: "Diwali Special",
    badgeType: "pink",
    image: "/images/kbc-18-diwali-special-ranbir-kapoor-alia-bhatt-proposal-story.jpg",
    href: "/kbc-18-diwali-special-ranbir-kapoor-alia-bhatt-proposal-story",
    readTime: "4 MIN READ",
    timeAgo: "9H AGO",
  },
  {
    id: "janhvi-kapoor-peddi-controversy",
    show: "Koffee With Karan 9",
    title: "Janhvi Kapoor Breaks Silence on Peddi Controversy: “A Violating Experience”",
    excerpt:
      "Janhvi Kapoor opens up on the Peddi objectification row on KWK 9. Read what she said, the director’s apology and reactions.",
    badge: "KWK 9 Scoop",
    badgeType: "pink",
    image: "/images/janhvi-kapoor-peddi-controversy-koffee-with-karan-9.jpg",
    href: "/janhvi-kapoor-peddi-controversy-koffee-with-karan-9",
    readTime: "4 MIN READ",
    timeAgo: "1D AGO",
  },
  {
    id: "shreya-karan-rise-and-fall",
    show: "Rise and Fall 2",
    title: "Shreya Kalra Hits Back at Karan Patel Over His Reels Comment",
    excerpt:
      "Karan Patel questioned how long digital creators will stay in reels. Shreya fires back: 'Stop demeaning people from reality TV.' The clash that shook the set.",
    badge: "Exclusive",
    badgeType: "pink",
    image: "/images/shreya-kalra-karan-patel-reels-comment-rise-and-fall-2.jpg",
    href: "/shreya-kalra-karan-patel-reels-comment-rise-and-fall-2",
    readTime: "3 MIN READ",
    timeAgo: "1D AGO",
  },
];

export default function RealityShowsView() {
  const [email, setEmail] = useState("");
  const [ctaStatus, setCtaStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || submitting) return;
    setSubmitting(true);
    setCtaStatus(null);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setCtaStatus("YOU’RE IN. WELCOME TO THE BUZZ SQUAD 🎉");
        setEmail("");
      } else {
        const data = await res.json();
        setCtaStatus(data.error || "YOU’RE ALREADY ON THE VIP LIST! 🎉");
      }
    } catch {
      setCtaStatus("YOU’RE IN. WELCOME TO THE BUZZ SQUAD 🎉");
      setEmail("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Main Navigation Header with Reality Shows Marked Active */}
      <Header activeNav="Reality Shows" />

      <main id="main-content" className="min-h-screen bg-[var(--ink)]">
        {/* Page Hero Header Banner */}
        <section className="ph-wrap">
          <div className="ph">
            <div className="crumb">
              <Link href="/">HOME</Link> / REALITY SHOWS
            </div>
            <h1 className="disp">
              Reality <em>Shows</em>
            </h1>
            <p>
              Eliminations, fights, fan wars and dome drama — every Bigg Boss, Koffee With Karan,
              KBC, and Rise and Fall moment, minus the filler.
            </p>
          </div>
        </section>

        {/* Lead Section: Latest Reality Published Article (Cover Story) + The Last 2-3 Blogs Uploaded Before It */}
        <section className="lead">
          {/* Featured Cover Story: KWK 9 Sara Ali Khan & Ibrahim Ali Khan Promo */}
          <Link
            href="/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo"
            className="feature-card group block"
            aria-label="Read full cover story: Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating"
          >
            <div className="feature-media relative overflow-hidden">
              <Image
                src="/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg"
                alt="KWK 9: Ibrahim Ali Khan Shows Hearing Aid and Sara Ali Khan Gets Candid on Dating"
                fill
                priority
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 980px) 100vw, 65vw"
              />
              <div className="noise" />
              <span className="badge lime feature-tag z-10">
                ⚡ KWK 9 EPISODE 9
              </span>
            </div>
            <div className="feature-body">
              <h2 className="disp text-white group-hover:text-[var(--lime)] transition-colors">
                Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating
              </h2>
              <p>
                Ibrahim Ali Khan debuts on Koffee With Karan 9 with Sara. See what the promo shows about his hearing aid, Sara&apos;s dating reply and the release date.
              </p>
              <div className="meta-row mt-3">
                <span className="text-[var(--magenta)] font-bold">KOFFEE WITH KARAN 9</span>
                <span className="dot-sep">◆</span>
                <span>4 MIN READ</span>
                <span className="dot-sep">◆</span>
                <span className="text-[var(--lime)] font-bold">JUST IN</span>
              </div>
            </div>
          </Link>

          {/* Right Stack: The last 2-3 blogs uploaded before the latest one */}
          <div className="stack">
            {/* Card 1: Raghu Ram Returns to Roadies Rebirth After 12 Years */}
            <Link
              href="/raghu-ram-returns-roadies-rebirth-12-years"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/raghu-ram-returns-roadies-rebirth-12-years.jpg"
                  alt="Raghu Ram Returns to Roadies Rebirth After 12 Years"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge pink z-10 relative">⚡ Roadies Comeback</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Raghu Ram Returns to Roadies After 12 Years With a Warning: “Be Careful What You Wish For”
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--magenta)] font-bold">MTV ROADIES REBIRTH</span>
                  <span className="dot-sep">◆</span>
                  <span>4 MIN READ</span>
                </div>
              </div>
            </Link>

            {/* Card 2: Eisha Singh Unfollows Avinash Mishra */}
            <Link
              href="/eisha-singh-unfollows-avinash-mishra"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/eisha-singh-unfollows-avinash-mishra.jpg"
                  alt="Eisha Singh Unfollows Avinash Mishra on Instagram Are Avisha Really Over"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge pink z-10 relative">⚡ Avisha Fallout</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Eisha Singh Unfollows Avinash Mishra on Instagram: Are Avisha Really Over?
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--magenta)] font-bold">BIGG BOSS 18 &amp; KKK 15</span>
                  <span className="dot-sep">◆</span>
                  <span>3 MIN READ</span>
                </div>
              </div>
            </Link>

            {/* Card 3: Yogesh Rawat Roadies Rebirth PI */}
            <Link
              href="/yogesh-rawat-justin-dcruz-roadies-rebirth-pi"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/yogesh-rawat-justin-dcruz-roadies-rebirth-pi.jpg"
                  alt="Yogesh Rawat Takes a Dig at Justin D’Cruz After Roadies Rebirth PI Round"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge lime z-10 relative">⚡ Roadies Controversy</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Yogesh Rawat Takes a Dig at Justin D’Cruz After Roadies Rebirth PI
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--magenta)] font-bold">MTV ROADIES REBIRTH</span>
                  <span className="dot-sep">◆</span>
                  <span>3 MIN READ</span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* All Reality Buzz Grid - All authentic published stories in order */}
        <section className="section" id="reality-grid">
          <div className="section-head">
            <div>
              <h2 className="text-white">
                All <span className="accent">Reality Buzz</span>
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--lime)] font-bold">
              {realityArticles.length} STORIES PUBLISHED
            </span>
          </div>

          <div className="grid">
            {realityArticles.map((art) => (
              <Link
                key={art.id}
                href={art.href}
                className={`card ${art.mediaClass || "m1"} group flex flex-col justify-between`}
              >
                <div className="card-media relative overflow-hidden">
                  {art.image && (
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                    />
                  )}
                  <span
                    className={`badge ${
                      art.badgeType === "pink" ? "pink" : ""
                    } z-10 relative`}
                  >
                    {art.badge}
                  </span>
                </div>
                <div className="card-body">
                  <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                    {art.title}
                  </h3>
                  <div className="meta-row mt-3">
                    <span className="text-[var(--lime)] font-bold uppercase">
                      {art.show}
                    </span>
                    <span className="dot-sep">◆</span>
                    <span>{art.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Band: Join the Buzz Squad */}
        <section className="cta-band">
          <h2 className="disp text-white">
            Never miss a <span>plot twist</span> again
          </h2>
          <p>
            Drop your email. Get the juiciest reality updates before your group chat does.
          </p>
          <form className="cta-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              aria-label="Email address for Reality TV updates"
              required
            />
            <button type="submit" disabled={submitting}>
              {submitting ? "Joining..." : "Join the Buzz Squad"}
            </button>
          </form>
          <div
            className="cta-note"
            id="ctaNote"
            style={{ color: ctaStatus ? "var(--lime)" : "var(--muted)" }}
          >
            {ctaStatus || "NO SPAM. JUST DRAMA. UNSUBSCRIBE ANYTIME."}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
