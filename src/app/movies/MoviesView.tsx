"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface MovieArticle {
  id: string;
  category: string;
  title: string;
  badge: string;
  badgeType?: "pink" | "lime" | "default";
  mediaClass?: string;
  image?: string;
  href: string;
  readOrTime: string;
}

const movieArticles: MovieArticle[] = [
  {
    id: "love-and-war-trailer-views-24-hours",
    category: "Bollywood & Movies",
    title: "Love and War trailer gets 48 million views in 24 hours, but fans are split",
    badge: "⚡ 48.16M in 24H",
    badgeType: "lime",
    image: "/images/love-and-war-trailer-views-24-hours.jpg",
    href: "/love-and-war-trailer-views-24-hours",
    readOrTime: "5 MIN READ",
  },
  {
    id: "vicky-kaushal-love-and-war-ranbir-warning-bhansali",
    category: "Bollywood & Movies",
    title: "Vicky Kaushal says Ranbir warned him about SLB's script changes on Love & War",
    badge: "⚡ Trailer Launch",
    badgeType: "lime",
    image: "/images/vicky-kaushal-love-and-war-ranbir-warning-bhansali.jpg",
    href: "/vicky-kaushal-love-and-war-ranbir-warning-bhansali",
    readOrTime: "5 MIN READ",
  },
  {
    id: "stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
    category: "Bollywood & Movies",
    title: "Stree 3 Will Be the Biggest Film in the Franchise, Promises Dinesh Vijan",
    badge: "⚡ MHCU Crossover",
    badgeType: "lime",
    image: "/images/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters.jpg",
    href: "/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
    readOrTime: "4 MIN READ",
  },
  {
    id: "maatrubhumi-review-cast-plot-release-details",
    category: "Movie Review",
    title: "Maatrubhumi Review: Cast, Plot, Budget, Release Details and Early Reactions",
    badge: "⚡ Movie Review",
    badgeType: "lime",
    image: "/images/maatrubhumi-review-cast-plot-release-details.jpg",
    href: "/maatrubhumi-review-cast-plot-release-details",
    readOrTime: "4 MIN READ",
  },
  {
    id: "eetha-movie-review-shraddha-kapoor",
    category: "Movie Review",
    title: "Eetha Movie Review: Shraddha Kapoor Impresses, But Critics Say the Film Is Too Loud",
    badge: "⚡ Movie Review",
    badgeType: "lime",
    image: "/images/eetha-movie-review-shraddha-kapoor.jpg",
    href: "/eetha-movie-review-shraddha-kapoor",
    readOrTime: "4 MIN READ",
  },
  {
    id: "kabhi-khushi-kabhie-gham-re-release-date",
    category: "Bollywood & Classics",
    title: "Kabhi Khushi Kabhie Gham Returns to Theatres on December 11 for Its 25th Anniversary",
    badge: "⚡ Re-Release: Dec 11",
    badgeType: "lime",
    image: "/images/kabhi-khushi-kabhie-gham-re-release-date.jpg",
    href: "/kabhi-khushi-kabhie-gham-re-release-date",
    readOrTime: "3 MIN READ",
  },
  {
    id: "tedhi-hain-par-meri-hain-shooting-wrap",
    category: "Bollywood & Rom-Com",
    title: "Tedhi Hain Par Meri Hain: Jitendra Kumar and Mahvash Finish Shooting Their Romantic Comedy",
    badge: "⚡ Shooting Wrapped",
    badgeType: "lime",
    image: "/images/tedhi-hain-par-meri-hain-shooting-wrap.jpg",
    href: "/tedhi-hain-par-meri-hain-shooting-wrap",
    readOrTime: "3 MIN READ",
  },
  {
    id: "maatrubhumi-trailer-release-date-salman-khan",
    category: "War Drama",
    title: "Maatrubhumi Trailer Gets CBFC Nod: Salman Khan Fans, Get Ready",
    badge: "⚡ CBFC Cleared",
    badgeType: "lime",
    image: "/images/maatrubhumi-trailer-release-date-salman-khan.jpg",
    href: "/maatrubhumi-trailer-release-date-salman-khan",
    readOrTime: "4 MIN READ",
  },
  {
    id: "sai-pallavi-sita-fight-scene-ramayana-controversy",
    category: "Mythological Epic",
    title: "Sai Pallavi’s Sita Fight Scene in Ramayana Divides the Internet",
    badge: "⚡ Viral Debate",
    badgeType: "lime",
    image: "/images/sai-pallavi-sita-fight-scene-ramayana-controversy.jpg",
    href: "/sai-pallavi-sita-fight-scene-ramayana-controversy",
    readOrTime: "4 MIN READ",
  },
  {
    id: "king-first-song-tu-mil-jaaye",
    category: "Action & Music",
    title: "King First Song ‘Tu Mil Jaaye’ Is Out: SRK and Deepika Light Up His 61st Birthday",
    badge: "🎵 Song Out Now",
    badgeType: "lime",
    image: "/images/king-first-song-tu-mil-jaaye-shah-rukh-khan-deepika-padukone.jpg",
    href: "/king-first-song-tu-mil-jaaye-shah-rukh-khan-deepika-padukone",
    readOrTime: "3 MIN READ",
  },
  {
    id: "robert-downey-jr-pedro-pascal-halloween-swap",
    category: "Marvel & Hollywood",
    title: "Robert Downey Jr. and Pedro Pascal Swap Marvel Roles for Halloween",
    badge: "Halloween Swap",
    badgeType: "lime",
    image: "/images/robert-downey-jr-pedro-pascal-halloween-costume-swap.jpg",
    href: "/robert-downey-jr-pedro-pascal-halloween-costume-swap",
    readOrTime: "3 MIN READ",
  },
  {
    id: "iifa-2026-winners",
    category: "IIFA Awards 2026",
    title: "IIFA 2026 Winners List: Dhurandhar Wins 12 Awards, Ranveer Singh & Aneet Padda Win Big",
    badge: "IIFA Winners",
    badgeType: "lime",
    image: "/images/iifa-2026-winners-list.jpg",
    href: "/iifa-2026-winners-list",
    readOrTime: "4 MIN READ",
  },
  {
    id: "parivarik-manuranjan-ott-release",
    category: "OTT Premiere",
    title: "Parivarik ManuRanjan: Pankaj Tripathi & Aditi Rao Hydari's Rom-Com Sets Sony LIV Date",
    badge: "OTT Premiere",
    badgeType: "lime",
    image: "/images/parivarik-manuranjan-ott-release-date-sony-liv.jpg",
    href: "/parivarik-manuranjan-ott-release-date-sony-liv",
    readOrTime: "3 MIN READ",
  },
  {
    id: "ramayana-advance-booking-us",
    category: "Box Office",
    title: "Ramayana Advance Booking: US Sales Jump 27% After LA Premiere",
    badge: "Box Office Jump",
    badgeType: "lime",
    image: "/images/ramayana-advance-booking-us-jump-la-premiere.jpg",
    href: "/ramayana-advance-booking-us-jump-la-premiere",
    readOrTime: "3 MIN READ",
  },
  {
    id: "priyanka-chopra-we-were-here",
    category: "Oscar Contender",
    title: "Priyanka Chopra Joins Oscar-Qualified Short Film We Were Here",
    badge: "Oscar Qualified",
    badgeType: "lime",
    image: "/images/priyanka-chopra-we-were-here-executive-producer.jpg",
    href: "/priyanka-chopra-we-were-here-executive-producer",
    readOrTime: "3 MIN READ",
  },
  {
    id: "eetha-trailer-shraddha-kapoor",
    category: "Trailer & Folk Drama",
    title: "Eetha Trailer Out: Shraddha Kapoor Becomes Tamasha Queen Vithabai Narayangaonkar",
    badge: "Trailer Out",
    badgeType: "pink",
    image: "/images/eetha-trailer-shraddha-kapoor-vithabai-narayangaonkar.jpg",
    href: "/eetha-trailer-shraddha-kapoor-vithabai-narayangaonkar",
    readOrTime: "3 MIN READ",
  },
  {
    id: "patrick-stewart-dies-at-86",
    category: "Hollywood & Marvel",
    title: "Patrick Stewart Dies at 86: Avengers: Doomsday Will Be His Final Screen Role",
    badge: "In Memoriam",
    badgeType: "pink",
    image: "/images/patrick-stewart-dies-at-86-avengers-doomsday-final-role.jpg",
    href: "/patrick-stewart-dies-at-86-avengers-doomsday-final-role",
    readOrTime: "4 MIN READ",
  },
  {
    id: "siddharth-anand-king-srk",
    category: "Action Thriller",
    title: "Siddharth Anand’s “Time For The World” Post Has SRK Fans Guessing: Is a King Update Coming?",
    badge: "Cover Story",
    badgeType: "pink",
    image: "/images/siddharth-anand-time-for-the-world-king-srk-birthday.jpg",
    href: "/siddharth-anand-time-for-the-world-king-srk-birthday",
    readOrTime: "3 MIN READ",
  },
  {
    id: "junglywood-trailer-shaan-grover",
    category: "Trailer & Thriller",
    title: "Junglywood Trailer Out: Shaan R Grover Takes On Bollywood's Insider vs Outsider Debate",
    badge: "Trailer Out",
    badgeType: "pink",
    image: "/images/junglywood-trailer-shaan-r-grover.jpg",
    href: "/junglywood-trailer-shaan-r-grover",
    readOrTime: "3 MIN READ",
  },
  {
    id: "bhumi-akshay-priyadarshan-movie",
    category: "Comedy Thriller",
    title: "Bhumi Pednekar Joins Akshay Kumar in Priyadarshan’s Next Film",
    badge: "Exclusive Scoop",
    badgeType: "pink",
    image: "/images/bhumi-pednekar-akshay-kumar-priyadarshan-next-film.jpg",
    href: "/bhumi-pednekar-akshay-kumar-priyadarshan-next-film",
    readOrTime: "3 MIN READ",
  },
  {
    id: "janhvi-peddi-controversy-movie",
    category: "Cinema & Censorship",
    title: "Janhvi Kapoor Breaks Silence on Peddi Controversy: “A Violating Experience”",
    badge: "Exclusive",
    badgeType: "pink",
    image: "/images/janhvi-kapoor-peddi-controversy-koffee-with-karan-9.jpg",
    href: "/janhvi-kapoor-peddi-controversy-koffee-with-karan-9",
    readOrTime: "4 MIN READ",
  },
  {
    id: "ramayana-la-premiere-movie",
    category: "Releases & Premiere",
    title: "Inside Ramayana’s LA Premiere: Jada Pinkett Smith & ₹4,000 Cr Global Buzz",
    badge: "Global Premiere",
    badgeType: "pink",
    image: "/images/ramayana-la-premiere-ranbir-kapoor-yash-sai-pallavi.jpg",
    href: "/ramayana-la-premiere-ranbir-kapoor-yash-sai-pallavi",
    readOrTime: "4 MIN READ",
  },
  {
    id: "godzilla-minus-zero-skips-diwali",
    category: "IMAX Release Date",
    title: "Godzilla Minus Zero Finally Has an India Release Date: November 20, IMAX Confirmed",
    badge: "⚡ IMAX Date Out",
    badgeType: "lime",
    image: "/images/godzilla-minus-zero-india-release-delayed-ramayana.jpg",
    href: "/godzilla-minus-zero-india-release-delayed-ramayana",
    readOrTime: "3 MIN READ",
  },
];

