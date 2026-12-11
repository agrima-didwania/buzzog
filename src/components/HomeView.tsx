"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  editorialArticles,
  getHomePageArticles,
  getTotalHomePages,
} from "@/data/editorial-articles";

interface PollData {
  id: string;
  question: string;
  category: string;
  options: {
    id: string;
    label: string;
    votes: number;
    percentage: number;
  }[];
  totalVotes: number;
}

function getOrCreateVoterToken(): string {
  if (typeof window === "undefined") return "voter_ssr";
  let token = localStorage.getItem("buzz_voter_token");
  if (!token) {
    token = "voter_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 8);
    localStorage.setItem("buzz_voter_token", token);
  }
  return token;
}

interface HomeViewProps {
  initialPage?: number;
}

export default function HomeView({ initialPage = 1 }: HomeViewProps) {
  // Category Filter State (All + 5 categories: Latest, Exclusive, Reality TV Updates, Bollywood, News)
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(initialPage);

  // Community Poll State (real persistence via /api/poll)
  const [poll, setPoll] = useState<PollData>({
    id: "king-tu-mil-jaaye-song-poll",
    question: "King is back with a new track, ‘Tu Mil Jaaye’! 🎶 But has it won your heart? Tell us what you think. Vote now!",
    category: "New Music Track",
    options: [
      { id: "A", label: "❤️ Loved it! Already on repeat.", votes: 0, percentage: 0 },
      { id: "B", label: "🔥 It's a chartbuster! King nailed it.", votes: 0, percentage: 0 },
      { id: "C", label: "🙂 It's good, but not his best.", votes: 0, percentage: 0 },
      { id: "D", label: "👎 Not really my vibe.", votes: 0, percentage: 0 },
    ],
    totalVotes: 0,
  });
  const [pollVoted, setPollVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [votingLoading, setVotingLoading] = useState(false);

  // Newsletter State
  const [email, setEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [subscribeMessage, setSubscribeMessage] = useState("");
  const [subscribeError, setSubscribeError] = useState("");

  // Check if user has already voted on this device & fetch latest poll data (with live refresh)
  useEffect(() => {
    let isMounted = true;
    const loadPollState = async () => {
      try {
        const res = await fetch("/api/poll", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (isMounted && data?.options) {
            setPoll(data);
            const hasVotedLocal = localStorage.getItem(`buzz_poll_voted_${data.id}`);
            if (hasVotedLocal) {
              setPollVoted(true);
              setSelectedOption(hasVotedLocal);
            }
          }
        }
      } catch {
        const hasVotedLocal = localStorage.getItem("buzz_poll_voted_king-tu-mil-jaaye-song-poll");
        if (isMounted && hasVotedLocal) {
          setPollVoted(true);
          setSelectedOption(hasVotedLocal);
        }
      }
    };

    loadPollState();

    // Auto-refresh poll every 10 seconds so visitors see live real-time vote updates
    const interval = setInterval(loadPollState, 10000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Handle Poll Vote Submission
  const handleVote = async (optionId: string) => {
    if (pollVoted || votingLoading) return;
    setVotingLoading(true);

    try {
      const voterToken = getOrCreateVoterToken();

      const res = await fetch("/api/poll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optionId, voterToken }),
      });

      const data = await res.json();
      if (res.ok && data.poll) {
        setPoll(data.poll);
        setPollVoted(true);
        setSelectedOption(optionId);
        localStorage.setItem(`buzz_poll_voted_${data.poll.id}`, optionId);
      }
    } catch (err) {
      console.error("[Poll Vote Error]:", err);
    } finally {
      setVotingLoading(false);
    }
  };

  // Handle Newsletter Join & Welcome Email
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || submitting) return;

    setSubmitting(true);
    setSubscribeError("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Subscription failed. Please check your email and try again.");
      }

      setNewsletterSubmitted(true);
      setSubscribeMessage(data.message || "YOU'RE IN. WELCOME TO THE BUZZ SQUAD 🎉 Check your email!");
      setEmail("");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setSubscribeError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  // The 5 requested categories: Latest, Exclusive, Reality TV Updates, Bollywood & Hollywood, News (plus All filter option)
  const categories = [
    "All",
    "Latest",
    "Exclusive",
    "Reality TV Updates",
    "Bollywood & Hollywood",
    "News",
  ];


  const visibleArticles =
    activeCategory === "All"
      ? editorialArticles
      : editorialArticles.filter(
          (art) =>
            art.category === activeCategory ||
            art.secondaryCategory === activeCategory ||
            (activeCategory === "Bollywood & Hollywood" &&
              (art.category === "Bollywood" || art.category === "Bollywood & Hollywood" || art.secondaryCategory === "Bollywood & Hollywood")) ||
            (activeCategory === "Bollywood" &&
              (art.category === "Bollywood" || art.category === "Bollywood & Hollywood"))
        );

  const effectivePage = activeCategory === "All" ? initialPage : currentPage;
  const totalPages = getTotalHomePages(visibleArticles.length);
  const pageArticles = getHomePageArticles(visibleArticles, effectivePage);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;
    setCurrentPage(newPage);
    const el = document.getElementById("news");
    if (el) {
      const yOffset = -85;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Instructed preservation: "and keep the live community poll as it is. dont chnage that"
  const showPollCard = true;

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--lavender)] flex flex-col justify-between">
      {/* ===== NAV ===== */}
      <Header activeNav="Home" />

      {/* ===== HERO: MAIN FEATURED STORY & TRENDING ===== */}
      <main id="main-content">
        {initialPage === 1 && (
        <section className="hero" id="featured">
          {/* 1. Main Featured Story (Commanding Top Story Presentation) */}
          <Link
            href="/orry-reacts-sara-ali-khan-koffee-with-karan-9"
            className="feature-card flex flex-col transition-all hover:border-[var(--lime)] focus-visible:ring-2 focus-visible:ring-[var(--lime)] group"
            style={{ textDecoration: "none", color: "inherit" }}
            aria-label="Read full article: Orry Says “Game Has Only Just Begun” After Sara and Ibrahim Ali Khan Speak on Koffee With Karan 9"
          >
            <div className="feature-media" style={{ overflow: "hidden", position: "relative" }}>
              <Image
                src="/images/orry-reacts-sara-ali-khan-koffee-with-karan-9.jpg"
                alt="Orry Reacts to Sara Ali Khan and Ibrahim Ali Khan on Koffee With Karan 9"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 750px"
                style={{ objectFit: "cover", objectPosition: "center" }}
                className="group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="noise" style={{ pointerEvents: "none" }}></div>
              <div className="feature-tag flex items-center gap-2">
                <span className="badge lime">⚡ BOLLYWOOD &amp; GOSSIP</span>
                <span className="badge pink">KWK 9 Fallout</span>
                <span className="badge">Orry · Sara · Ibrahim</span>
              </div>
            </div>
            <div className="feature-body">
              <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[var(--lime)] font-bold tracking-wider uppercase">
                <span>★ TOP STORY · BOLLYWOOD &amp; GOSSIP</span>
              </div>
              <h1 className="disp" style={{ color: "#fff" }}>
                Orry Says &ldquo;Game Has Only Just Begun&rdquo; After Sara and Ibrahim Ali Khan Speak on Koffee With Karan 9
              </h1>
              <p>
                Sara Ali Khan said she regrets introducing Orry to her family on Koffee With Karan 9. Orry replied, &ldquo;Game has only just begun.&rdquo; Here is the full story.
              </p>

              {/* Editorial Highlights Box */}
              <div className="feature-highlights">
                <div className="feature-highlights-header">
                  <span className="w-2 h-2 rounded-full bg-[var(--lime)] animate-pulse inline-block"></span>
                  <span>Inside the KWK 9 Fallout — Sara&apos;s Apology, Ibrahim&apos;s One Word &amp; Orry&apos;s Reply</span>
                </div>
                <ul className="feature-highlights-list">
                  <li className="feature-highlights-item">
                    <span className="feature-highlights-bullet">✦</span>
                    <span>
                      <strong className="text-white font-medium">Sara&apos;s Regret:</strong> Sara said she feels sorry for &ldquo;inflicting him on my family&rdquo; and wished him peace and distance from her.
                    </span>
                  </li>
                  <li className="feature-highlights-item">
                    <span className="feature-highlights-bullet">✦</span>
                    <span>
                      <strong className="text-white font-medium">Ibrahim Calls Him &ldquo;Irrelevant&rdquo;:</strong> After initially saying &ldquo;no comment,&rdquo; Ibrahim picked one word for Orry in the rapid-fire round.
                    </span>
                  </li>
                  <li className="feature-highlights-item">
                    <span className="feature-highlights-bullet">✦</span>
                    <span>
                      <strong className="text-white font-medium">Orry Responds on Instagram:</strong> Replying to a fan telling him to leave them alone, Orry wrote: &ldquo;Game has only just begun and they have opened the door to it (sic).&rdquo;
                    </span>
                  </li>
                </ul>
              </div>

              <div className="meta-row mt-auto pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span>BOLLYWOOD &amp; GOSSIP</span>
                  <span className="dot-sep">◆</span>
                  <span>5 MIN READ</span>
                  <span className="dot-sep">◆</span>
                  <span style={{ color: "var(--lime)" }}>TOP STORY</span>
                </div>
                <span className="text-xs font-mono font-bold text-[var(--lime)] hidden sm:inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Full Report →
                </span>
              </div>
            </div>
          </Link>

          {/* 2. Trending Stories Panel (Genuine, Non-Repeating Stories) */}
          <div className="trend-panel" aria-label="Trending Stories Panel">
            <h2>
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--lime)] animate-pulse inline-block"></span>
              ⚡ Trending Stories
            </h2>
            <div className="trend-item">
              <span className="trend-rank">01</span>
              <div className="trend-text">
                <Link
                  href="/orry-reacts-sara-ali-khan-koffee-with-karan-9"
                  style={{ color: "inherit" }}
                >
                  <h3>Orry fires back after Sara &amp; Ibrahim Ali Khan speak on KWK 9: &ldquo;Game has only just begun&rdquo;</h3>
                  <span>BOLLYWOOD &amp; GOSSIP</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">02</span>
              <div className="trend-text">
                <Link
                  href="/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters"
                  style={{ color: "inherit" }}
                >
                  <h3>Stree 3 biggest film yet: Dinesh Vijan says script is ready, teases MHCU crossover &amp; 2027–2028 release window</h3>
                  <span>BOLLYWOOD &amp; MOVIES</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">03</span>
              <div className="trend-text">
                <Link
                  href="/top-5-indian-web-series-2026-ranked"
                  style={{ color: "inherit" }}
                >
                  <h3>Top 5 Indian Web Series 2026: Made in India tops experts &amp; Ormax, Taskaree #2 &amp; Pritam and Pedro hits 23.5M</h3>
                  <span>WEB SERIES &amp; OTT</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">04</span>
              <div className="trend-text">
                <Link
                  href="/shraddha-kapoor-teary-eetha-theatre-visit-fans"
                  style={{ color: "inherit" }}
                >
                  <h3>Shraddha Kapoor cries at Eetha Mumbai screening: fan quotes, Siddhanth&apos;s hug &amp; ₹28.9 Cr weekend estimates</h3>
                  <span>BOLLYWOOD &amp; BOX OFFICE</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">05</span>
              <div className="trend-text">
                <Link
                  href="/3-idiots-2-not-shelved-source-denies-reports"
                  style={{ color: "inherit" }}
                >
                  <h3>3 Idiots 2 Not Shelved? Source calls reports baseless after Mid-Day claim on Rajkumar Hirani &amp; Akshay Kumar</h3>
                  <span>BOLLYWOOD &amp; SEQUELS</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">06</span>
              <div className="trend-text">
                <Link
                  href="/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo"
                  style={{ color: "inherit" }}
                >
                  <h3>KWK 9 Promo: Ibrahim Ali Khan shows his hearing aid, Sara talks dating &amp; Dec 9 JioHotstar streaming details</h3>
                  <span>BOLLYWOOD &amp; REALITY TV</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">07</span>
              <div className="trend-text">
                <Link
                  href="/maatrubhumi-review-cast-plot-release-details"
                  style={{ color: "inherit" }}
                >
                  <h3>Maatrubhumi Review: Salman Khan &amp; Chitrangda Singh&apos;s Rs 125 Cr Galwan war drama, early reactions &amp; Eetha clash</h3>
                  <span>BOLLYWOOD &amp; MOVIES</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">08</span>
              <div className="trend-text">
                <Link
                  href="/eetha-movie-review-shraddha-kapoor"
                  style={{ color: "inherit" }}
                >
                  <h3>Eetha Review: Shraddha Kapoor&apos;s Lavani drama divides critics (up to 4.5★), family legal row &amp; Maatrubhumi clash</h3>
                  <span>BOLLYWOOD &amp; MOVIES</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">09</span>
              <div className="trend-text">
                <Link
                  href="/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding"
                  style={{ color: "inherit" }}
                >
                  <h3>Did SRK attend Rinku Singh&apos;s wedding? Reports say he skipped ceremony despite 2023 promise &amp; unfollow buzz</h3>
                  <span>BOLLYWOOD &amp; NEWS</span>
                </Link>
              </div>
            </div>
            <div className="trend-item">
              <span className="trend-rank">10</span>
              <div className="trend-text">
                <Link
                  href="/kabhi-khushi-kabhie-gham-re-release-date"
                  style={{ color: "inherit" }}
                >
                  <h3>K3G re-releases on December 11 for 25th anniversary: Karan Johar&apos;s note, cast &amp; Hrithik–Kareena reunion</h3>
                  <span>BOLLYWOOD &amp; MOVIES</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* ===== LATEST NEWS & FRESH BUZZ SECTION ===== */}
        <section className="section" id="news">
          <div className="section-head">
            <div>
              {initialPage > 1 ? (
                <h1>
                  Fresh <span className="accent">Buzz</span> &amp; Latest News — Page {initialPage}
                </h1>
              ) : (
                <h2>
                  Fresh <span className="accent">Buzz</span> &amp; Latest News
                </h2>
              )}
              <p className="text-xs font-mono text-[var(--muted)] mt-1 tracking-wider uppercase">
                Verified reporting across Bollywood, Cinema & Reality TV
              </p>
            </div>
            <span className="text-xs font-mono text-[var(--lime)] font-bold hidden sm:inline-block">
              UPDATED HOURLY
            </span>
          </div>

          {/* Category Filter Strip: The 5 Requested Categories (Latest, Exclusive, Reality TV Updates, Bollywood, News) */}
          <div className="cat-strip mb-6" id="categories" role="tablist" aria-label="Filter Buzz by Category">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => { setActiveCategory(activeCategory === cat ? "All" : cat); setCurrentPage(1); }}
                className={`cat-chip ${activeCategory === cat ? "on" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid">
            {/* Editorial Article Cards */}
            {pageArticles.map((article) => {
              const cardContent = (
                <>
                  <div
                    className="card-media relative overflow-hidden"
                    style={{
                      background: article.bgGradient || undefined,
                      position: "relative",
                    }}
                  >
                    {article.image && (
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                        style={{ objectFit: "cover" }}
                      />
                    )}
                    {article.watermarkText && (
                      <>
                        <div
                          className={`absolute inset-0 opacity-15 pointer-events-none flex items-center justify-center font-anton text-7xl ${article.watermarkColor} font-extrabold select-none tracking-widest`}
                        >
                          {article.watermarkText}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#111115] to-transparent pointer-events-none" />
                      </>
                    )}
                    <span className={`badge ${article.badgeType === "pink" ? "pink" : ""}`}>
                      {article.badge}
                    </span>
                  </div>
                  <div className="card-body">
                    <h3>{article.title}</h3>
                    <p className="card-excerpt">{article.excerpt}</p>
                    <div className="meta-row">
                      <span>{article.displayCategory}</span>
                      <span className="dot-sep">◆</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </>
              );

              if (article.href) {
                return (
                  <Link
                    key={article.id}
                    id={article.anchorId}
                    href={article.href}
                    className="card focus-visible:ring-2 focus-visible:ring-[var(--lime)]"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div
                  key={article.id}
                  id={article.anchorId}
                  className="card focus-visible:ring-2 focus-visible:ring-[var(--lime)]"
                >
                  {cardContent}
                </div>
              );
            })}

            {/* REAL COMMUNITY POLL CARD (Persisted via /api/poll) */}
            {effectivePage === 1 && showPollCard && (
              <div className="poll-card" id="polls">
                <span className="badge pink">🗳️ Live Community Poll</span>
                <h3>{poll.question}</h3>

                <div className="poll-options-list flex flex-col gap-2.5 my-3">
                  {poll.options.map((opt) => {
                    const isSelected = selectedOption === opt.id;
                    const voteCount = opt.votes || 0;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`poll-opt ${isSelected ? "selected" : ""} ${pollVoted ? "voted" : ""}`}
                        onClick={() => handleVote(opt.id)}
                        disabled={pollVoted || votingLoading}
                        aria-label={
                          pollVoted
                            ? `${opt.label}: ${voteCount} ${voteCount === 1 ? "vote" : "votes"}`
                            : `Vote for ${opt.label}`
                        }
                      >
                        <div className="poll-opt-label flex justify-between items-baseline gap-2.5">
                          <span className="text-left leading-snug">{opt.label}</span>
                          {pollVoted && (
                            <span className="pct font-mono font-bold whitespace-nowrap shrink-0 text-xs">
                              {voteCount} {voteCount === 1 ? "vote" : "votes"}
                            </span>
                          )}
                        </div>
                        {pollVoted && (
                          <div className="poll-bar-track">
                            <div
                              className="poll-bar-fill"
                              style={{
                                width: `${
                                  poll.totalVotes > 0
                                    ? Math.round((voteCount / poll.totalVotes) * 100)
                                    : 0
                                }%`,
                                background: isSelected ? "var(--lime)" : undefined,
                              }}
                            ></div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {pollVoted ? (
                  <>
                    <div className="poll-votes font-mono text-xs text-[var(--muted)] mt-1">
                      {poll.totalVotes}{" "}
                      {poll.totalVotes === 1
                        ? "verified community vote recorded"
                        : "verified community votes recorded"}
                    </div>
                    <div
                      className="poll-locked-msg text-xs text-[var(--lime)] font-mono font-bold mt-1"
                      role="status"
                    >
                      ✓ Vote recorded — thanks for having your say!
                    </div>
                  </>
                ) : (
                  <div className="poll-votes font-mono text-xs text-[var(--muted)] mt-1">
                    {poll.totalVotes > 0
                      ? `${poll.totalVotes} ${
                          poll.totalVotes === 1
                            ? "verified community vote recorded · Tap an option to vote"
                            : "verified community votes recorded · Tap an option to vote"
                        }`
                      : "Tap an option to cast your vote and see live results"}
                  </div>
                )}

                <div className="meta-row mt-auto pt-3 border-t border-white/[0.06]">
                  <span>COMMUNITY FORUM</span>
                  <span className="dot-sep">◆</span>
                  <span>LIVE PERSISTED</span>
                </div>
              </div>
            )}
          </div>

          {/* Pagination Navigation Bar */}
          {totalPages > 1 && (
            <nav
              className="pagination flex items-center justify-center gap-1.5 sm:gap-2 mt-12 mb-4 py-3 flex-wrap"
              aria-label="Fresh Buzz articles pagination"
            >
              {/* Previous Page Link/Button */}
              {activeCategory === "All" ? (
                effectivePage === 1 ? (
                  <span
                    aria-disabled="true"
                    className="h-10 px-3.5 rounded-xl bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] font-mono font-semibold text-xs flex items-center gap-1.5 opacity-25 pointer-events-none"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                    <span className="hidden sm:inline">Prev</span>
                  </span>
                ) : (
                  <Link
                    href={effectivePage - 1 === 1 ? "/" : `/page/${effectivePage - 1}`}
                    className="h-10 px-3.5 rounded-xl bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] hover:text-white hover:border-[var(--lime)] hover:bg-[var(--ink-3)] font-mono font-semibold text-xs flex items-center gap-1.5 transition-all"
                    aria-label="Previous Page"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                    <span className="hidden sm:inline">Prev</span>
                  </Link>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="h-10 px-3.5 rounded-xl bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] hover:text-white hover:border-[var(--lime)] hover:bg-[var(--ink-3)] font-mono font-semibold text-xs flex items-center gap-1.5 transition-all disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
                  aria-label="Previous Page"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                  <span className="hidden sm:inline">Prev</span>
                </button>
              )}

              {/* Numbered Page Links/Buttons */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isActive = effectivePage === pageNum;
                const cls = `h-10 min-w-10 px-3 rounded-xl font-mono font-bold text-sm flex items-center justify-center transition-all ${
                  isActive
                    ? "bg-[var(--lime)] text-[var(--ink)] shadow-[0_0_16px_rgba(111,207,74,0.35)] scale-105"
                    : "bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] hover:text-white hover:border-[var(--lime)] hover:bg-[var(--ink-3)]"
                }`;
                if (activeCategory === "All") {
                  return (
                    <Link
                      key={pageNum}
                      href={pageNum === 1 ? "/" : `/page/${pageNum}`}
                      aria-current={isActive ? "page" : undefined}
                      className={cls}
                    >
                      {pageNum}
                    </Link>
                  );
                }
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={isActive ? "page" : undefined}
                    className={`${cls} cursor-pointer`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Page Link/Button */}
              {activeCategory === "All" ? (
                effectivePage === totalPages ? (
                  <span
                    aria-disabled="true"
                    className="h-10 px-3.5 rounded-xl bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] font-mono font-semibold text-xs flex items-center gap-1.5 opacity-25 pointer-events-none"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </span>
                ) : (
                  <Link
                    href={`/page/${effectivePage + 1}`}
                    className="h-10 px-3.5 rounded-xl bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] hover:text-white hover:border-[var(--lime)] hover:bg-[var(--ink-3)] font-mono font-semibold text-xs flex items-center gap-1.5 transition-all"
                    aria-label="Next Page"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </Link>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="h-10 px-3.5 rounded-xl bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] hover:text-white hover:border-[var(--lime)] hover:bg-[var(--ink-3)] font-mono font-semibold text-xs flex items-center gap-1.5 transition-all disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
                  aria-label="Next Page"
                >
                  <span className="hidden sm:inline">Next</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              )}
            </nav>
          )}
        </section>

        {/* ===== BUZZ-O-METER (Transparent Editorial Heat Index) ===== */}
        <section className="meter-section" id="buzz-o-meter">
          <div className="meter-inner">
            <div className="meter-head">
              <h2 className="disp">The Buzz-O-Meter</h2>
              <p>
                Weekly Entertainment Heat Index — measured by search volume, social sentiment & box office tracking.
              </p>
            </div>
            <div className="meter-list">
              <div className="meter-row">
                <div className="meter-name">
                  <span className="font-anton text-base text-neutral-500 w-5">01</span>
                  <span className="meter-avatar" style={{ background: "var(--lime)" }}>
                    R
                  </span>
                  <span>Ramayana in LA World Premiere</span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "98%" }}></div>
                </div>
                <div className="meter-score font-mono font-bold">98</div>
              </div>

              <div className="meter-row">
                <div className="meter-name">
                  <span className="font-anton text-base text-neutral-500 w-5">02</span>
                  <span className="meter-avatar" style={{ background: "var(--magenta)" }}>
                    G
                  </span>
                  <span>Godzilla Minus Zero IMAX Release</span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "92%" }}></div>
                </div>
                <div className="meter-score font-mono font-bold">92</div>
              </div>

              <div className="meter-row">
                <div className="meter-name">
                  <span className="font-anton text-base text-neutral-500 w-5">03</span>
                  <span className="meter-avatar" style={{ background: "#8b6fe0" }}>
                    V
                  </span>
                  <span>Vijay & Rashmika Legal Complaint</span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "87%" }}></div>
                </div>
                <div className="meter-score font-mono font-bold">87</div>
              </div>

              <div className="meter-row" id="bigg-boss">
                <div className="meter-name">
                  <span className="font-anton text-base text-neutral-500 w-5">04</span>
                  <span className="meter-avatar" style={{ background: "#e08b6f" }}>
                    B
                  </span>
                  <span>Bigg Boss Weekend Nominations</span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "81%" }}></div>
                </div>
                <div className="meter-score font-mono font-bold">81</div>
              </div>

              <div className="meter-row">
                <div className="meter-name">
                  <span className="font-anton text-base text-neutral-500 w-5">05</span>
                  <span className="meter-avatar" style={{ background: "#6fd0e0" }}>
                    S
                  </span>
                  <span>Splitsvilla Elimination Heat</span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "74%" }}></div>
                </div>
                <div className="meter-score font-mono font-bold">74</div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== NEWSLETTER CTA BAND ===== */}
        <section className="cta-band" aria-labelledby="ctaHeading">
          <h2 className="disp" id="ctaHeading">
            Never miss a <span>plot twist</span> again
          </h2>
          <p>Drop your email. Get the juiciest updates before your group chat does.</p>
          <form className="cta-form" onSubmit={handleNewsletterSubmit}>
            <label htmlFor="newsletterEmail" className="sr-only">
              Email Address for Buzz Squad Newsletter
            </label>
            <input
              id="newsletterEmail"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribeError) setSubscribeError("");
              }}
              placeholder="Enter your email address..."
              required
              disabled={submitting}
              className="focus-visible:ring-2 focus-visible:ring-[var(--lime)]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="focus-visible:ring-2 focus-visible:ring-[var(--lime)] cursor-pointer"
            >
              {submitting ? "Joining..." : "Join the Buzz Squad"}
            </button>
          </form>
          <div
            className="cta-note"
            id="ctaNote"
            role="status"
            aria-live="polite"
            style={
              subscribeError
                ? { color: "var(--magenta)", fontWeight: "bold" }
                : newsletterSubmitted
                ? { color: "var(--lime)", fontWeight: "bold" }
                : {}
            }
          >
            {subscribeError
              ? `⚠️ ${subscribeError}`
              : newsletterSubmitted
              ? subscribeMessage
              : "NO SPAM. JUST DRAMA. UNSUBSCRIBE ANYTIME."}
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <Footer />
    </div>
  );
}
