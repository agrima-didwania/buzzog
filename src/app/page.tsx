"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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

export default function Home() {
  // Category Filter State (All + 5 categories: Latest, Exclusive, Reality TV Updates, Bollywood, News)
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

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

  // 5 Verified editorial stories mapped directly to the 5 requested categories (Latest published article in Latest)
  interface EditorialArticle {
    id: string;
    anchorId: string;
    href?: string;
    title: string;
    excerpt: string;
    category: string;
    secondaryCategory?: string;
    displayCategory: string;
    badge: string;
    badgeType: string;
    readTime: string;
    image?: string;
    bgGradient?: string;
    watermarkText?: string;
    watermarkColor?: string;
  }

  const editorialArticles: EditorialArticle[] = [
    {
      id: "orry-reacts-sara-ali-khan-koffee-with-karan-9",
      anchorId: "orry-kwk9-reaction-story",
      href: "/orry-reacts-sara-ali-khan-koffee-with-karan-9",
      title: "Orry Says “Game Has Only Just Begun” After Sara and Ibrahim Ali Khan Speak on Koffee With Karan 9",
      excerpt: "Sara Ali Khan said she regrets introducing Orry to her family on Koffee With Karan 9. Orry replied, “Game has only just begun.” Here is the full story.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & GOSSIP",
      badge: "KWK 9 Fallout",
      badgeType: "lime",
      readTime: "5 MIN READ",
      image: "/images/orry-reacts-sara-ali-khan-koffee-with-karan-9.jpg",
    },
    {
      id: "stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
      anchorId: "stree-3-dinesh-vijan-story",
      href: "/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters",
      title: "Stree 3 Will Be the Biggest Film in the Franchise, Promises Dinesh Vijan",
      excerpt: "Dinesh Vijan says Stree 3 will be the franchise's biggest film, with Maddock universe characters uniting. Script is ready. Here's what we know so far.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "MHCU Crossover",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/stree-3-biggest-film-dinesh-vijan-maddock-universe-characters.jpg",
    },
    {
      id: "top-5-indian-web-series-2026-ranked",
      anchorId: "top-5-web-series-2026-story",
      href: "/top-5-indian-web-series-2026-ranked",
      title: "Top 5 Indian Web Series of 2026: We Compared the Lists and Ranked Them",
      excerpt: "We compared Filmfare, Ormax and Hollywood Reporter India to rank the top 5 Indian web series of 2026. See why Made in India: A Titan Story is number one.",
      category: "Web Series",
      secondaryCategory: "Latest",
      displayCategory: "WEB SERIES & OTT",
      badge: "2026 Rankings",
      badgeType: "lime",
      readTime: "5 MIN READ",
      image: "/images/top-5-indian-web-series-2026-ranked.jpg",
    },
    {
      id: "shraddha-kapoor-teary-eetha-theatre-visit-fans",
      anchorId: "shraddha-kapoor-eetha-visit-story",
      href: "/shraddha-kapoor-teary-eetha-theatre-visit-fans",
      title: "Shraddha Kapoor Gets Teary-Eyed at Eetha Screening, Thanks Fans for Their Love",
      excerpt: "Shraddha Kapoor got teary during a surprise Eetha theatre visit and thanked fans. Read what she said, box office update and Siddhanth's reaction.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & BOX OFFICE",
      badge: "Theatre Reaction",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/shraddha-kapoor-teary-eetha-theatre-visit-fans.jpg",
    },
    {
      id: "3-idiots-2-not-shelved-source-denies-reports",
      anchorId: "3-idiots-2-status-story",
      href: "/3-idiots-2-not-shelved-source-denies-reports",
      title: "Is 3 Idiots 2 Really Shelved? Here Is What We Know",
      excerpt: "Reports said 3 Idiots 2 is on hold, but a source says it is very much on. Here is what Hirani, Aamir Khan and the reports say so far.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & SEQUELS",
      badge: "Sequel Status",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/3-idiots-2-not-shelved-source-denies-reports.jpg",
    },
    {
      id: "koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
      anchorId: "kwk-9-ibrahim-sara-story",
      href: "/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
      title: "Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating",
      excerpt: "Ibrahim Ali Khan debuts on Koffee With Karan 9 with Sara. See what the promo shows about his hearing aid, Sara's dating reply and the release date.",
      category: "Reality TV Updates",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & REALITY TV",
      badge: "KWK 9 Promo",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg",
    },
    {
      id: "maatrubhumi-review-cast-plot-release-details",
      anchorId: "maatrubhumi-review-story",
      href: "/maatrubhumi-review-cast-plot-release-details",
      title: "Maatrubhumi Review: Cast, Plot, Budget, Release Details and Early Reactions",
      excerpt: "Salman Khan's Maatrubhumi is out in theatres. Read the cast, plot, budget, CBFC rating, early reactions and the box office clash with Eetha.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "Movie Review",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/maatrubhumi-review-cast-plot-release-details.jpg",
    },
    {
      id: "eetha-movie-review-shraddha-kapoor",
      anchorId: "eetha-movie-review-story",
      href: "/eetha-movie-review-shraddha-kapoor",
      title: "Eetha Movie Review: Shraddha Kapoor Impresses, But Critics Say the Film Is Too Loud",
      excerpt: "Eetha review roundup: Shraddha Kapoor leads a Lavani drama, but critics are split. Read the story, music, cast, ratings and the family row here.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "Movie Review",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/eetha-movie-review-shraddha-kapoor.jpg",
    },
    {
      id: "shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
      anchorId: "srk-gauri-rinku-wedding-story",
      href: "/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
      title: "Shah Rukh Khan Skips Rinku Singh's Wedding Despite 2023 Promise, Reports Say",
      excerpt: "SRK was spotted at the airport, but reports say he missed Rinku Singh's wedding. Read the 2023 promise, who attended and the unfollow buzz.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Wedding Update",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg",
    },
    {
      id: "kabhi-khushi-kabhie-gham-re-release-date",
      anchorId: "k3g-re-release-story",
      href: "/kabhi-khushi-kabhie-gham-re-release-date",
      title: "Kabhi Khushi Kabhie Gham Returns to Theatres on December 11 for Its 25th Anniversary",
      excerpt: "Kabhi Khushi Kabhie Gham is back in theatres on December 11 for its 25th anniversary. Check the cast, Karan Johar's message and what we know so far.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "Re-Release: Dec 11",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/kabhi-khushi-kabhie-gham-re-release-date.jpg",
    },
    {
      id: "tedhi-hain-par-meri-hain-shooting-wrap",
      anchorId: "tedhi-hain-par-meri-hain-wrap-story",
      href: "/tedhi-hain-par-meri-hain-shooting-wrap",
      title: "Tedhi Hain Par Meri Hain: Jitendra Kumar and Mahvash Finish Shooting Their Romantic Comedy",
      excerpt: "Jitendra Kumar and Mahvash have wrapped shooting for Tedhi Hain Par Meri Hain in Rajasthan. Check cast, story, crew and the mid-2027 release plan.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "Shooting Wrapped",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/tedhi-hain-par-meri-hain-shooting-wrap.jpg",
    },
    {
      id: "panchayat-season-5-review",
      anchorId: "panchayat-5-review-story",
      href: "/panchayat-season-5-review",
      title: "Panchayat Season 5 Review: Story, Cast, Critic Ratings and Is It Worth Watching?",
      excerpt: "Panchayat Season 5 review: story, cast, what works, what doesn't, critic ratings and whether the new Phulera season is worth your time. Read now.",
      category: "Web Series",
      secondaryCategory: "Latest",
      displayCategory: "WEB SERIES REVIEW",
      badge: "Series Review",
      badgeType: "lime",
      readTime: "5 MIN READ",
      image: "/images/panchayat-season-5-review.jpg",
    },
    {
      id: "yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
      anchorId: "yeh-prem-mol-liya-budget-story",
      href: "/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
      title: "Yeh Prem Mol Liya Earns Back Its Full Budget Before Release: Here's How",
      excerpt: "Ayushmann Khurrana's Yeh Prem Mol Liya earned about ₹70 crore from OTT, music and TV rights, beating its ₹61 crore cost. See the breakup.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & BOX OFFICE",
      badge: "115% Budget Recovered",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals.jpg",
    },
    {
      id: "panchayat-season-5-release-date-3-december",
      anchorId: "panchayat-5-streaming-today-story",
      href: "/panchayat-season-5-release-date-3-december",
      title: "Panchayat Season 5 Is Streaming Today: Here Is Everything to Know",
      excerpt: 'Panchayat Season 5 is out on Prime Video today, 3 December 2026. Check the release date, cast, Season 4 recap and what the Banrakas "delay" post was really about.',
      category: "Web Series",
      secondaryCategory: "Latest",
      displayCategory: "WEB SERIES & OTT",
      badge: "Streaming Today",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/panchayat-season-5-release-date-3-december.jpg",
    },
    {
      id: "the-vvaan-2-announced-ektaa-kapoor-chhath",
      anchorId: "the-vvaan-2-announcement-story",
      href: "/the-vvaan-2-announced-ektaa-kapoor-chhath",
      title: "The Vvaan 2 Is Official: Ektaa Kapoor Announces Sequel on Chhath",
      excerpt: "Ektaa Kapoor has announced The Vvaan 2 on Chhath. Know what the video shows, the World of Vvaan plan, and what is still unknown about the cast and release.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & SEQUELS",
      badge: "Sequel Confirmed",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/the-vvaan-2-announced-ektaa-kapoor-chhath.jpg",
    },
    {
      id: "raghu-ram-returns-roadies-rebirth-12-years",
      anchorId: "raghu-ram-roadies-story",
      href: "/raghu-ram-returns-roadies-rebirth-12-years",
      title: "Raghu Ram Returns to Roadies After 12 Years With a Warning: “Be Careful What You Wish For”",
      excerpt: "Raghu Ram is back on Roadies after 12 years. Read his “be careful what you wish for” message, the OGs vs NewGs teams and what to expect.",
      category: "Reality TV Updates",
      secondaryCategory: "Latest",
      displayCategory: "REALITY TV & ROADIES REBIRTH",
      badge: "12-Yr Comeback",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/raghu-ram-returns-roadies-rebirth-12-years.jpg",
    },
    {
      id: "eisha-singh-unfollows-avinash-mishra",
      anchorId: "eisha-avinash-unfollow-story",
      href: "/eisha-singh-unfollows-avinash-mishra",
      title: "Eisha Singh Unfollows Avinash Mishra on Instagram: Are Avisha Really Over?",
      excerpt: "Eisha Singh has reportedly unfollowed Avinash Mishra on Instagram after their viral “I love you” moment. Here is what we know so far.",
      category: "Reality TV Updates",
      secondaryCategory: "Latest",
      displayCategory: "REALITY TV & BIGG BOSS",
      badge: "Avisha Fallout",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/eisha-singh-unfollows-avinash-mishra.jpg",
    },
    {
      id: "diljit-dosanjh-indore-concert-song-ban-rahat-indori",
      anchorId: "diljit-indore-song-ban-story",
      href: "/diljit-dosanjh-indore-concert-song-ban-rahat-indori",
      title: "Diljit Dosanjh Answers Indore Song Ban With Rahat Indori’s Famous Lines",
      excerpt: "Diljit Dosanjh was told not to sing four songs at his Indore concert. His reply on stage, a famous Rahat Indori couplet, is going viral. Here is the full story.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & CONCERTS",
      badge: "Song Ban Reply",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/diljit-dosanjh-indore-concert-song-ban-rahat-indori.jpg",
    },
    {
      id: "yogesh-rawat-justin-dcruz-roadies-rebirth-pi",
      anchorId: "yogesh-rawat-roadies-story",
      href: "/yogesh-rawat-justin-dcruz-roadies-rebirth-pi",
      title: "Yogesh Rawat Takes a Dig at Justin D’Cruz After Roadies Rebirth PI Round",
      excerpt: "Yogesh Rawat reacts to Justin D’Cruz mentioning his name in the Roadies Rebirth PI round. Read what he said in his Instagram video.",
      category: "Reality TV Updates",
      secondaryCategory: "Latest",
      displayCategory: "REALITY TV & MTV ROADIES",
      badge: "Roadies Feud",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/yogesh-rawat-justin-dcruz-roadies-rebirth-pi.jpg",
    },
    {
      id: "shilpa-shetty-host-pyaar-ka-pressure-cooker",
      anchorId: "shilpa-shetty-pressure-cooker-story",
      href: "/shilpa-shetty-host-pyaar-ka-pressure-cooker",
      title: "Shilpa Shetty to Host Pyaar Ka Pressure Cooker, a New Relationship Reality Show",
      excerpt: "Shilpa Shetty will host Pyaar Ka Pressure Cooker, a new relationship reality show on Colors and JioHotstar. Here is what we know so far.",
      category: "Reality TV Updates",
      secondaryCategory: "Latest",
      displayCategory: "REALITY SHOWS & OTT",
      badge: "New Reality Show",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/shilpa-shetty-host-pyaar-ka-pressure-cooker.jpg",
    },
    {
      id: "student-of-the-year-after-dark-review",
      anchorId: "soty-after-dark-review-story",
      href: "/student-of-the-year-after-dark-review",
      title: "Student of the Year: After Dark Review – Shanaya Kapoor’s Dark Campus Thriller Gets Mixed Reactions",
      excerpt: "Student of the Year: After Dark review on JioHotstar. See ratings from NDTV, India TV and more, plus story, cast and Shanaya Kapoor’s double role.",
      category: "Web Series",
      secondaryCategory: "Bollywood",
      displayCategory: "WEB SERIES & OTT",
      badge: "Series Review",
      badgeType: "lime",
      readTime: "5 MIN READ",
      image: "/images/student-of-the-year-after-dark-review.jpg",
    },
    {
      id: "amitabh-bachchan-jalsa-property-dispute",
      anchorId: "jalsa-property-dispute-story",
      href: "/amitabh-bachchan-jalsa-property-dispute",
      title: "Amitabh Bachchan’s Jalsa Property Dispute: What Is Going On?",
      excerpt: "Amitabh Bachchan’s Jalsa bungalow is in a family property dispute. Read what Ramola Bachchan claims, what the officials said, and how Jalsa got its name.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD NEWS",
      badge: "Property Dispute",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/amitabh-bachchan-jalsa-property-dispute.jpg",
    },
    {
      id: "sunny-deol-suryaa-ant-se-aarambh-tak-postponed-2027",
      anchorId: "sunny-deol-suryaa-postponed-story",
      href: "/sunny-deol-suryaa-ant-se-aarambh-tak-postponed-2027",
      title: "Sunny Deol’s Suryaa: Ant Se Aarambh Tak Postponed to 2027 After IMA Objection",
      excerpt: "Sunny Deol’s Suryaa: Ant Se Aarambh Tak will not release on November 20. Here is why the film is postponed to 2027 and what happens next.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD NEWS",
      badge: "Breaking Delay",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/sunny-deol-suryaa-ant-se-aarambh-tak-postponed-2027.jpg",
    },
    {
      id: "sharad-kapoor-hollywood-film-offer",
      anchorId: "sharad-kapoor-hollywood-story",
      href: "/sharad-kapoor-hollywood-film-offer",
      title: "Sharad Kapoor Update: Hollywood Offer, 99.9% Recovery and Girlfriend Mansi Speaks",
      excerpt: "Sharad Kapoor says he is 99.9% recovered and has a Hollywood film offer. Here is the latest on his health, his comeback, and what girlfriend Mansi said.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD UPDATE",
      badge: "99.9% Recovery",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/sharad-kapoor-hollywood-film-offer.jpg",
    },
    {
      id: "diljit-dosanjh-indore-concert-kisi-ke-baap-ka-hindustan-thodi-hai",
      anchorId: "diljit-indore-concert-story",
      href: "/diljit-dosanjh-indore-concert-kisi-ke-baap-ka-hindustan-thodi-hai",
      title: "Diljit Dosanjh Recites “Kisi Ke Baap Ka Hindustan Thodi Hai” at Indore Concert After Song Ban and Bomb Threats",
      excerpt: "Diljit Dosanjh performed in Indore despite a 4-song ban and hoax bomb threats. Read what he said and the Rahat Indori couplet he recited.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "LIVE CONCERT SCOOP",
      badge: "Live Update",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/diljit-dosanjh-indore-concert-kisi-ke-baap-ka-hindustan-thodi-hai.jpg",
    },
    {
      id: "soni-razdan-100-cigarettes-gumrah-alia-bhatt",
      anchorId: "soni-razdan-gumrah-story",
      href: "/soni-razdan-100-cigarettes-gumrah-alia-bhatt",
      title: "Soni Razdan Smoked 100 Cigarettes in a Day on Gumrah Set, Not Knowing She Was Pregnant With Alia Bhatt",
      excerpt: "Soni Razdan says she smoked 100 cigarettes on the Gumrah set without knowing she was pregnant with Alia Bhatt. Read her full story.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD THROWBACK",
      badge: "Candid Throwback",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/soni-razdan-100-cigarettes-gumrah-alia-bhatt.jpg",
    },
    {
      id: "student-of-the-year-after-dark-reema-maya-class-comparison",
      anchorId: "soty-after-dark-class-story",
      href: "/student-of-the-year-after-dark-reema-maya-class-comparison",
      title: "Student of the Year After Dark vs Class: Reema Maya Reacts",
      excerpt: "Reema Maya says Student of the Year: After Dark is a fresh take on the young-adult murder mystery genre, not a copy of Netflix’s Class. Here’s what she said.",
      category: "Web Series",
      secondaryCategory: "Bollywood",
      displayCategory: "BOLLYWOOD & OTT",
      badge: "Exclusive Scoop",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/student-of-the-year-after-dark-reema-maya-class-comparison.jpg",
    },
    {
      id: "ananya-panday-aarav-bhatia-my-heart-post",
      anchorId: "ananya-aarav-my-heart-story",
      href: "/ananya-panday-aarav-bhatia-my-heart-post",
      title: "Ananya Panday’s “My Heart” Post With Aarav Bhatia Goes Viral",
      excerpt: "Ananya Panday shared a photo with Aarav Bhatia from Manish Malhotra’s Diwali party with the caption “My heart.” Here is what we know.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD BUZZ",
      badge: "Viral Scoop",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/ananya-panday-aarav-bhatia-my-heart-post.jpg",
    },
    {
      id: "amyra-dastur-farah-khan-titanic-kung-fu-yoga",
      anchorId: "amyra-farah-titanic-story",
      href: "/amyra-dastur-farah-khan-titanic-kung-fu-yoga",
      title: "Amyra Dastur Says Farah Khan’s “Titanic” Comment Almost Made Her Cry",
      excerpt: "Amyra Dastur shared how Farah Khan’s joke on the Kung Fu Yoga set almost made her cry. Read what Farah said and her Boman Irani story.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & OTT",
      badge: "Candid Scoop",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/amyra-dastur-farah-khan-titanic-kung-fu-yoga.jpg",
    },
    {
      id: "yash-ravana-costume-weight-ramayana",
      anchorId: "yash-ravana-costume-story",
      href: "/yash-ravana-costume-weight-ramayana",
      title: "Yash’s Ravana Costume in Ramayana Weighed Up to 33 kg",
      excerpt: "Costume designer Saniya Sardhariya reveals Yash’s Ravana looks in Ramayana weighed up to 33 kg, and his crown alone was 1.8 kg. Read the full details.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & EPICS",
      badge: "Costume Scoop",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/yash-ravana-costume-weight-ramayana.jpg",
    },
    {
      id: "diljit-dosanjh-aura-india-tour-chandigarh-kolkata-dates",
      anchorId: "diljit-tour-dates-story",
      href: "/diljit-dosanjh-aura-india-tour-chandigarh-kolkata-dates",
      title: "Diljit Dosanjh Adds Chandigarh and Kolkata Shows to Aura India Tour 2026",
      excerpt: "Diljit Dosanjh's Aura India Tour now includes Chandigarh on December 12 and Kolkata on December 19. See the full 2026 schedule, venues and ticket sale dates.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & CONCERTS",
      badge: "Tour Dates",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/diljit-dosanjh-aura-india-tour-chandigarh-kolkata-dates.jpg",
    },
    {
      id: "karan-johar-kareena-kapoor-diwali-pout-pic",
      anchorId: "karan-kareena-pout-story",
      href: "/karan-johar-kareena-kapoor-diwali-pout-pic",
      title: "Karan Johar Calls Kareena Kapoor the 'Pout Queen' in a Fun Diwali Photo",
      excerpt: "Karan Johar shared a Diwali photo with Kareena Kapoor and said it was \"The yearly pout pose pic.\" See the pic details, fan love, and Kareena's King update.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & FESTIVE",
      badge: "Festive Buzz",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/karan-johar-kareena-kapoor-diwali-pout-pic.jpg",
    },
    {
      id: "farah-khan-fake-fire-video-clickbait",
      anchorId: "farah-khan-fire-video-story",
      href: "/farah-khan-fake-fire-video-clickbait",
      title: "Farah Khan Reacts to Fake House Fire Videos: “Clickbait Can’t Be Everything”",
      excerpt: "Farah Khan has reacted to viral videos that claimed her Mumbai home caught fire. She says the building in the video is under construction. Here is the full story.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & FACT CHECK",
      badge: "Fact Check",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/farah-khan-fake-fire-video-clickbait.jpg",
    },
    {
      id: "ranbir-kapoor-directorial-debut-last-decade-as-actor",
      anchorId: "ranbir-directorial-debut-story",
      href: "/ranbir-kapoor-directorial-debut-last-decade-as-actor",
      title: "Ranbir Kapoor Directorial Debut Plans: 2-3 Years Away",
      excerpt: "Ranbir Kapoor plans to direct his first film in 2-3 years. Here’s what he really meant by “last decade as an actor” and the kind of film he wants to make.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & CINEMA",
      badge: "Exclusive Scoop",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/ranbir-kapoor-directorial-debut-last-decade-as-actor.jpg",
    },
    {
      id: "farah-khan-bollywood-insecure-youtube-channel-dilip",
      anchorId: "farah-khan-youtube-story",
      href: "/farah-khan-bollywood-insecure-youtube-channel-dilip",
      title: "Farah Khan Says Bollywood Makes People Insecure, Reveals Why She Started Her YouTube Channel",
      excerpt: "Farah Khan opens up about insecurity in Bollywood and why she started her YouTube channel with cook Dilip. Read what she told Neha Dhupia and Angad Bedi.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & DIGITAL",
      badge: "Candid Interview",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/farah-khan-bollywood-insecure-youtube-channel-dilip.jpg",
    },
    {
      id: "rise-and-fall-2-winner-shehzad-poonawalla",
      anchorId: "rise-and-fall-2-winner-story",
      href: "/rise-and-fall-2-winner-shehzad-poonawalla",
      title: "Rise and Fall 2 Winner: Shehzad Poonawalla Lifts the Trophy, Priyanka Chahar Choudhary Misses Out",
      excerpt: "Shehzad Poonawalla is the Rise and Fall 2 winner! Priyanka Chahar Choudhary is first runner-up, Gautam Gulati is third. Read the finale details and prize money.",
      category: "Reality TV Updates",
      secondaryCategory: "News",
      displayCategory: "REALITY SHOWS & FINALE",
      badge: "Winner Declared",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/rise-and-fall-2-winner-shehzad-poonawalla.jpg",
    },
    {
      id: "maatrubhumi-trailer-release-date-salman-khan",
      anchorId: "maatrubhumi-trailer-cbfc-story",
      href: "/maatrubhumi-trailer-release-date-salman-khan",
      title: "Maatrubhumi Trailer Gets CBFC Nod: Salman Khan Fans, Get Ready",
      excerpt: "Salman Khan’s Maatrubhumi trailer is cleared by CBFC and may release on Nov 6. Check runtime, certificate and release date buzz.",
      category: "Bollywood",
      secondaryCategory: "Movies",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "CBFC Cleared",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/maatrubhumi-trailer-release-date-salman-khan.jpg",
    },
    {
      id: "sai-pallavi-sita-fight-scene-ramayana-controversy",
      anchorId: "sai-pallavi-sita-fight-scene-story",
      href: "/sai-pallavi-sita-fight-scene-ramayana-controversy",
      title: "Sai Pallavi’s Sita Fight Scene in Ramayana Divides the Internet",
      excerpt: "Sita fights demons in Ramayana: Rise of a Legend and fans are divided. See what scriptures say and what Nitesh Tiwari explained.",
      category: "Bollywood",
      secondaryCategory: "Movies",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "Viral Debate",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/sai-pallavi-sita-fight-scene-ramayana-controversy.jpg",
    },
    {
      id: "dia-mirza-diwali-video-bmc-bombay-high-court",
      anchorId: "dia-mirza-diwali-video-story",
      href: "/dia-mirza-diwali-video-bmc-bombay-high-court",
      title: "Dia Mirza Diwali Video Row: Court Says Put It Back, BMC Still Hasn’t",
      excerpt: "BMC deleted Dia Mirza’s no-firecracker Diwali video after a political row. The Bombay High Court said put it back. Here’s the full story, in simple words.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "HC Order",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/dia-mirza-diwali-video-bmc-bombay-high-court.jpg",
    },
    {
      id: "munna-bhai-3-farhad-samji-writing-script",
      anchorId: "munna-bhai-3-script-story",
      href: "/munna-bhai-3-farhad-samji-writing-script",
      title: "Munna Bhai 3: Farhad Samji Begins Writing the Script for Rajkumar Hirani",
      excerpt: "Munna Bhai 3 is moving ahead. Farhad Samji is reportedly writing the script for Rajkumar Hirani’s film. Read all the details here.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Script Begins",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/munna-bhai-3-farhad-samji-writing-script.jpg",
    },
    {
      id: "karan-johar-ramayana-part-1-review-ranbir-kapoor-yash",
      anchorId: "karan-johar-ramayana-review-story",
      href: "/karan-johar-ramayana-part-1-review-ranbir-kapoor-yash",
      title: "Karan Johar Calls Ramayana Part 1 a “Miracle” and Praises Ranbir Kapoor’s Lord Ram",
      excerpt: "Karan Johar has shared a long Instagram note on Ramayana Part 1. Here is what he said about Ranbir Kapoor, Sai Pallavi, Yash and Ravie Dubey.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & CINEMA",
      badge: "Industry Verdict",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/karan-johar-ramayana-part-1-review-ranbir-kapoor-yash.jpg",
    },
    {
      id: "shraddha-kapoor-reacts-eetha-trailer-criticism",
      anchorId: "shraddha-eetha-trolling-story",
      href: "/shraddha-kapoor-reacts-eetha-trailer-criticism",
      title: "Shraddha Kapoor Reacts to Eetha Trailer Trolling: “I Can’t Even Handle My WhatsApp”",
      excerpt: "Shraddha Kapoor says she won’t handle online criticism after fans questioned her Marathi accent in the Eetha trailer. Here is what she said.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & CINEMA",
      badge: "Reacts to Trolls",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/shraddha-kapoor-reacts-eetha-trailer-criticism.jpg",
    },
    {
      id: "the-royals-season-2-goes-on-floors",
      anchorId: "the-royals-season-2-story",
      href: "/the-royals-season-2-goes-on-floors",
      title: "The Royals Season 2 Goes on Floors: Ishaan Khatter and Zeenat Aman Return",
      excerpt: "The Royals Season 2 is now filming. See who is returning, who is new, who is directing and what the makers have said.",
      category: "Latest",
      secondaryCategory: "Web Series",
      displayCategory: "WEB SERIES & OTT",
      badge: "On Floors",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/the-royals-season-2-goes-on-floors.jpg",
    },
    {
      id: "salman-khan-teri-sexy-beauty-maatrubhumi-song",
      anchorId: "salman-teri-sexy-beauty-story",
      href: "/salman-khan-teri-sexy-beauty-maatrubhumi-song",
      title: "Salman Khan Is Singing Again After 11 Years with “Teri Sexy Beauty”",
      excerpt: "Salman Khan sings again after 11 years in Teri Sexy Beauty from Maatrubhumi. Know the song details, fan reactions and release date update.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MUSIC",
      badge: "11 Years Later",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/salman-khan-teri-sexy-beauty-maatrubhumi-song.jpg",
    },
    {
      id: "saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night",
      anchorId: "saif-stabbing-kwk9-story",
      href: "/saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night",
      title: "Saif Ali Khan Calls Stabbing Night “Worst Night”: Kareena Kapoor’s Emotional Confession on Koffee With Karan",
      excerpt: "Saif Ali Khan and Kareena Kapoor talk about the night he was stabbed on Koffee With Karan 9. Read what they said, what happened, and the latest on the case.",
      category: "Reality TV Updates",
      secondaryCategory: "Bollywood",
      displayCategory: "REALITY TV & BOLLYWOOD",
      badge: "KWK 9 Tell-All",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night.jpg",
    },
    {
      id: "ramayana-part-2-postponed-2028-namit-malhotra-trilogy",
      anchorId: "ramayana-part-2-postponed-story",
      href: "/ramayana-part-2-postponed-2028-namit-malhotra-trilogy",
      title: "Ramayana Part 2 Postponed to 2028: Namit Malhotra Confirms, Hints at a Trilogy",
      excerpt: "Ramayana Part 2 will now release in 2028, not 2027. Producer Namit Malhotra explains the delay and hints that the film could become a trilogy.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & CINEMA",
      badge: "Release Postponed",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/ramayana-part-2-postponed-2028-namit-malhotra-trilogy.jpg",
    },
    {
      id: "mira-rajput-shahid-kapoor-gossip-kapil-sharma-show",
      anchorId: "mira-rajput-shahid-gossip-story",
      href: "/mira-rajput-shahid-kapoor-gossip-kapil-sharma-show",
      title: "Mira Rajput Says Shahid Kapoor Loves Gossip: Funniest Moments From Kapil Sharma’s Unseen Clip",
      excerpt: "Mira Rajput says Shahid Kapoor “knows everything” about film gossip. Read the funniest moments from the unseen Great Indian Kapil Show segment.",
      category: "Reality TV Updates",
      secondaryCategory: "Bollywood",
      displayCategory: "REALITY TV & BOLLYWOOD",
      badge: "Gossip King",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/mira-rajput-shahid-kapoor-gossip-kapil-sharma-show.jpg",
    },
    {
      id: "tu-mil-jaaye-ed-sheeran-shah-rukh-khan-king",
      anchorId: "tu-mil-jaaye-ed-sheeran-king-story",
      href: "/tu-mil-jaaye-ed-sheeran-shah-rukh-khan-king",
      title: "Tu Mil Jaaye: How Shah Rukh Khan Got Ed Sheeran on King's First Song",
      excerpt: "Ed Sheeran shares how Shah Rukh Khan asked him to make a song for King. Read the story behind Tu Mil Jaaye, with Arijit Singh and Deepika Padukone.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MUSIC",
      badge: "Global Collab",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/tu-mil-jaaye-ed-sheeran-shah-rukh-khan-king.jpg",
    },
    {
      id: "tusshar-kapoor-extortion-call-bishnoi-gang-fake",
      anchorId: "tusshar-extortion-story",
      href: "/tusshar-kapoor-extortion-call-bishnoi-gang-fake",
      title: "Tusshar Kapoor Gets Rs 5 Crore Extortion Call in Bishnoi Gang’s Name: Police Suspect Hoax",
      excerpt: "Tusshar Kapoor got a Rs 5 crore extortion call in the Lawrence Bishnoi gang’s name. Mumbai Police say the voice doesn’t match. Read what we know.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & CRIME",
      badge: "₹5 Cr Threat Hoax",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/tusshar-kapoor-extortion-call-bishnoi-gang-fake.jpg",
    },
    {
      id: "chandan-roy-aakhri-ride-interview",
      anchorId: "chandan-roy-aakhri-ride-story",
      href: "/chandan-roy-aakhri-ride-interview",
      title: "Chandan Roy Says His Mumbai Struggles Helped Him Play a Desperate Cab Driver in Aakhri Ride",
      excerpt: "Panchayat actor Chandan Roy talks about his Bihar roots, nine years in Mumbai and why he said yes to Aakhri Ride, presented by Anurag Kashyap.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & INTERVIEW",
      badge: "Exclusive Interview",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/chandan-roy-aakhri-ride-interview.jpg",
    },
    {
      id: "honey-trehan-slams-new-cbfc-advisory-satluj",
      anchorId: "honey-trehan-cbfc-story",
      href: "/honey-trehan-slams-new-cbfc-advisory-satluj",
      title: "Satluj Director Honey Trehan Slams CBFC’s New Advisory: “Cowardice and Dictatorship”",
      excerpt: "Honey Trehan, director of Satluj, has reacted strongly to CBFC’s new advisory for filmmakers. Here’s what the rules say and why he is angry.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & CENSORSHIP",
      badge: "CBFC Advisory Row",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/honey-trehan-slams-new-cbfc-advisory-satluj.jpg",
    },
    {
      id: "koffee-with-karan-9-kareena-saif-teaser",
      anchorId: "kwk-kareena-saif-story",
      href: "/koffee-with-karan-9-kareena-kapoor-saif-ali-khan-teaser",
      title: "Koffee With Karan 9: Kareena Kapoor Calls Herself No. 1, Saif Ali Khan Says He Is “Miscast”",
      excerpt: "Kareena Kapoor and Saif Ali Khan return to Koffee With Karan 9 after 16 years. See teaser highlights and when to watch episode 4.",
      category: "Reality TV Updates",
      secondaryCategory: "Latest",
      displayCategory: "REALITY TV & KWK 9",
      badge: "☕ Saifeena Returns",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/koffee-with-karan-9-kareena-kapoor-saif-ali-khan-teaser.jpg",
    },
    {
      id: "orry-sara-ali-khan-disappeared-friendship-fallout",
      anchorId: "orry-sara-fallout-story",
      href: "/orry-sara-ali-khan-disappeared-friendship-fallout",
      title: "Orry Says Sara Ali Khan “Disappeared” When He Needed Her Most",
      excerpt: "Orry says Sara Ali Khan was not there in his worst phase and he never got an apology. Here is what he said on Double Date and how the feud began.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & CELEB FEUD",
      badge: "💔 Friendship Over?",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/orry-sara-ali-khan-disappeared-friendship-fallout.jpg",
    },
    {
      id: "janhvi-kapoor-keerthy-suresh-deepfake-expert-new-laws",
      anchorId: "janhvi-deepfake-story",
      href: "/janhvi-kapoor-keerthy-suresh-deepfake-expert-new-laws",
      title: "Janhvi Kapoor and Keerthy Suresh Hit by Deepfakes: Expert Demands Strict AI Laws",
      excerpt: "Janhvi Kapoor and Keerthy Suresh were hit by deepfakes. A VFX expert wants bold AI labels by law. Read what happened.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & CYBER ROW",
      badge: "AI Misuse Row",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/janhvi-kapoor-keerthy-suresh-deepfake-expert-new-laws.jpg",
    },
    {
      id: "ramayana-advance-booking-73-crore-ranbir-kapoor",
      anchorId: "ramayana-advance-story",
      href: "/ramayana-advance-booking-73-crore-ranbir-kapoor",
      title: "Ramayana Advance Booking: Ranbir Kapoor’s Film Crosses Rs 73.40 Crore Before Release",
      excerpt: "Ramayana: Part One has earned Rs 73.40 crore in advance bookings in India. See ticket numbers, Hindi 3D sales, overseas numbers and release date.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & BOX OFFICE",
      badge: "₹73.40 Cr Advance",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/ramayana-advance-booking-73-crore-ranbir-kapoor.jpg",
    },
    {
      id: "tiger-shroff-firing-case-13th-arrest-karnal-woman",
      anchorId: "tiger-firing-story",
      href: "/tiger-shroff-firing-case-13th-arrest-karnal-woman",
      title: "Tiger Shroff Firing Case: Woman Arrested From Karnal, 13 Accused Now in Custody",
      excerpt: "Mumbai Crime Branch has arrested a 22-year-old woman from Karnal in the Tiger Shroff firing case. Total arrests are now 13. Here is everything we know so far.",
      category: "News",
      secondaryCategory: "Bollywood",
      displayCategory: "NEWS & CRIME INVESTIGATION",
      badge: "13th Arrest Made",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/tiger-shroff-firing-case-13th-arrest-karnal-woman.jpg",
    },
    {
      id: "udta-teer-aakash-kaushik-remembers-mukul-dev",
      anchorId: "udta-teer-story",
      href: "/udta-teer-aakash-kaushik-remembers-mukul-dev",
      title: "Udta Teer Director Aakash Kaushik Gets Emotional Remembering Mukul Dev",
      excerpt: "Udta Teer director Aakash Kaushik opens up about late actor Mukul Dev, his midnight calls and his role as Azhar Maqsood. Read the full story here.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & TRIBUTE",
      badge: "Director Scoop",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/udta-teer-aakash-kaushik-remembers-mukul-dev.jpg",
    },
    {
      id: "srk-61st-birthday-mannat-balcony",
      anchorId: "srk-balcony-story",
      href: "/shah-rukh-khan-61st-birthday-mannat-balcony",
      title: "Shah Rukh Khan Skips Midnight Greeting, Then Appears at Mannat on His 61st Birthday",
      excerpt: "Shah Rukh Khan skipped his midnight Mannat greeting on his 61st birthday, then surprised fans in the evening. Read the note, King song and wishes.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & CELEB",
      badge: "61st Birthday",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/shah-rukh-khan-61st-birthday-mannat-balcony.jpg",
    },
    {
      id: "bigg-boss-20-salman-slams-scoutop",
      anchorId: "salman-scoutop-story",
      href: "/bigg-boss-20-salman-khan-slams-scoutop-love-gill",
      title: "Bigg Boss 20: Salman Khan Slams ScoutOP for Not Standing Up for Love Gill",
      excerpt: "Salman Khan came down hard on ScoutOP in Bigg Boss 20 Weekend Ka Vaar for not backing Love Gill. Here’s what he said and what led to it.",
      category: "Reality TV Updates",
      secondaryCategory: "Latest",
      displayCategory: "BIGG BOSS 20 & WEEKEND KA VAAR",
      badge: "Weekend Ka Vaar",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/bigg-boss-20-salman-khan-slams-scoutop-love-gill.jpg",
    },
    {
      id: "bigg-boss-20-aasif-khan-evicted",
      anchorId: "aasif-khan-eviction-story",
      href: "/bigg-boss-20-aasif-khan-evicted",
      title: "Bigg Boss 20: Aasif Khan Evicted, Scout and Yung DSA Cry as He Leaves",
      excerpt: "Aasif Khan is out of Bigg Boss 20. Salman Khan announced the eviction on Weekend Ka Vaar, and Scout and Yung DSA cried as he left. Read the full story.",
      category: "Reality TV Updates",
      secondaryCategory: "Latest",
      displayCategory: "BIGG BOSS 20 & EVICTION",
      badge: "Weekend Ka Vaar",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/bigg-boss-20-aasif-khan-evicted.jpg",
    },
    {
      id: "king-first-song-tu-mil-jaaye",
      anchorId: "king-song-story",
      href: "/king-first-song-tu-mil-jaaye-shah-rukh-khan-deepika-padukone",
      title: "King First Song ‘Tu Mil Jaaye’ Is Out: SRK and Deepika Light Up His 61st Birthday",
      excerpt: "Shah Rukh Khan’s King first song ‘Tu Mil Jaaye’ is out! See the Arijit Singh and Ed Sheeran collab, SRK-Deepika chemistry, and fan reactions.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & MUSIC",
      badge: "Song Out Now",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/king-first-song-tu-mil-jaaye-shah-rukh-khan-deepika-padukone.jpg",
    },
    {
      id: "drishyam-3-ott-release-date-netflix",
      anchorId: "drishyam-3-ott-story",
      href: "/drishyam-3-ott-release-date-netflix",
      title: "Drishyam 3 OTT Release Date: When Will Ajay Devgn’s Film Come to Netflix?",
      excerpt: "Drishyam 3 is coming to Netflix. Check the expected OTT date, cast, Jaideep Ahlawat’s role, and what makes Ajay Devgn’s final chapter different.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & OTT",
      badge: "Netflix OTT",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/drishyam-3-ott-release-date-netflix.jpg",
    },
    {
      id: "srk-61st-birthday-mannat-note",
      anchorId: "srk-birthday-story",
      href: "/shah-rukh-khan-61st-birthday-mannat-handwritten-note",
      title: "Shah Rukh Khan Skips Mannat Balcony on His 61st Birthday, Thanks Fans With a Handwritten Note",
      excerpt: "Shah Rukh Khan skipped the Mannat balcony on his 61st birthday but thanked fans with a handwritten note. King’s first song Tu Mil Jaaye is out too.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "61st Birthday",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/shah-rukh-khan-61st-birthday-mannat-handwritten-note.jpg",
    },
    {
      id: "robert-downey-jr-pedro-pascal-halloween-swap",
      anchorId: "rdj-pedro-marvel-story",
      href: "/robert-downey-jr-pedro-pascal-halloween-costume-swap",
      title: "Robert Downey Jr. and Pedro Pascal Swap Marvel Roles for Halloween",
      excerpt: "Robert Downey Jr. dressed as Mister Fantastic and Pedro Pascal as Doctor Doom for Halloween. See what happened, fan reactions, and when Avengers: Doomsday hits theatres.",
      category: "Latest",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "MOVIES & MARVEL",
      badge: "Halloween Swap",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/robert-downey-jr-pedro-pascal-halloween-costume-swap.jpg",
    },
    {
      id: "diljit-dosanjh-aura-tour-hurdles",
      anchorId: "diljit-aura-tour-story",
      href: "/diljit-dosanjh-aura-india-tour-hurdles",
      title: "Diljit Dosanjh Breaks Silence on Aura India Tour Hurdles",
      excerpt: "Diljit Dosanjh went live on Instagram after his packed Delhi concert to address attempts to stop his Aura India Tour and confirmed he will perform across India until December 20.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Breaking Silence",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/diljit-dosanjh-aura-india-tour-hurdles.jpg",
    },
    {
      id: "bhansali-gangubai-eetha-backlash",
      anchorId: "bhansali-backlash-story",
      href: "/bhansali-productions-gangubai-post-eetha-trailer-backlash",
      title: "Bhansali Productions Trolled for Gangubai Kathiawadi Post on Eetha Trailer Day",
      excerpt: "Bhansali Productions posted about Gangubai Kathiawadi the same day Shraddha Kapoor’s Eetha trailer dropped, sparking social media backlash and reigniting the Alia vs Shraddha debate.",
      category: "Bollywood",
      secondaryCategory: "Latest",
      displayCategory: "BOLLYWOOD & SOCIAL MEDIA",
      badge: "Social Media Backlash",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/bhansali-productions-gangubai-post-eetha-trailer-backlash.jpg",
    },
    {
      id: "maharani-season-5-release-date",
      anchorId: "maharani-season-5-story",
      href: "/maharani-season-5-release-date-january-2027",
      title: "Maharani Season 5 Release Date: Huma Qureshi’s Political Drama May Return in January 2027",
      excerpt: "Maharani Season 5 is tentatively planned for January 2027 on SonyLIV with filming wrapped across Delhi, Bhopal and Ladakh as Rani Bharti prepares for national politics.",
      category: "Latest",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "WEB SERIES & SONYLIV",
      badge: "Season 5 Scoop",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/maharani-season-5-release-date-january-2027.jpg",
    },
    {
      id: "honey-singh-nephew-vidit-accident",
      anchorId: "honey-singh-nephew-story",
      href: "/honey-singh-nephew-vidit-olak-dies-jalandhar-accident",
      title: "Honey Singh’s Nephew Vidit Olak Dies in Car Accident",
      excerpt: "Yo Yo Honey Singh’s nephew Vidit Olak died in a car accident in Jalandhar on November 1. Here is what happened and what the singer said.",
      category: "News",
      displayCategory: "NEWS & CRIME",
      badge: "Breaking News",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/honey-singh-nephew-vidit-olak-dies-jalandhar-accident.jpg",
    },
    {
      id: "rgv-legal-notice-29-crore",
      anchorId: "rgv-legal-story",
      href: "/ram-gopal-varma-legal-notice-eclatant-films-29-67-crore",
      title: "Ram Gopal Varma Gets ₹29.67 Crore Legal Notice",
      excerpt: "Eclatant Films has reportedly sent Ram Gopal Varma a ₹29.67 crore legal notice over a 2010 deal, warning producers and OTT platforms against dealing with him.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Legal Trouble",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/ram-gopal-varma-legal-notice-eclatant-films-29-67-crore.jpg",
    },
    {
      id: "himesh-deepika-irreplaceable-vanga",
      anchorId: "himesh-deepika-story",
      href: "/himesh-reshammiya-deepika-padukone-irreplaceable-sandeep-reddy-vanga",
      title: "Himesh Reshammiya Calls Deepika Padukone “Irreplaceable”",
      excerpt: "Himesh Reshammiya picked Sandeep Reddy Vanga over Mohit Suri and Aditya Dhar, and named Salman Khan and Akshay Kumar as musically aware heroes.",
      category: "Bollywood",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & MUSIC",
      badge: "Rapid Fire Exclusive",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/himesh-reshammiya-deepika-padukone-irreplaceable-sandeep-reddy-vanga.jpg",
    },
    {
      id: "prakash-raj-lost-films-ads",
      anchorId: "prakash-raj-story",
      href: "/prakash-raj-wife-pony-varma-lost-films-ads",
      title: "Prakash Raj’s Wife Reveals He Lost Films and Ads",
      excerpt: "Pony Varma reveals Prakash Raj lost films and brand deals for his political views, and shares how the murder of close friend Gauri Lankesh changed him forever.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Exclusive Interview",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/prakash-raj-wife-pony-varma-lost-films-ads.jpg",
    },
    {
      id: "tiger-shroff-firing-appearance",
      anchorId: "tiger-firing-story",
      href: "/tiger-shroff-first-public-appearance-after-firing-incident",
      title: "Tiger Shroff to Make First Appearance After Firing Incident",
      excerpt: "Tiger Shroff will make his first public appearance since the alarming Juhu firing incident at Claudia Ciesla’s book launch in Mumbai on November 3.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Exclusive Scoop",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/tiger-shroff-first-public-appearance-after-firing-incident.jpg",
    },
    {
      id: "manoj-bajpayee-women-cinema",
      anchorId: "manoj-cinema-story",
      href: "/manoj-bajpayee-vidya-balan-kajol-women-in-cinema",
      title: "Manoj Bajpayee on Women in Cinema: Vidya Balan, Kajol",
      excerpt: "Manoj Bajpayee says heroines have been carrying films as heroes for years, naming Vidya Balan and Kajol as trailblazers while breaking down how OTT is lowering financial risks.",
      category: "Bollywood",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & CINEMA",
      badge: "Women in Cinema",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/manoj-bajpayee-vidya-balan-kajol-women-in-cinema.jpg",
    },
    {
      id: "radhika-apte-rudra-akka",
      anchorId: "akka-netflix-story",
      href: "/radhika-apte-rudra-akka-netflix",
      title: "Radhika Apte on Her Akka Role Rudra: Never Played Before",
      excerpt: "Radhika Apte shares why Rudra in Netflix’s 1980s retro gangster series Akka alongside Keerthy Suresh is unlike any character she has tackled before.",
      category: "Latest",
      secondaryCategory: "Web Series",
      displayCategory: "WEB SERIES & NETFLIX",
      badge: "Akka Netflix",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/radhika-apte-rudra-akka-netflix.jpg",
    },
    {
      id: "sanjay-gupta-funeral",
      anchorId: "sanjay-funeral-story",
      href: "/sanjay-gupta-funeral-pawan-hans-crematorium",
      title: "Sanjay Gupta Funeral: Last Rites Today, Mumbai",
      excerpt: "Kaante director Sanjay Gupta’s last rites will be held today at Pawan Hans Crematorium in Vile Parle as Bollywood colleagues gather to pay their final respects.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Funeral Details",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/sanjay-gupta-funeral-pawan-hans-crematorium.jpg",
    },
    {
      id: "diljit-cjp-delhi-concert",
      anchorId: "diljit-cjp-story",
      href: "/diljit-dosanjh-cjp-delhi-concert-abhijeet-dipke-response",
      title: "Diljit Dosanjh Hits Back at CJP at Delhi Concert",
      excerpt: "Diljit Dosanjh tells critics “don't teach Punjabis how to fight” at his massive Delhi concert, prompting a thoughtful “Mitti Pao” reply from CJP founder Abhijeet Dipke.",
      category: "News",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "NEWS & CONCERT ROW",
      badge: "Concert Row",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/diljit-dosanjh-cjp-delhi-concert-abhijeet-dipke-response.jpg",
    },
    {
      id: "orry-halloween-competition",
      anchorId: "orry-story",
      href: "/orry-halloween-2026-janhvi-khushi-kapoor-competition",
      title: "Orry: Janhvi and Khushi Kapoor are His Halloween Competition",
      excerpt: "Orry plans 17 to 18 Halloween looks this year and says only Janhvi and Khushi Kapoor can compete with him. Read what he shared.",
      category: "Bollywood",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & HALLOWEEN",
      badge: "Halloween 2026",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/orry-halloween-2026-janhvi-khushi-kapoor-competition.jpg",
    },
    {
      id: "sanjay-dutt-kaante-2-promise",
      anchorId: "sanjay-dutt-story",
      href: "/sanjay-dutt-kaante-2-promise-sanjay-gupta-death",
      title: "Sanjay Dutt Promises to Make Kaante 2 in Memory of Sanjay Gupta",
      excerpt: "Sanjay Dutt shares an emotional tribute to late filmmaker Sanjay Gupta, promising to fulfill his dream project Kaante 2 following Gupta’s sudden demise.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Kaante 2 Promise",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/sanjay-dutt-kaante-2-promise-sanjay-gupta-death.jpg",
    },
    {
      id: "varun-sidharth-reunion",
      anchorId: "varun-sid-story",
      href: "/varun-dhawan-sidharth-malhotra-kiara-advani-reunion",
      title: "Varun Dhawan Sidharth Malhotra Reunion: “Never a Rivalry” With Kiara Advani",
      excerpt: "Varun Dhawan visits Sidharth Malhotra and Kiara Advani in Mumbai, sparking viral Student of the Year nostalgia with Karan Johar joining the fun.",
      category: "Bollywood",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD REUNION",
      badge: "SOTY Reunion",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/varun-dhawan-sidharth-malhotra-kiara-advani-reunion.jpg",
    },
    {
      id: "sanjay-gupta-passes-away",
      anchorId: "sanjay-gupta-story",
      href: "/sanjay-gupta-passes-away-shootout-at-wadala-director",
      title: "Sanjay Gupta Passes Away: Bollywood Loses the Director of Kaante and Shootout at Wadala",
      excerpt: "Filmmaker Sanjay Gupta, pioneer of stylish action blockbusters including Kaante and Shootout at Wadala, passes away in Mumbai.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "In Memoriam",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/sanjay-gupta-passes-away-shootout-at-wadala-director.jpg",
    },
    {
      id: "iifa-2026-winners",
      anchorId: "iifa-story",
      href: "/iifa-2026-winners-list",
      title: "IIFA 2026 Winners List: Dhurandhar Wins 12 Awards, Ranveer & Aneet Top Acting Prizes",
      excerpt: "Aditya Dhar's Dhurandhar dominates the 26th IIFA Awards with 12 trophies while Aryan Khan's The Ba***ds of Bollywood takes Best Series.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & WEB SERIES",
      badge: "IIFA 2026",
      badgeType: "lime",
      readTime: "4 MIN READ",
      image: "/images/iifa-2026-winners-list.jpg",
    },
    {
      id: "ibrahim-palak-breakup",
      anchorId: "ibrahim-palak-story",
      href: "/ibrahim-ali-khan-palak-tiwari-breakup",
      title: "Ibrahim Ali Khan and Palak Tiwari Reportedly Break Up After 3 Years",
      excerpt: "Bollywood’s young pair Ibrahim Ali Khan and Palak Tiwari have reportedly parted ways after more than three years together. Here is what sources say about the calm split.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Breakup Scoop",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/ibrahim-ali-khan-palak-tiwari-breakup.jpg",
    },
    {
      id: "jiya-shankar-unfollows-kd",
      anchorId: "jiya-kd-story",
      href: "/jiya-shankar-unfollows-fiance-kd-instagram",
      title: "Jiya Shankar Follows Fiancé KD Again After Breakup Rumours: Full Timeline",
      excerpt: "The breakup buzz around Jiya Shankar and Kaaran Dhanak (KD) has taken a new turn. Jiya is following KD on Instagram again and shared their Halloween costume picture. Here is the full timeline.",
      category: "Bollywood",
      secondaryCategory: "Reality TV Updates",
      displayCategory: "BOLLYWOOD & REALITY",
      badge: "Halloween Update",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/jiya-shankar-unfollows-fiance-kd-instagram.jpg",
    },
    {
      id: "parivarik-manuranjan-ott-release",
      anchorId: "manuranjan-story",
      href: "/parivarik-manuranjan-ott-release-date-sony-liv",
      title: "Parivarik ManuRanjan: Pankaj Tripathi & Aditi Rao Hydari's Rom-Com Sets Sony LIV Date",
      excerpt: "Pankaj Tripathi and Aditi Rao Hydari come together for the first time in Parivarik ManuRanjan, premiering directly on Sony LIV on November 13.",
      category: "Bollywood",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "MOVIES & BOLLYWOOD",
      badge: "OTT Premiere",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/parivarik-manuranjan-ott-release-date-sony-liv.jpg",
    },
    {
      id: "ramayana-advance-booking-us",
      anchorId: "ramayana-booking-story",
      href: "/ramayana-advance-booking-us-jump-la-premiere",
      title: "Ramayana Advance Booking: US Sales Jump 27% After LA Premiere",
      excerpt: "Ramayana: Part One US premiere ticket sales surged 27% in 24 hours following its starry LA screening, while Indian advance bookings crossed ₹15 crore.",
      category: "Bollywood",
      secondaryCategory: "Movies",
      displayCategory: "BOLLYWOOD, MOVIES & NEWS",
      badge: "Box Office Jump",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/ramayana-advance-booking-us-jump-la-premiere.jpg",
    },
    {
      id: "priyanka-chopra-we-were-here",
      anchorId: "priyanka-story",
      href: "/priyanka-chopra-we-were-here-executive-producer",
      title: "Priyanka Chopra Joins Oscar-Qualified Short Film We Were Here",
      excerpt: "Priyanka Chopra Jonas is now an executive producer on “We Were Here,” an Indian short film that has qualified for the Oscars.",
      category: "News",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "MOVIES & NEWS",
      badge: "Oscar Qualified",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/priyanka-chopra-we-were-here-executive-producer.jpg",
    },
    {
      id: "sara-ali-khan-fatwa-kedarnath",
      anchorId: "sara-fatwa-story",
      href: "/sara-ali-khan-fatwa-kedarnath-temple-visit",
      title: "Sara Ali Khan Faces Fatwa After Kedarnath Temple Visit",
      excerpt: "A UP cleric has issued a fatwa against Sara Ali Khan after her Kedarnath visit. Here is what he said, what happened at the temple, and the affidavit rule.",
      category: "Bollywood",
      secondaryCategory: "News",
      displayCategory: "BOLLYWOOD & NEWS",
      badge: "Fatwa Row",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/sara-ali-khan-fatwa-kedarnath-temple-visit.jpg",
    },
    {
      id: "eetha-trailer-shraddha-kapoor",
      anchorId: "eetha-story",
      href: "/eetha-trailer-shraddha-kapoor-vithabai-narayangaonkar",
      title: "Eetha Trailer Out: Shraddha Kapoor Becomes Tamasha Queen Vithabai Narayangaonkar",
      excerpt: "The Eetha trailer dropped on 30 October 2026, offering a powerful look at Shraddha Kapoor as Maharashtra’s folk legend Vithabai Narayangaonkar.",
      category: "Bollywood",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "Trailer Out",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/eetha-trailer-shraddha-kapoor-vithabai-narayangaonkar.jpg",
    },
    {
      id: "patrick-stewart-dies-at-86",
      anchorId: "latest-story",
      href: "/patrick-stewart-dies-at-86-avengers-doomsday-final-role",
      title: "Patrick Stewart Dies at 86: Avengers: Doomsday Will Be His Final Screen Role",
      excerpt: "Patrick Stewart, Star Trek's Picard and X-Men's Professor X, died at 86. Marvel confirms Avengers: Doomsday is his final on-screen role.",
      category: "News",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "HOLLYWOOD & MOVIES",
      badge: "In Memoriam",
      badgeType: "pink",
      readTime: "4 MIN READ",
      image: "/images/patrick-stewart-dies-at-86-avengers-doomsday-final-role.jpg",
    },
    {
      id: "mirzapur-the-movie-ott",
      anchorId: "mirzapur-story",
      href: "/mirzapur-the-movie-prime-video-extended-cut",
      title: "Mirzapur: The Movie Is Now Streaming on Prime Video With an Extended Cut",
      excerpt: "Mirzapur: The Movie is streaming on Prime Video with an extended cut packing 14 extra minutes of unseen scenes.",
      category: "Latest",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & WEB SERIES",
      badge: "Extended Cut",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/mirzapur-the-movie-prime-video-extended-cut.jpg",
    },
    {
      id: "siddharth-anand-king-srk",
      anchorId: "king-story",
      href: "/siddharth-anand-time-for-the-world-king-srk-birthday",
      title: "Siddharth Anand’s “Time For The World” Post Has SRK Fans Guessing: Is a King Update Coming?",
      excerpt: "Siddharth Anand posted “It’s” and then “Time For The World” on X. With SRK’s 61st birthday days away, fans are anticipating a massive King reveal.",
      category: "Latest",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "King Update",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/siddharth-anand-time-for-the-world-king-srk-birthday.jpg",
    },
    {
      id: "junglywood-trailer-shaan-grover",
      anchorId: "junglywood-story",
      href: "/junglywood-trailer-shaan-r-grover",
      title: "Junglywood Trailer Out: Shaan R Grover Takes On Bollywood's Insider vs Outsider Debate",
      excerpt: "The Junglywood trailer is out. Shaan R Grover stars in Chand Mohammad’s zero-VFX dark comedy thriller exploring Bollywood's insider vs outsider debate.",
      category: "Latest",
      secondaryCategory: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & MOVIES",
      badge: "Trailer Out",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/junglywood-trailer-shaan-r-grover.jpg",
    },
    {
      id: "bigg-boss-20-gullu-eviction",
      anchorId: "reality-gullu-story",
      href: "/bigg-boss-20-gullu-evicted-yung-dsa-fight",
      title: "Bigg Boss 20: Will Gullu Be Evicted After Yung DSA Fight?",
      excerpt: "Gullu and Yung DSA’s captaincy task fight has fans demanding eviction, drawing parallels with Nakul Dhull’s exit. Here’s what we know about Bigg Boss 20 so far.",
      category: "Reality TV Updates",
      displayCategory: "REALITY TV & BIGG BOSS 20",
      badge: "Eviction Row",
      badgeType: "lime",
      readTime: "3 MIN READ",
      image: "/images/bigg-boss-20-gullu-evicted-yung-dsa-fight.jpg",
    },
    {
      id: "disha-patani-clothing-brand-dz",
      anchorId: "disha-dz-story",
      href: "/disha-patani-launches-clothing-brand-dz",
      title: "Disha Patani Launches Her Own Clothing Brand DZ",
      excerpt: "Disha Patani turns fashion entrepreneur with DZ, her brand featuring relaxed baggy fits, alien-themed designs and a bold new music video.",
      category: "Bollywood & Hollywood",
      displayCategory: "BOLLYWOOD & FASHION",
      badge: "Fashion Label",
      badgeType: "pink",
      readTime: "3 MIN READ",
      image: "/images/disha-patani-launches-clothing-brand-dz.jpg",
    },
    {
      "id": "bigg-boss-20-100-percent-ration",
      "anchorId": "reality-ration-story",
      "href": "/bigg-boss-20-100-per-cent-ration-housemates",
      "title": "Bigg Boss 20: Housemates Get 100% Ration for the First Time, and the House Is Celebrating",
      "excerpt": "Good news has finally come to the Bigg Boss 20 house as the contestants secure a full 100% ration after weeks of low supplies and high drama.",
      "category": "Reality TV Updates",
      "displayCategory": "REALITY TV UPDATES",
      "badge": "100% Ration",
      "badgeType": "lime",
      "readTime": "3 MIN READ",
      "image": "/images/bigg-boss-20-100-per-cent-ration-housemates.jpg"
    },
    {
      "id": "janhvi-veer-concert-latest",
      "anchorId": "kwk-story",
      "href": "/janhvi-kapoor-veer-pahariya-concert-advice-koffee-with-karan",
      "title": "Janhvi Kapoor's \"Concert\" Advice for Veer Pahariya on Koffee With Karan Is Going Viral",
      "excerpt": "Janhvi Kapoor drops witty dating advice for Veer Pahariya on Koffee With Karan Season 9: \u201c\u0909\u0938\u0947 \u0915\u092d\u0940 \u0915\u093f\u0938\u0940 \u0915\u0949\u0928\u094d\u0938\u0930\u094d\u091f \u092e\u0947\u0902 \u092e\u0924 \u0932\u0947 \u091c\u093e\u0928\u093e!\u201d Fans connect the viral dots to Tara Sutaria.",
      "category": "Reality TV Updates",
      "secondaryCategory": "Bollywood & Hollywood",
      "displayCategory": "BOLLYWOOD & REALITY",
      "badge": "Viral Scoop",
      "badgeType": "pink",
      "readTime": "3 MIN READ",
      "image": "/images/janhvi-kapoor-veer-pahariya-concert-advice-koffee-with-karan.jpg"
    },
    {
      "id": "bigg-boss-20-uditi-singh-story",
      "anchorId": "reality-story",
      "href": "/bigg-boss-20-uditi-singh-painful-breakup-scout-love",
      "title": "Bigg Boss 20: Scout-Love Talk Brings Back Uditi Singh\u2019s Painful Breakup Memory",
      "excerpt": "Scout OP\u2019s talk with Love Gill stirs up the house as Uditi Singh opens up to Arishfa Khan about her own past heartbreak and Karan Wahi memories.",
      "category": "Reality TV Updates",
      "displayCategory": "REALITY TV UPDATES",
      "badge": "Trending",
      "badgeType": "pink",
      "readTime": "3 MIN READ",
      "image": "/images/bigg-boss-20-uditi-singh-painful-breakup-scout-love.jpg"
    },
    {
      "id": "kbc-18-ranbir-proposal-latest",
      "anchorId": "reality-kbc",
      "href": "/kbc-18-diwali-special-ranbir-kapoor-alia-bhatt-proposal-story",
      "title": "KBC 18 Diwali Special: Ramayana Cast Joins Big B, Ranbir Shares Alia Bhatt Proposal Story",
      "excerpt": "Ranbir Kapoor, Sai Pallavi and Ravie Dubey join Amitabh Bachchan on KBC 18 Diwali special, where Ranbir reveals his Masai Mara proposal.",
      "category": "Reality TV Updates",
      "secondaryCategory": "Bollywood & Hollywood",
      "displayCategory": "REALITY TV & BOLLYWOOD",
      "badge": "Diwali Special",
      "badgeType": "pink",
      "readTime": "4 MIN READ",
      "image": "/images/kbc-18-diwali-special-ranbir-kapoor-alia-bhatt-proposal-story.jpg"
    },
    {
      "id": "bhumi-akshay-priyadarshan-story",
      "anchorId": "bollywood-casting",
      "href": "/bhumi-pednekar-akshay-kumar-priyadarshan-next-film",
      "title": "Bhumi Pednekar Joins Akshay Kumar in Priyadarshan\u2019s Next Film",
      "excerpt": "Bhumi Pednekar is set to star opposite Akshay Kumar in Priyadarshan\u2019s next comedy thriller produced by Tips Films.",
      "category": "Bollywood & Hollywood",
      "displayCategory": "BOLLYWOOD & HOLLYWOOD",
      "badge": "Casting Exclusive",
      "badgeType": "pink",
      "readTime": "3 MIN READ",
      "image": "/images/bhumi-pednekar-akshay-kumar-priyadarshan-next-film.jpg"
    },
    {
      "id": "priyanka-chopra-karwa-chauth-story",
      "anchorId": "bollywood-lifestyle",
      "href": "/priyanka-chopra-karwa-chauth-mehendi-nick-jonas-malti",
      "title": "Priyanka Chopra Does Her Own Karwa Chauth Mehendi for Nick Jonas, and Malti Is Part of It Too",
      "excerpt": "Priyanka Chopra made her own Karwa Chauth mehendi for Nick Jonas with a sweet touch for daughter Malti Marie. See what she wrote.",
      "category": "Bollywood & Hollywood",
      "displayCategory": "BOLLYWOOD & HOLLYWOOD",
      "badge": "Trending",
      "badgeType": "pink",
      "readTime": "3 MIN READ",
      "image": "/images/priyanka-chopra-karwa-chauth-mehendi-nick-jonas-malti.jpg"
    },
    {
      "id": "janhvi-kapoor-peddi-bollywood",
      "anchorId": "bollywood",
      "href": "/janhvi-kapoor-peddi-controversy-koffee-with-karan-9",
      "title": "Janhvi Kapoor Breaks Silence on Peddi Controversy: 'A Violating Experience'",
      "excerpt": "Janhvi Kapoor opens up on the Peddi objectification row on KWK 9. Read what she said, the director's apology and reactions.",
      "category": "Bollywood & Hollywood",
      "displayCategory": "BOLLYWOOD & HOLLYWOOD",
      "badge": "\ud83d\udd25 Bollywood & Hollywood",
      "badgeType": "pink",
      "readTime": "4 MIN READ",
      "image": "/images/janhvi-kapoor-peddi-controversy-koffee-with-karan-9.jpg"
    },
    {
      "id": "shreya-kalra-karan-patel-reality",
      "anchorId": "reality-shows",
      "href": "/shreya-kalra-karan-patel-reels-comment-rise-and-fall-2",
      "title": "Shreya Kalra Hits Back at Karan Patel Over His Reels Comment",
      "excerpt": "Karan Patel asked Shreya Kalra and Rishabh Jaiswal how long they will stay in reels. Shreya fires back: 'stop demeaning people from reality TV.'",
      "category": "Reality TV Updates",
      "displayCategory": "REALITY TV UPDATES",
      "badge": "Reality TV Updates",
      "badgeType": "pink",
      "readTime": "3 MIN READ",
      "image": "/images/shreya-kalra-karan-patel-reels-comment-rise-and-fall-2.jpg"
    },
    {
      "id": "ramayana-la-premiere-buzz",
      "anchorId": "bollywood-premiere",
      "href": "/ramayana-la-premiere-ranbir-kapoor-yash-sai-pallavi",
      "title": "Ramayana LA Premiere: Ranbir Kapoor, Yash & Sai Pallavi Stun Hollywood",
      "excerpt": "Inside the \u20b94,000 Cr global premiere at the Academy Museum in Los Angeles with Jada Pinkett Smith and global press.",
      "category": "Bollywood & Hollywood",
      "displayCategory": "BOLLYWOOD & HOLLYWOOD",
      "badge": "Global Premiere",
      "badgeType": "pink",
      "readTime": "4 MIN READ",
      "image": "/images/ramayana-la-premiere-ranbir-kapoor-yash-sai-pallavi.jpg"
    },
    {
      "id": "godzilla-imax-delay",
      "anchorId": "industry-news",
      "href": "/godzilla-minus-zero-india-release-delayed-ramayana",
      "title": "Godzilla Minus Zero Finally Has an India Release Date: November 20, IMAX Confirmed",
      "excerpt": "PVR INOX Pictures locks in November 20 for Godzilla Minus Zero across Indian IMAX screens following Ramayana's exclusive run.",
      "category": "News",
      "displayCategory": "NEWS",
      "badge": "IMAX Confirmed",
      "badgeType": "lime",
      "readTime": "3 MIN READ",
      "image": "/images/godzilla-minus-zero-india-release-delayed-ramayana.jpg"
    },
    {
      "id": "vijay-rashmika-cybercrime",
      "anchorId": "exclusive",
      "href": "/vijay-deverakonda-rashmika-mandanna-cyber-crime-complaint-hyderabad",
      "title": "Vijay & Rashmika team files cyber crime complaint over KWK 9 online trolling",
      "excerpt": "Formal police complaint registered in Hyderabad against malicious fan accounts circulating defamatory morphed clips.",
      "category": "Exclusive",
      "displayCategory": "EXCLUSIVE",
      "badge": "Exclusive",
      "badgeType": "pink",
      "readTime": "3 MIN READ",
      "image": "/images/celebrity-cybercrime-complaint-thumbnail.jpg"
    }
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

  // Pagination logic:
  // Page 1 has 11 articles + 12th box is the Live Community Poll (12 boxes total).
  // Subsequent pages (Page 2, 3...) each contain up to 24 boxes.
  const PAGE_1_ARTICLES_COUNT = 11;
  const PAGE_N_ARTICLES_COUNT = 24;

  const totalArticles = visibleArticles.length;
  const totalPages =
    totalArticles <= PAGE_1_ARTICLES_COUNT
      ? 1
      : 1 + Math.ceil((totalArticles - PAGE_1_ARTICLES_COUNT) / PAGE_N_ARTICLES_COUNT);

  let pageArticles: EditorialArticle[] = [];
  if (currentPage === 1) {
    pageArticles = visibleArticles.slice(0, PAGE_1_ARTICLES_COUNT);
  } else {
    const startIndex = PAGE_1_ARTICLES_COUNT + (currentPage - 2) * PAGE_N_ARTICLES_COUNT;
    pageArticles = visibleArticles.slice(startIndex, startIndex + PAGE_N_ARTICLES_COUNT);
  }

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
      <main>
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

        {/* ===== LATEST NEWS & FRESH BUZZ SECTION ===== */}
        <section className="section" id="news">
          <div className="section-head">
            <div>
              <h2>
                Fresh <span className="accent">Buzz</span> & Latest News
              </h2>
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
            {currentPage === 1 && showPollCard && (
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
              {/* Previous Page Arrow Button */}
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

              {/* Numbered Page Buttons with increasing numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isActive = currentPage === pageNum;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={isActive ? "page" : undefined}
                    className={`h-10 min-w-10 px-3 rounded-xl font-mono font-bold text-sm flex items-center justify-center transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--lime)] text-[var(--ink)] shadow-[0_0_16px_rgba(111,207,74,0.35)] scale-105"
                        : "bg-[var(--ink-2)] border border-white/10 text-[var(--muted)] hover:text-white hover:border-[var(--lime)] hover:bg-[var(--ink-3)]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Page Arrow Button */}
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