export default function MoviesView() {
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
      {/* Main Navigation Header with Movies Marked Active */}
      <Header activeNav="Movies" />

      <main id="main-content" className="min-h-screen bg-[var(--ink)]">
        {/* Page Hero Header Banner */}
        <section className="ph-wrap">
          <div className="ph">
            <div className="crumb">
              <Link href="/">HOME</Link> / MOVIES
            </div>
            <h1 className="disp">
              <em>Movies</em>
            </h1>
            <p>
              Trailers, box office, clashes and spoiler-free verdicts — what to watch and what to skip.
            </p>
          </div>
        </section>

        {/* Lead Section: Latest Movie Published Article (Cover Story) + The Last 2 Blogs Uploaded Before It */}
        <section className="lead">
          {/* Featured Card: Love and War Trailer Views */}
          <Link
            href="/love-and-war-trailer-views-24-hours"
            className="feature-card group block"
            aria-label="Read full article: Love and War trailer gets 48 million views in 24 hours, but fans are split"
          >
            <div className="feature-media relative overflow-hidden">
              <Image
                src="/images/love-and-war-trailer-views-24-hours.jpg"
                alt="Love and War Trailer Views: 48 Million in 24 Hours — Ranbir Kapoor, Alia Bhatt and Vicky Kaushal"
                fill
                priority
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 980px) 100vw, 65vw"
              />
              <div className="noise" />
              <span className="badge lime feature-tag z-10">
                ⚡ 48.16M in 24H
              </span>
            </div>
            <div className="feature-body">
              <h2 className="disp text-white group-hover:text-[var(--lime)] transition-colors">
                Love and War trailer gets 48 million views in 24 hours, but fans are split
              </h2>
              <p>
                Love and War trailer got 48.16 million YouTube views in 24 hours and ranks 8th among Bollywood trailers. Check reactions and release date.
              </p>
              <div className="meta-row mt-3">
                <span className="text-[var(--lime)] font-bold">BOLLYWOOD &amp; MOVIES</span>
                <span className="dot-sep">·</span>
                <span>5 MIN READ</span>
                <span className="dot-sep">·</span>
                <span className="text-[var(--magenta)] font-bold">JUST IN</span>
              </div>
            </div>
          </Link>

          {/* Right Stack: The last movie blogs uploaded before this one */}
          <div className="stack">
            {/* Card 1: Vicky Kaushal Love & War */}
            <Link
              href="/vicky-kaushal-love-and-war-ranbir-warning-bhansali"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/vicky-kaushal-love-and-war-ranbir-warning-bhansali.jpg"
                  alt="Vicky Kaushal on Love & War: What Ranbir Kapoor Warned Him About Sanjay Leela Bhansali"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge lime z-10 relative">⚡ Trailer Launch</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Vicky Kaushal says Ranbir warned him about SLB&apos;s script changes on Love &amp; War
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--lime)] font-bold">BOLLYWOOD &amp; MOVIES</span>
                  <span className="dot-sep">◆</span>
                  <span>5 MIN READ</span>
                </div>
              </div>
            </Link>

            {/* Card 2: Stree 3 Update */}
            <Link
              href="/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters.jpg"
                  alt="Stree 3 Will Be the Biggest Film Yet, Says Dinesh Vijan"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge lime z-10 relative">⚡ MHCU Crossover</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Stree 3 Will Be the Biggest Film in the Franchise, Promises Dinesh Vijan
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--lime)] font-bold">BOLLYWOOD &amp; MOVIES</span>
                  <span className="dot-sep">◆</span>
                  <span>4 MIN READ</span>
                </div>
              </div>
            </Link>

            {/* Card 3: Maatrubhumi Review */}
            <Link
              href="/maatrubhumi-review-cast-plot-release-details"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/maatrubhumi-review-cast-plot-release-details.jpg"
                  alt="Maatrubhumi Review — Salman Khan as Colonel Bikkumalla Santosh Babu in War Drama"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge lime z-10 relative">⚡ Movie Review</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Maatrubhumi Review: Cast, Plot, Budget, Release Details and Early Reactions
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--lime)] font-bold">BOLLYWOOD &amp; MOVIE REVIEW</span>
                  <span className="dot-sep">◆</span>
                  <span>4 MIN READ</span>
                </div>
              </div>
            </Link>

            {/* Card 4: Eetha Movie Review */}
            <Link
              href="/eetha-movie-review-shraddha-kapoor"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/eetha-movie-review-shraddha-kapoor.jpg"
                  alt="Eetha Movie Review — Shraddha Kapoor Leads Laxman Utekar's Lavani Drama"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge lime z-10 relative">⚡ Movie Review</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Eetha Movie Review: Shraddha Kapoor Impresses, But Critics Say the Film Is Too Loud
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--lime)] font-bold">BOLLYWOOD &amp; MOVIE REVIEW</span>
                  <span className="dot-sep">◆</span>
                  <span>4 MIN READ</span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* All Movie Buzz Grid */}
        <section className="section" id="movie-grid">
          <div className="section-head">
            <div>
              <h2 className="text-white">
                All <span className="accent">Movie Buzz</span>
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--lime)] font-bold">
              {movieArticles.length} STORIES PUBLISHED
            </span>
          </div>

          <div className="grid">
            {movieArticles.map((art) => (
              <Link
                key={art.id}
                href={art.href}
                className={`card ${art.mediaClass || "m1"} group flex flex-col justify-between`}
              >
                <div className="card-media relative overflow-hidden">
                  {art.image ? (
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                    />
                  ) : null}
                  <span
                    className={`badge ${
                      art.badgeType === "pink" ? "pink" : ""
                    } z-10 relative`}
                  >
                    {art.badge}
                  </span>
                </div>
                <div className="card-body">
                  <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16.5px] leading-[1.32]">
                    {art.title}
                  </h3>
                  <div className="meta-row mt-3">
                    <span
                      className={`font-bold uppercase ${
                        art.badgeType === "pink"
                          ? "text-[var(--magenta)]"
                          : "text-[var(--lime)]"
                      }`}
                    >
                      {art.category}
                    </span>
                    <span className="dot-sep">◆</span>
                    <span>{art.readOrTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Band: Never miss a plot twist again */}
        <section className="cta-band">
          <h2 className="disp text-white">
            Never miss a <span>plot twist</span> again
          </h2>
          <p>
            Drop your email. Get the juiciest movie updates, trailers and box office scoops before your group chat does.
          </p>
          <form className="cta-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              aria-label="Email address for Movies updates"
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
