"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface BollywoodArticle {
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

const bollywoodArticles: BollywoodArticle[] = [
  {
    id: "shraddha-kapoor-rahul-mody-secret-ingredient-ads",
    category: "Bollywood & Gossip",
    title: 'Shraddha Kapoor says Rahul Mody is the "secret ingredient" behind her ads and videos',
    badge: "⚡ Secret Ingredient",
    badgeType: "lime",
    image: "/images/shraddha-kapoor-rahul-mody-secret-ingredient-ads.jpg",
    href: "/shraddha-kapoor-rahul-mody-secret-ingredient-ads",
    readOrTime: "4 MIN READ",
  },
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
    id: "gauri-khan-torii-licence-suspended-fda",
    category: "Bollywood & News",
    title: "Gauri Khan's Torii moves Bombay High Court after FDA licence suspension",
    badge: "⚡ Bombay HC Plea",
    badgeType: "lime",
    image: "/images/gauri-khan-torii-licence-suspended-fda.jpg",
    href: "/gauri-khan-torii-licence-suspended-fda",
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
    id: "orry-reacts-sara-ali-khan-koffee-with-karan-9",
    category: "Bollywood & Gossip",
    title: "Orry Says “Game Has Only Just Begun” After Sara and Ibrahim Ali Khan Speak on Koffee With Karan 9",
    badge: "⚡ KWK 9 Fallout",
    badgeType: "lime",
    image: "/images/orry-reacts-sara-ali-khan-koffee-with-karan-9.jpg",
    href: "/orry-reacts-sara-ali-khan-koffee-with-karan-9",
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
    id: "shraddha-kapoor-teary-eetha-theatre-visit-fans",
    category: "Bollywood & Box Office",
    title: "Shraddha Kapoor Gets Teary-Eyed at Eetha Screening, Thanks Fans for Their Love",
    badge: "⚡ Theatre Reaction",
    badgeType: "lime",
    image: "/images/shraddha-kapoor-teary-eetha-theatre-visit-fans.jpg",
    href: "/shraddha-kapoor-teary-eetha-theatre-visit-fans",
    readOrTime: "4 MIN READ",
  },
  {
    id: "3-idiots-2-not-shelved-source-denies-reports",
    category: "Bollywood & Sequels",
    title: "Is 3 Idiots 2 Really Shelved? Here Is What We Know",
    badge: "⚡ Sequel Status",
    badgeType: "lime",
    image: "/images/3-idiots-2-not-shelved-source-denies-reports.jpg",
    href: "/3-idiots-2-not-shelved-source-denies-reports",
    readOrTime: "4 MIN READ",
  },
  {
    id: "koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
    category: "Reality TV & Bollywood",
    title: "Koffee With Karan 9: Ibrahim Ali Khan Shows His Hearing Aid, Sara Ali Khan Gets Candid on Dating",
    badge: "⚡ KWK 9 Promo",
    badgeType: "lime",
    image: "/images/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo.jpg",
    href: "/koffee-with-karan-9-ibrahim-ali-khan-sara-ali-khan-promo",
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
    id: "shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
    category: "Bollywood & News",
    title: "Shah Rukh Khan Skips Rinku Singh's Wedding Despite 2023 Promise, Reports Say",
    badge: "⚡ Wedding Update",
    badgeType: "lime",
    image: "/images/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding.jpg",
    href: "/shah-rukh-khan-gauri-khan-lucknow-rinku-singh-wedding",
    readOrTime: "4 MIN READ",
  },
  {
    id: "kabhi-khushi-kabhie-gham-re-release-date",
    category: "Bollywood & Movies",
    title: "Kabhi Khushi Kabhie Gham Returns to Theatres on December 11 for Its 25th Anniversary",
    badge: "⚡ Re-Release: Dec 11",
    badgeType: "lime",
    image: "/images/kabhi-khushi-kabhie-gham-re-release-date.jpg",
    href: "/kabhi-khushi-kabhie-gham-re-release-date",
    readOrTime: "3 MIN READ",
  },
  {
    id: "tedhi-hain-par-meri-hain-shooting-wrap",
    category: "Bollywood & Movies",
    title: "Tedhi Hain Par Meri Hain: Jitendra Kumar and Mahvash Finish Shooting Their Romantic Comedy",
    badge: "⚡ Shooting Wrapped",
    badgeType: "lime",
    image: "/images/tedhi-hain-par-meri-hain-shooting-wrap.jpg",
    href: "/tedhi-hain-par-meri-hain-shooting-wrap",
    readOrTime: "3 MIN READ",
  },
  {
    id: "yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
    category: "Box Office & Budget",
    title: "Yeh Prem Mol Liya Earns Back Its Full Budget Before Release: Here's How",
    badge: "⚡ 115% Budget Recovered",
    badgeType: "lime",
    image: "/images/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals.jpg",
    href: "/yeh-prem-mol-liya-recovers-budget-non-theatrical-deals",
    readOrTime: "4 MIN READ",
  },
  {
    id: "the-vvaan-2-announced-ektaa-kapoor-chhath",
    category: "Sequel & Universe",
    title: "The Vvaan 2 Is Official: Ektaa Kapoor Announces Sequel on Chhath",
    badge: "⚡ Sequel Announced",
    badgeType: "lime",
    image: "/images/the-vvaan-2-announced-ektaa-kapoor-chhath.jpg",
    href: "/the-vvaan-2-announced-ektaa-kapoor-chhath",
    readOrTime: "3 MIN READ",
  },
  {
    id: "diljit-dosanjh-indore-concert-song-ban-rahat-indori",
    category: "Concerts & Ban",
    title: "Diljit Dosanjh Answers Indore Song Ban With Rahat Indori’s Famous Lines",
    badge: "⚡ Rahat Indori Reply",
    badgeType: "lime",
    image: "/images/diljit-dosanjh-indore-concert-song-ban-rahat-indori.jpg",
    href: "/diljit-dosanjh-indore-concert-song-ban-rahat-indori",
    readOrTime: "4 MIN READ",
  },
  {
    id: "student-of-the-year-after-dark-review",
    category: "Series Review",
    title: "Student of the Year: After Dark Review – Shanaya Kapoor’s Dark Campus Thriller Gets Mixed Reactions",
    badge: "⚡ 3 / 5 Stars",
    badgeType: "lime",
    image: "/images/student-of-the-year-after-dark-review.jpg",
    href: "/student-of-the-year-after-dark-review",
    readOrTime: "5 MIN READ",
  },
  {
    id: "amitabh-bachchan-jalsa-property-dispute",
    category: "Property Dispute",
    title: "Amitabh Bachchan’s Jalsa Property Dispute: What Is Going On?",
    badge: "⚡ Property Dispute",
    badgeType: "lime",
    image: "/images/amitabh-bachchan-jalsa-property-dispute.jpg",
    href: "/amitabh-bachchan-jalsa-property-dispute",
    readOrTime: "4 MIN READ",
  },
  {
    id: "sunny-deol-suryaa-ant-se-aarambh-tak-postponed-2027",
    category: "Release & Delay",
    title: "Sunny Deol’s Suryaa: Ant Se Aarambh Tak Postponed to 2027 After IMA Objection",
    badge: "⚡ Breaking Delay",
    badgeType: "lime",
    image: "/images/sunny-deol-suryaa-ant-se-aarambh-tak-postponed-2027.jpg",
    href: "/sunny-deol-suryaa-ant-se-aarambh-tak-postponed-2027",
    readOrTime: "4 MIN READ",
  },
  {
    id: "sharad-kapoor-hollywood-film-offer",
    category: "Comeback & Scoop",
    title: "Sharad Kapoor Update: Hollywood Offer, 99.9% Recovery and Girlfriend Mansi Speaks",
    badge: "⚡ 99.9% Recovery",
    badgeType: "lime",
    image: "/images/sharad-kapoor-hollywood-film-offer.jpg",
    href: "/sharad-kapoor-hollywood-film-offer",
    readOrTime: "4 MIN READ",
  },
  {
    id: "diljit-dosanjh-indore-concert-kisi-ke-baap-ka-hindustan-thodi-hai",
    category: "Concert & Controversy",
    title: "Diljit Dosanjh Recites “Kisi Ke Baap Ka Hindustan Thodi Hai” at Indore Concert After Song Ban and Bomb Threats",
    badge: "⚡ Live Update",
    badgeType: "lime",
    image: "/images/diljit-dosanjh-indore-concert-kisi-ke-baap-ka-hindustan-thodi-hai.jpg",
    href: "/diljit-dosanjh-indore-concert-kisi-ke-baap-ka-hindustan-thodi-hai",
    readOrTime: "4 MIN READ",
  },
  {
    id: "soni-razdan-100-cigarettes-gumrah-alia-bhatt",
    category: "Throwback & Scoop",
    title: "Soni Razdan Smoked 100 Cigarettes in a Day on Gumrah Set, Not Knowing She Was Pregnant With Alia Bhatt",
    badge: "⚡ Candid Throwback",
    badgeType: "lime",
    image: "/images/soni-razdan-100-cigarettes-gumrah-alia-bhatt.jpg",
    href: "/soni-razdan-100-cigarettes-gumrah-alia-bhatt",
    readOrTime: "3 MIN READ",
  },
  {
    id: "student-of-the-year-after-dark-reema-maya-class-comparison",
    category: "Thriller & Mystery",
    title: "Student of the Year After Dark vs Class: Reema Maya Reacts",
    badge: "⚡ Exclusive Interview",
    badgeType: "lime",
    image: "/images/student-of-the-year-after-dark-reema-maya-class-comparison.jpg",
    href: "/student-of-the-year-after-dark-reema-maya-class-comparison",
    readOrTime: "3 MIN READ",
  },
  {
    id: "ananya-panday-aarav-bhatia-my-heart-post",
    category: "Viral Scoop & Dating",
    title: "Ananya Panday’s “My Heart” Post With Aarav Bhatia Goes Viral",
    badge: "⚡ Viral Scoop",
    badgeType: "lime",
    image: "/images/ananya-panday-aarav-bhatia-my-heart-post.jpg",
    href: "/ananya-panday-aarav-bhatia-my-heart-post",
    readOrTime: "3 MIN READ",
  },
  {
    id: "amyra-dastur-farah-khan-titanic-kung-fu-yoga",
    category: "Candid Scoop & OTT",
    title: "Amyra Dastur Says Farah Khan’s “Titanic” Comment Almost Made Her Cry",
    badge: "⚡ Candid Scoop",
    badgeType: "lime",
    image: "/images/amyra-dastur-farah-khan-titanic-kung-fu-yoga.jpg",
    href: "/amyra-dastur-farah-khan-titanic-kung-fu-yoga",
    readOrTime: "3 MIN READ",
  },
  {
    id: "yash-ravana-costume-weight-ramayana",
    category: "Costume & Epics",
    title: "Yash’s Ravana Costume in Ramayana Weighed Up to 33 kg",
    badge: "⚡ Costume Reveal",
    badgeType: "lime",
    image: "/images/yash-ravana-costume-weight-ramayana.jpg",
    href: "/yash-ravana-costume-weight-ramayana",
    readOrTime: "3 MIN READ",
  },
  {
    id: "diljit-dosanjh-aura-india-tour-chandigarh-kolkata-dates",
    category: "Tour & Concerts",
    title: "Diljit Dosanjh Adds Chandigarh and Kolkata Shows to Aura India Tour 2026",
    badge: "⚡ Tour Exclusive",
    badgeType: "lime",
    image: "/images/diljit-dosanjh-aura-india-tour-chandigarh-kolkata-dates.jpg",
    href: "/diljit-dosanjh-aura-india-tour-chandigarh-kolkata-dates",
    readOrTime: "4 MIN READ",
  },
  {
    id: "karan-johar-kareena-kapoor-diwali-pout-pic",
    category: "Festive & Style",
    title: "Karan Johar Calls Kareena Kapoor the 'Pout Queen' in a Fun Diwali Photo",
    badge: "⚡ Festive Exclusive",
    badgeType: "lime",
    image: "/images/karan-johar-kareena-kapoor-diwali-pout-pic.jpg",
    href: "/karan-johar-kareena-kapoor-diwali-pout-pic",
    readOrTime: "3 MIN READ",
  },
  {
    id: "farah-khan-fake-fire-video-clickbait",
    category: "Fact Check & News",
    title: "Farah Khan Reacts to Fake Fire Videos: “Clickbait Can’t Be Everything”",
    badge: "⚡ Fact Check",
    badgeType: "lime",
    image: "/images/farah-khan-fake-fire-video-clickbait.jpg",
    href: "/farah-khan-fake-fire-video-clickbait",
    readOrTime: "3 MIN READ",
  },
  {
    id: "ranbir-kapoor-directorial-debut-last-decade-as-actor",
    category: "Directorial Debut",
    title: "Ranbir Kapoor Directorial Debut Plans: 2-3 Years Away and What He Meant by “Last Decade as an Actor”",
    badge: "⚡ Exclusive Interview",
    badgeType: "lime",
    image: "/images/ranbir-kapoor-directorial-debut-last-decade-as-actor.jpg",
    href: "/ranbir-kapoor-directorial-debut-last-decade-as-actor",
    readOrTime: "4 MIN READ",
  },
  {
    id: "farah-khan-bollywood-insecure-youtube-channel-dilip",
    category: "Podcast & Digital",
    title: "Farah Khan Says Bollywood Makes People Insecure, Reveals Why She Started Her YouTube Channel",
    badge: "⚡ Candid Tell-All",
    badgeType: "lime",
    image: "/images/farah-khan-bollywood-insecure-youtube-channel-dilip.jpg",
    href: "/farah-khan-bollywood-insecure-youtube-channel-dilip",
    readOrTime: "4 MIN READ",
  },
  {
    id: "maatrubhumi-trailer-release-date-salman-khan",
    category: "Trailer & CBFC",
    title: "Maatrubhumi Trailer Gets CBFC Nod: Salman Khan Fans, Get Ready",
    badge: "⚡ CBFC Cleared",
    badgeType: "lime",
    image: "/images/maatrubhumi-trailer-release-date-salman-khan.jpg",
    href: "/maatrubhumi-trailer-release-date-salman-khan",
    readOrTime: "4 MIN READ",
  },
  {
    id: "sai-pallavi-sita-fight-scene-ramayana-controversy",
    category: "Ramayana Debate",
    title: "Sai Pallavi’s Sita Fight Scene in Ramayana Divides the Internet",
    badge: "⚡ Viral Debate",
    badgeType: "lime",
    image: "/images/sai-pallavi-sita-fight-scene-ramayana-controversy.jpg",
    href: "/sai-pallavi-sita-fight-scene-ramayana-controversy",
    readOrTime: "4 MIN READ",
  },
  {
    id: "dia-mirza-diwali-video-bmc-bombay-high-court",
    category: "Legal & Controversy",
    title: "Dia Mirza Diwali Video Row: Court Says Put It Back, BMC Still Hasn’t",
    badge: "⚡ High Court Order",
    badgeType: "lime",
    image: "/images/dia-mirza-diwali-video-bmc-bombay-high-court.jpg",
    href: "/dia-mirza-diwali-video-bmc-bombay-high-court",
    readOrTime: "4 MIN READ",
  },
  {
    id: "munna-bhai-3-farhad-samji-writing-script",
    category: "Franchise Update",
    title: "Munna Bhai 3: Farhad Samji Begins Writing the Script",
    badge: "⚡ Script Begins",
    badgeType: "lime",
    image: "/images/munna-bhai-3-farhad-samji-writing-script.jpg",
    href: "/munna-bhai-3-farhad-samji-writing-script",
    readOrTime: "3 MIN READ",
  },
  {
    id: "karan-johar-ramayana-part-1-review-ranbir-kapoor-yash",
    category: "Ramayana Review",
    title: "Karan Johar Calls Ramayana Part 1 a “Miracle” and Praises Ranbir Kapoor’s Lord Ram",
    badge: "✨ Industry Review",
    badgeType: "lime",
    image: "/images/karan-johar-ramayana-part-1-review-ranbir-kapoor-yash.jpg",
    href: "/karan-johar-ramayana-part-1-review-ranbir-kapoor-yash",
    readOrTime: "4 MIN READ",
  },
  {
    id: "shraddha-kapoor-reacts-eetha-trailer-criticism",
    category: "Trailer Reaction",
    title: "Shraddha Kapoor Reacts to Eetha Trailer Trolling: “I Can’t Even Handle My WhatsApp”",
    badge: "⚡ Reacts to Trolls",
    badgeType: "lime",
    image: "/images/shraddha-kapoor-reacts-eetha-trailer-criticism.jpg",
    href: "/shraddha-kapoor-reacts-eetha-trailer-criticism",
    readOrTime: "3 MIN READ",
  },
  {
    id: "salman-khan-teri-sexy-beauty-maatrubhumi-song",
    category: "Music Exclusive",
    title: "Salman Khan Is Singing Again After 11 Years with “Teri Sexy Beauty”",
    badge: "🎵 11 Years Later",
    badgeType: "pink",
    image: "/images/salman-khan-teri-sexy-beauty-maatrubhumi-song.jpg",
    href: "/salman-khan-teri-sexy-beauty-maatrubhumi-song",
    readOrTime: "4 MIN READ",
  },
  {
    id: "saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night",
    category: "KWK 9 Tell-All",
    title: "Saif Ali Khan Calls Stabbing Night “Worst Night”: Kareena Kapoor’s Emotional Confession on Koffee With Karan",
    badge: "⚡ KWK 9 Tell-All",
    badgeType: "pink",
    image: "/images/saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night.jpg",
    href: "/saif-ali-khan-kareena-kapoor-koffee-with-karan-stabbing-night",
    readOrTime: "4 MIN READ",
  },
  {
    id: "ramayana-part-2-postponed-2028-namit-malhotra-trilogy",
    category: "Release Date Scoop",
    title: "Ramayana Part 2 Postponed to 2028: Namit Malhotra Confirms, Hints at a Trilogy",
    badge: "⚡ Big Release Update",
    badgeType: "pink",
    image: "/images/ramayana-part-2-postponed-2028-namit-malhotra-trilogy.jpg",
    href: "/ramayana-part-2-postponed-2028-namit-malhotra-trilogy",
    readOrTime: "4 MIN READ",
  },
  {
    id: "mira-rajput-shahid-kapoor-gossip-kapil-sharma-show",
    category: "Reality & Gossip",
    title: "Mira Rajput Says Shahid Kapoor Loves Gossip: Funniest Moments From Kapil Sharma’s Unseen Clip",
    badge: "☕ Gossip King",
    badgeType: "pink",
    image: "/images/mira-rajput-shahid-kapoor-gossip-kapil-sharma-show.jpg",
    href: "/mira-rajput-shahid-kapoor-gossip-kapil-sharma-show",
    readOrTime: "4 MIN READ",
  },
  {
    id: "tu-mil-jaaye-ed-sheeran-shah-rukh-khan-king",
    category: "Music & Bollywood",
    title: "Tu Mil Jaaye: How Shah Rukh Khan Got Ed Sheeran on King's First Song",
    badge: "🔥 Global Collab",
    badgeType: "pink",
    image: "/images/tu-mil-jaaye-ed-sheeran-shah-rukh-khan-king.jpg",
    href: "/tu-mil-jaaye-ed-sheeran-shah-rukh-khan-king",
    readOrTime: "3 MIN READ",
  },
  {
    id: "tusshar-kapoor-extortion-call-bishnoi-gang-fake",
    category: "Crime & Underworld",
    title: "Tusshar Kapoor Gets Rs 5 Crore Extortion Call in Bishnoi Gang’s Name: Police Suspect Hoax",
    badge: "🚨 ₹5 Cr Threat",
    badgeType: "pink",
    image: "/images/tusshar-kapoor-extortion-call-bishnoi-gang-fake.jpg",
    href: "/tusshar-kapoor-extortion-call-bishnoi-gang-fake",
    readOrTime: "4 MIN READ",
  },
  {
    id: "chandan-roy-aakhri-ride-interview",
    category: "Exclusive Interview",
    title: "Chandan Roy on Aakhri Ride: Nine Years in Mumbai & Why He Said Yes to Anurag Kashyap",
    badge: "🎬 Exclusive Interview",
    badgeType: "pink",
    image: "/images/chandan-roy-aakhri-ride-interview.jpg",
    href: "/chandan-roy-aakhri-ride-interview",
    readOrTime: "4 MIN READ",
  },
  {
    id: "honey-trehan-slams-new-cbfc-advisory-satluj",
    category: "Censorship Row",
    title: "Satluj Director Honey Trehan Slams CBFC’s New Advisory: “Cowardice and Dictatorship”",
    badge: "⚡ CBFC Advisory Row",
    badgeType: "pink",
    image: "/images/honey-trehan-slams-new-cbfc-advisory-satluj.jpg",
    href: "/honey-trehan-slams-new-cbfc-advisory-satluj",
    readOrTime: "4 MIN READ",
  },
  {
    id: "orry-sara-ali-khan-disappeared-friendship-fallout",
    category: "Celebrity Feud",
    title: "Orry Says Sara Ali Khan “Disappeared” When He Needed Her Most",
    badge: "💔 Friendship Over?",
    badgeType: "pink",
    image: "/images/orry-sara-ali-khan-disappeared-friendship-fallout.jpg",
    href: "/orry-sara-ali-khan-disappeared-friendship-fallout",
    readOrTime: "4 MIN READ",
  },
  {
    id: "janhvi-kapoor-keerthy-suresh-deepfake-expert-new-laws",
    category: "Cyber Controversy",
    title: "Janhvi Kapoor and Keerthy Suresh Hit by Deepfakes: Expert Demands Strict AI Laws",
    badge: "⚠️ AI Misuse Row",
    badgeType: "pink",
    image: "/images/janhvi-kapoor-keerthy-suresh-deepfake-expert-new-laws.jpg",
    href: "/janhvi-kapoor-keerthy-suresh-deepfake-expert-new-laws",
    readOrTime: "4 MIN READ",
  },
  {
    id: "ramayana-advance-booking-73-crore-ranbir-kapoor",
    category: "Box Office Record",
    title: "Ramayana Advance Booking: Ranbir Kapoor’s Film Crosses Rs 73.40 Crore Before Release",
    badge: "🎟️ ₹73.40 Cr Advance",
    badgeType: "lime",
    image: "/images/ramayana-advance-booking-73-crore-ranbir-kapoor.jpg",
    href: "/ramayana-advance-booking-73-crore-ranbir-kapoor",
    readOrTime: "4 MIN READ",
  },
  {
    id: "tiger-shroff-firing-case-13th-arrest-karnal-woman",
    category: "Crime & Bollywood",
    title: "Tiger Shroff Firing Case: Woman Arrested From Karnal, 13 Accused Now in Custody",
    badge: "🚨 13th Arrest Made",
    badgeType: "pink",
    image: "/images/tiger-shroff-firing-case-13th-arrest-karnal-woman.jpg",
    href: "/tiger-shroff-firing-case-13th-arrest-karnal-woman",
    readOrTime: "4 MIN READ",
  },
  {
    id: "udta-teer-aakash-kaushik-remembers-mukul-dev",
    category: "Director Tribute",
    title: "Udta Teer Director Aakash Kaushik Gets Emotional Remembering Mukul Dev",
    badge: "🎬 Director Scoop",
    badgeType: "lime",
    image: "/images/udta-teer-aakash-kaushik-remembers-mukul-dev.jpg",
    href: "/udta-teer-aakash-kaushik-remembers-mukul-dev",
    readOrTime: "4 MIN READ",
  },
  {
    id: "srk-61st-birthday-mannat-balcony",
    category: "Shah Rukh Khan Birthday",
    title: "Shah Rukh Khan Skips Midnight Greeting, Then Appears at Mannat on His 61st Birthday",
    badge: "👑 61st Birthday",
    badgeType: "lime",
    image: "/images/shah-rukh-khan-61st-birthday-mannat-balcony.jpg",
    href: "/shah-rukh-khan-61st-birthday-mannat-balcony",
    readOrTime: "3 MIN READ",
  },
  {
    id: "king-first-song-tu-mil-jaaye",
    category: "Music & Bollywood",
    title: "King First Song ‘Tu Mil Jaaye’ Is Out: SRK and Deepika Light Up His 61st Birthday",
    badge: "🎵 Song Out Now",
    badgeType: "lime",
    image: "/images/king-first-song-tu-mil-jaaye-shah-rukh-khan-deepika-padukone.jpg",
    href: "/king-first-song-tu-mil-jaaye-shah-rukh-khan-deepika-padukone",
    readOrTime: "3 MIN READ",
  },
  {
    id: "drishyam-3-ott-release-date-netflix",
    category: "OTT Premiere",
    title: "Drishyam 3 OTT Release Date: When Will Ajay Devgn’s Film Come to Netflix?",
    badge: "📺 Netflix OTT",
    badgeType: "lime",
    image: "/images/drishyam-3-ott-release-date-netflix.jpg",
    href: "/drishyam-3-ott-release-date-netflix",
    readOrTime: "3 MIN READ",
  },
  {
    id: "srk-61st-birthday-mannat-note",
    category: "Shah Rukh Khan Birthday",
    title: "Shah Rukh Khan Skips Mannat Balcony on 61st Birthday, Thanks Fans With a Handwritten Note",
    badge: "🎂 61st Birthday",
    badgeType: "lime",
    image: "/images/shah-rukh-khan-61st-birthday-mannat-handwritten-note.jpg",
    href: "/shah-rukh-khan-61st-birthday-mannat-handwritten-note",
    readOrTime: "3 MIN READ",
  },
  {
    id: "diljit-dosanjh-aura-tour-hurdles",
    category: "Music & Tour",
    title: "Diljit Dosanjh Breaks Silence on Aura India Tour Hurdles",
    badge: "Breaking Silence",
    badgeType: "lime",
    image: "/images/diljit-dosanjh-aura-india-tour-hurdles.jpg",
    href: "/diljit-dosanjh-aura-india-tour-hurdles",
    readOrTime: "3 MIN READ",
  },
  {
    id: "bhansali-gangubai-eetha-backlash",
    category: "Social Media Backlash",
    title: "Bhansali Productions Trolled for Gangubai Kathiawadi Post on Eetha Trailer Day",
    badge: "Social Media Backlash",
    badgeType: "pink",
    image: "/images/bhansali-productions-gangubai-post-eetha-trailer-backlash.jpg",
    href: "/bhansali-productions-gangubai-post-eetha-trailer-backlash",
    readOrTime: "3 MIN READ",
  },
  {
    id: "rgv-legal-notice-29-crore",
    category: "Legal & Crime",
    title: "Ram Gopal Varma in Legal Trouble Over ₹29.67 Crore",
    badge: "Legal Trouble",
    badgeType: "pink",
    image: "/images/ram-gopal-varma-legal-notice-eclatant-films-29-67-crore.jpg",
    href: "/ram-gopal-varma-legal-notice-eclatant-films-29-67-crore",
    readOrTime: "3 MIN READ",
  },
  {
    id: "himesh-deepika-irreplaceable-vanga",
    category: "Exclusive Interview",
    title: "Himesh Reshammiya Says Deepika Padukone Is “Irreplaceable”",
    badge: "Rapid Fire Scoop",
    badgeType: "pink",
    image: "/images/himesh-reshammiya-deepika-padukone-irreplaceable-sandeep-reddy-vanga.jpg",
    href: "/himesh-reshammiya-deepika-padukone-irreplaceable-sandeep-reddy-vanga",
    readOrTime: "3 MIN READ",
  },
  {
    id: "prakash-raj-lost-films-ads",
    category: "Exclusive Interview",
    title: "Prakash Raj Lost Films and Ad Deals for Speaking Out, Says Wife Pony Varma",
    badge: "Interview Scoop",
    badgeType: "pink",
    image: "/images/prakash-raj-wife-pony-varma-lost-films-ads.jpg",
    href: "/prakash-raj-wife-pony-varma-lost-films-ads",
    readOrTime: "3 MIN READ",
  },
  {
    id: "tiger-shroff-firing-appearance",
    category: "Exclusive & Crime",
    title: "Tiger Shroff to Make First Appearance After Firing Incident",
    badge: "Exclusive Scoop",
    badgeType: "pink",
    image: "/images/tiger-shroff-first-public-appearance-after-firing-incident.jpg",
    href: "/tiger-shroff-first-public-appearance-after-firing-incident",
    readOrTime: "3 MIN READ",
  },
  {
    id: "manoj-bajpayee-women-cinema",
    category: "Women in Cinema",
    title: "Manoj Bajpayee Says Women Have Been Leading Bollywood for Years",
    badge: "Cinema & Culture",
    badgeType: "pink",
    image: "/images/manoj-bajpayee-vidya-balan-kajol-women-in-cinema.jpg",
    href: "/manoj-bajpayee-vidya-balan-kajol-women-in-cinema",
    readOrTime: "3 MIN READ",
  },
  {
    id: "sanjay-gupta-funeral",
    category: "In Memoriam & Funeral",
    title: "Sanjay Gupta Funeral: Last Rites Today in Mumbai, Bollywood Mourns Kaante Director",
    badge: "Funeral Details",
    badgeType: "pink",
    image: "/images/sanjay-gupta-funeral-pawan-hans-crematorium.jpg",
    href: "/sanjay-gupta-funeral-pawan-hans-crematorium",
    readOrTime: "3 MIN READ",
  },
  {
    id: "orry-halloween-competition",
    category: "Halloween 2026",
    title: "Orry Names Janhvi and Khushi Kapoor as His Biggest Halloween Competition",
    badge: "Halloween 2026",
    badgeType: "pink",
    image: "/images/orry-halloween-2026-janhvi-khushi-kapoor-competition.jpg",
    href: "/orry-halloween-2026-janhvi-khushi-kapoor-competition",
    readOrTime: "3 MIN READ",
  },
  {
    id: "sanjay-dutt-kaante-2-promise",
    category: "In Memoriam & Sequel",
    title: "Sanjay Dutt Promises to Make Kaante 2 in Memory of Sanjay Gupta",
    badge: "Kaante 2 Promise",
    badgeType: "lime",
    image: "/images/sanjay-dutt-kaante-2-promise-sanjay-gupta-death.jpg",
    href: "/sanjay-dutt-kaante-2-promise-sanjay-gupta-death",
    readOrTime: "3 MIN READ",
  },
  {
    id: "varun-sidharth-reunion",
    category: "Reunion & Friendship",
    title: "Varun Dhawan Sidharth Malhotra Reunion: “Never a Rivalry” With Kiara Advani",
    badge: "SOTY Reunion",
    badgeType: "pink",
    image: "/images/varun-dhawan-sidharth-malhotra-kiara-advani-reunion.jpg",
    href: "/varun-dhawan-sidharth-malhotra-kiara-advani-reunion",
    readOrTime: "3 MIN READ",
  },
  {
    id: "sanjay-gupta-passes-away",
    category: "In Memoriam",
    title: "Sanjay Gupta Passes Away: Bollywood Loses the Director of Kaante and Shootout at Wadala",
    badge: "In Memoriam",
    badgeType: "pink",
    image: "/images/sanjay-gupta-passes-away-shootout-at-wadala-director.jpg",
    href: "/sanjay-gupta-passes-away-shootout-at-wadala-director",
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
    id: "ibrahim-ali-khan-palak-tiwari-breakup",
    category: "Relationship & Breakup",
    title: "Ibrahim Ali Khan and Palak Tiwari Reportedly Break Up After 3 Years",
    badge: "Breakup Scoop",
    badgeType: "pink",
    image: "/images/ibrahim-ali-khan-palak-tiwari-breakup.jpg",
    href: "/ibrahim-ali-khan-palak-tiwari-breakup",
    readOrTime: "3 MIN READ",
  },
  {
    id: "jiya-shankar-unfollows-kd",
    category: "Relationship & Breakup",
    title: "Jiya Shankar Follows Fiancé KD Again After Breakup Rumours: Full Timeline",
    badge: "Halloween Update",
    badgeType: "lime",
    image: "/images/jiya-shankar-unfollows-fiance-kd-instagram.jpg",
    href: "/jiya-shankar-unfollows-fiance-kd-instagram",
    readOrTime: "3 MIN READ",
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
    id: "sara-ali-khan-fatwa-kedarnath",
    category: "Controversy",
    title: "Sara Ali Khan Faces Fatwa After Kedarnath Temple Visit",
    badge: "Fatwa Row",
    badgeType: "pink",
    image: "/images/sara-ali-khan-fatwa-kedarnath-temple-visit.jpg",
    href: "/sara-ali-khan-fatwa-kedarnath-temple-visit",
    readOrTime: "3 MIN READ",
  },
  {
    id: "eetha-trailer-shraddha-kapoor",
    category: "Trailer Out",
    title: "Eetha Trailer Out: Shraddha Kapoor Becomes Tamasha Queen Vithabai Narayangaonkar",
    badge: "Trailer Out",
    badgeType: "pink",
    image: "/images/eetha-trailer-shraddha-kapoor-vithabai-narayangaonkar.jpg",
    href: "/eetha-trailer-shraddha-kapoor-vithabai-narayangaonkar",
    readOrTime: "3 MIN READ",
  },
  {
    id: "mirzapur-the-movie-ott",
    category: "OTT Premiere",
    title: "Mirzapur: The Movie Is Now Streaming on Prime Video With an Extended Cut",
    badge: "Extended Cut",
    badgeType: "pink",
    image: "/images/mirzapur-the-movie-prime-video-extended-cut.jpg",
    href: "/mirzapur-the-movie-prime-video-extended-cut",
    readOrTime: "3 MIN READ",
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
    id: "disha-patani-clothing-brand-dz",
    category: "Fashion Entrepreneur",
    title: "Disha Patani Launches Her Own Clothing Brand DZ",
    badge: "Latest Scoop",
    badgeType: "pink",
    image: "/images/disha-patani-launches-clothing-brand-dz.jpg",
    href: "/disha-patani-launches-clothing-brand-dz",
    readOrTime: "3 MIN READ",
  },
  {
    id: "janhvi-veer-concert-advice",
    category: "KWK 9 Scoop",
    title: "Janhvi Kapoor's \"Concert\" Advice for Veer Pahariya on Koffee With Karan Is Going Viral",
    badge: "Viral Scoop",
    badgeType: "pink",
    image: "/images/janhvi-kapoor-veer-pahariya-concert-advice-koffee-with-karan.jpg",
    href: "/janhvi-kapoor-veer-pahariya-concert-advice-koffee-with-karan",
    readOrTime: "3 MIN READ",
  },
  {
    id: "kbc-18-diwali-ranbir-kapoor-proposal",
    category: "Diwali Special",
    title: "KBC 18 Diwali Special: Ramayana Cast Joins Big B, Ranbir Shares Alia Bhatt Proposal Story",
    badge: "Diwali Exclusive",
    badgeType: "pink",
    image: "/images/kbc-18-diwali-special-ranbir-kapoor-alia-bhatt-proposal-story.jpg",
    href: "/kbc-18-diwali-special-ranbir-kapoor-alia-bhatt-proposal-story",
    readOrTime: "3 MIN READ",
  },
  {
    id: "bhumi-pednekar-akshay-kumar-next-film",
    category: "Casting Exclusive",
    title: "Bhumi Pednekar Joins Akshay Kumar in Priyadarshan’s Next Film",
    badge: "Exclusive Scoop",
    badgeType: "pink",
    image: "/images/bhumi-pednekar-akshay-kumar-priyadarshan-next-film.jpg",
    href: "/bhumi-pednekar-akshay-kumar-priyadarshan-next-film",
    readOrTime: "3 MIN READ",
  },
  {
    id: "priyanka-chopra-karwa-chauth",
    category: "Festivals & Culture",
    title: "Priyanka Chopra Does Her Own Karwa Chauth Mehendi for Nick Jonas, and Malti Is Part of It Too",
    badge: "Trending Scoop",
    badgeType: "pink",
    image: "/images/priyanka-chopra-karwa-chauth-mehendi-nick-jonas-malti.jpg",
    href: "/priyanka-chopra-karwa-chauth-mehendi-nick-jonas-malti",
    readOrTime: "3 MIN READ",
  },
  {
    id: "janhvi-kapoor-peddi-controversy",
    category: "Exclusive Interview",
    title: "Janhvi Kapoor Breaks Silence on Peddi Controversy: “A Violating Experience”",
    badge: "KWK 9 Scoop",
    badgeType: "pink",
    image: "/images/janhvi-kapoor-peddi-controversy-koffee-with-karan-9.jpg",
    href: "/janhvi-kapoor-peddi-controversy-koffee-with-karan-9",
    readOrTime: "4 MIN READ",
  },
  {
    id: "ramayana-la-premiere-buzz",
    category: "Red Carpet",
    title: "Inside Ramayana’s LA Premiere: Jada Pinkett Smith & ₹4,000 Cr Global Buzz",
    badge: "Global Premiere",
    badgeType: "pink",
    image: "/images/ramayana-la-premiere-ranbir-kapoor-yash-sai-pallavi.jpg",
    href: "/ramayana-la-premiere-ranbir-kapoor-yash-sai-pallavi",
    readOrTime: "4 MIN READ",
  },
  {
    id: "godzilla-ramayana-clash",
    category: "IMAX Release Date",
    title: "Godzilla Minus Zero Finally Has an India Release Date: November 20, IMAX Confirmed",
    badge: "⚡ IMAX Date Out",
    badgeType: "lime",
    image: "/images/godzilla-minus-zero-india-release-delayed-ramayana.jpg",
    href: "/godzilla-minus-zero-india-release-delayed-ramayana",
    readOrTime: "3 MIN READ",
  },
  {
    id: "vijay-rashmika-cybercrime-action",
    category: "Legal & Exclusives",
    title: "Vijay & Rashmika Team Files Cyber Crime Complaint Over KWK 9 Online Trolling",
    badge: "Exclusive",
    badgeType: "pink",
    image: "/images/celebrity-cybercrime-complaint-thumbnail.jpg",
    href: "/vijay-deverakonda-rashmika-mandanna-cyber-crime-complaint-hyderabad",
    readOrTime: "3 MIN READ",
  },
];

export default function BollywoodView() {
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
      {/* Main Navigation Header with Bollywood Marked Active */}
      <Header activeNav="Bollywood" />

      <main id="main-content" className="min-h-screen bg-[var(--ink)]">
        {/* Page Hero Header Banner */}
        <section className="ph-wrap">
          <div className="ph">
            <div className="crumb">
              <Link href="/">HOME</Link> / BOLLYWOOD
            </div>
            <h1 className="disp">
              Bolly<em>wood</em>
            </h1>
            <p>
              Red carpets, rumours, airport looks and exclusives — the gossip your group chat is already talking about.
            </p>
          </div>
        </section>

        {/* Lead Section: Latest Bollywood Published Article (Cover Story) + The Last 2-3 Blogs Uploaded Before It */}
        <section className="lead">
          {/* Cover Story: Latest Published Bollywood Story (Shraddha Kapoor & Rahul Mody) */}
          <Link
            href="/shraddha-kapoor-rahul-mody-secret-ingredient-ads"
            className="feature-card group block"
            aria-label='Read full cover story: Shraddha Kapoor says Rahul Mody is the "secret ingredient" behind her ads and videos'
          >
            <div className="feature-media relative overflow-hidden">
              <Image
                src="/images/shraddha-kapoor-rahul-mody-secret-ingredient-ads.jpg"
                alt="Shraddha Kapoor Says Rahul Mody Writes Her Ads and Videos"
                fill
                priority
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 980px) 100vw, 65vw"
              />
              <div className="noise" />
              <span className="badge lime feature-tag z-10">
                ⚡ SECRET INGREDIENT
              </span>
            </div>
            <div className="feature-body">
              <h2 className="disp text-white group-hover:text-[var(--lime)] transition-colors">
                Shraddha Kapoor says Rahul Mody is the &ldquo;secret ingredient&rdquo; behind her ads and videos
              </h2>
              <p>
                Shraddha Kapoor called rumoured boyfriend Rahul Mody her secret ingredient and said he writes her ads and selfie videos. Here is what she said.
              </p>
              <div className="meta-row mt-3">
                <span className="text-[var(--magenta)] font-bold">BOLLYWOOD &amp; GOSSIP</span>
                <span className="dot-sep">◆</span>
                <span>4 MIN READ</span>
                <span className="dot-sep">◆</span>
                <span className="text-[var(--lime)] font-bold">JUST IN</span>
              </div>
            </div>
          </Link>

          {/* Right Stack: The last 2-3 blogs uploaded before the latest one */}
          <div className="stack">
            {/* Card 1: Love and War Trailer Views */}
            <Link
              href="/love-and-war-trailer-views-24-hours"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/love-and-war-trailer-views-24-hours.jpg"
                  alt="Love and War Trailer Views: 48 Million in 24 Hours — Ranbir Kapoor, Alia Bhatt and Vicky Kaushal"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge lime z-10 relative">⚡ 48.16M IN 24H</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Love and War trailer gets 48 million views in 24 hours, but fans are split
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--magenta)] font-bold">BOLLYWOOD &amp; MOVIES</span>
                  <span className="dot-sep">◆</span>
                  <span>5 MIN READ</span>
                </div>
              </div>
            </Link>

            {/* Card 2: Gauri Khan Torii Bombay HC Plea */}
            <Link
              href="/gauri-khan-torii-licence-suspended-fda"
              className="card m1 group block"
            >
              <div className="card-media relative overflow-hidden">
                <Image
                  src="/images/gauri-khan-torii-licence-suspended-fda.jpg"
                  alt="Gauri Khan's Torii Restaurant in Khar Moves Bombay High Court Against Maharashtra FDA Suspension"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 980px) 100vw, 35vw"
                />
                <span className="badge lime z-10 relative">⚡ BOMBAY HC PLEA</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Gauri Khan&apos;s Torii moves Bombay High Court after FDA licence suspension
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--magenta)] font-bold">BOLLYWOOD &amp; NEWS</span>
                  <span className="dot-sep">◆</span>
                  <span>5 MIN READ</span>
                </div>
              </div>
            </Link>

            {/* Card 3: Love & War Trailer Launch */}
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
                <span className="badge lime z-10 relative">⚡ TRAILER LAUNCH</span>
              </div>
              <div className="card-body">
                <h3 className="group-hover:text-[var(--lime)] transition-colors font-bold text-white text-[16px] leading-snug">
                  Vicky Kaushal says Ranbir warned him about SLB&apos;s script changes on Love &amp; War
                </h3>
                <div className="meta-row mt-2">
                  <span className="text-[var(--magenta)] font-bold">BOLLYWOOD &amp; MOVIES</span>
                  <span className="dot-sep">◆</span>
                  <span>5 MIN READ</span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* All Bollywood Buzz Grid */}
        <section className="section" id="bollywood-grid">
          <div className="section-head">
            <div>
              <h2 className="text-white">
                All <span className="accent">Bollywood Buzz</span>
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--lime)] font-bold">
              {bollywoodArticles.length} STORIES PUBLISHED
            </span>
          </div>

          <div className="grid">
            {bollywoodArticles.map((art) => (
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

        {/* CTA Band: Join the Buzz Squad */}
        <section className="cta-band">
          <h2 className="disp text-white">
            Never miss a <span>plot twist</span> again
          </h2>
          <p>
            Drop your email. Get the juiciest updates before your group chat does.
          </p>
          <form className="cta-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              aria-label="Email address for Bollywood updates"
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
