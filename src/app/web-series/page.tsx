import type { Metadata } from "next";
import WebSeriesView from "./WebSeriesView";

export const metadata: Metadata = {
  title: "Web Series — Buzz Originals | OTT Binge Guides, Recaps & Streaming Reviews",
  description:
    "Web Series coverage from Buzz Originals — raw, unfiltered, built for the group chat. OTT releases, streaming scoops, recaps and verdicts across Prime Video, Netflix, JioHotstar, ZEE5 and SonyLIV.",
  keywords: [
    "top 5 Indian web series 2026",
    "best Indian web series 2026",
    "Made in India A Titan Story",
    "Pritam and Pedro",
    "Chiraiya web series",
    "Taskaree",
    "Operation Safed Sagar",
    "Ormax web series ranking",
    "Student of the Year After Dark review",
    "Shanaya Kapoor web series",
    "Student of the Year After Dark cast",
    "Student of the Year After Dark JioHotstar",
    "Student of the Year After Dark rating",
    "SOTY After Dark",
    "Student of the Year After Dark story explained",
    "Is Student of the Year After Dark worth watching",
    "Student of the Year After Dark release date",
    "Student of the Year After Dark episodes",
    "Shanaya Kapoor double role web series",
    "Student of the Year After Dark critics review",
    "Panchayat Season 5",
    "Panchayat Season 5 release date",
    "Panchayat Season 5 delay",
    "Panchayat 5 not releasing in 2026",
    "Panchayat Season 5 Prime Video",
    "Panchayat Season 5 update",
    "When will Panchayat Season 5 release",
    "Is Panchayat Season 5 cancelled",
    "Panchayat Season 5 kab aayega",
    "Panchayat Season 5 iss saal nahi aayega",
    "Student of the Year After Dark",
    "Reema Maya",
    "Student of the Year After Dark vs Class",
    "Shanaya Kapoor web series",
    "Karan Johar web series",
    "Student of the Year After Dark JioHotstar",
    "Student of the Year After Dark release date",
    "Student of the Year After Dark cast",
    "Is Student of the Year After Dark copied from Class",
    "Student of the Year After Dark story",
    "Reema Maya reacts to Class comparison",
    "Amyra Dastur Farah Khan",
    "Amyra Dastur Titanic",
    "Farah Khan vlog Amyra Dastur",
    "Chumbak Netflix series Amyra Dastur",
    "The Royals Season 2",
    "The Royals 2",
    "The Royals Season 2 cast",
    "The Royals Season 2 release date",
    "The Royals Season 2 shooting",
    "Ishaan Khatter",
    "Zeenat Aman",
    "Sakshi Tanwar",
    "Sini Shetty",
    "Bhumi Pednekar The Royals 2",
    "Nitya Mehra",
    "Tanuj Chopra",
    "Netflix India",
    "Maharani Season 5 release date",
    "Maharani 5",
    "Huma Qureshi Rani Bharti",
    "Maharani Season 5 teaser",
    "Maharani SonyLIV",
    "Maharani new season",
    "Web Series Buzz Originals",
    "Radhika Apte",
    "Akka Netflix",
    "Rudra character",
    "Keerthy Suresh",
    "Akka web series",
    "Akka cast",
    "IIFA 2026 winners",
    "The Ba***ds of Bollywood IIFA",
    "Aryan Khan Best Direction",
    "Paatal Lok Season 2 IIFA",
    "Baramulla IIFA",
    "Mirzapur The Movie OTT release",
    "Mirzapur The Movie extended cut",
    "Mirzapur The Movie Prime Video",
    "Pankaj Tripathi",
    "Ali Fazal",
    "OTT binge guides",
    "Prime Video originals",
    "Netflix web series hindi",
    "JioHotstar web series",
    "SonyLIV web series",
    "ZEE5 originals",
  ],
  alternates: {
    canonical: "/web-series",
  },
  openGraph: {
    title: "Top 5 Indian Web Series 2026: Ranked by Experts and Viewers | Buzz Originals",
    description:
      "We compared Filmfare, Ormax and Hollywood Reporter India to rank the top 5 Indian web series of 2026. See why Made in India: A Titan Story is number one.",
    url: "https://www.buzzoriginals.com/web-series",
    siteName: "Buzz Originals",
    images: [
      {
        url: "/images/top-5-indian-web-series-2026-ranked.jpg",
        width: 1024,
        height: 576,
        alt: "Top 5 Indian Web Series of 2026: Made in India A Titan Story, Taskaree, Operation Safed Sagar, Pritam and Pedro, and Chiraiya",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Top 5 Indian Web Series 2026: Ranked by Experts and Viewers",
    description:
      "We compared Filmfare, Ormax and Hollywood Reporter India to rank the top 5 Indian web series of 2026. See why Made in India: A Titan Story is number one.",
    images: ["/images/top-5-indian-web-series-2026-ranked.jpg"],
  },
};

export default function WebSeriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Web Series Coverage — Buzz Originals",
    description:
      "OTT releases, streaming scoops, recaps and verdicts — raw, unfiltered Web Series coverage built for the group chat.",
    url: "https://www.buzzoriginals.com/web-series",
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "Buzz Originals",
      url: "https://www.buzzoriginals.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.buzzoriginals.com/assets/buzzog-logo.png",
      },
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Top 5 Indian Web Series of 2026: We Compared the Lists and Ranked Them",
          url: "https://www.buzzoriginals.com/top-5-indian-web-series-2026-ranked",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Panchayat Season 5 Review: Story, Cast, Critic Ratings and Is It Worth Watching?",
          url: "https://www.buzzoriginals.com/panchayat-season-5-review",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Panchayat Season 5 Is Streaming Today: Here Is Everything to Know",
          url: "https://www.buzzoriginals.com/panchayat-season-5-release-date-3-december",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Student of the Year: After Dark Review – Shanaya Kapoor’s Dark Campus Thriller Gets Mixed Reactions",
          url: "https://www.buzzoriginals.com/student-of-the-year-after-dark-review",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Student of the Year After Dark vs Class: Reema Maya Reacts",
          url: "https://www.buzzoriginals.com/student-of-the-year-after-dark-reema-maya-class-comparison",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Amyra Dastur Reveals Farah Khan’s “Titanic” Remark",
          url: "https://www.buzzoriginals.com/amyra-dastur-farah-khan-titanic-kung-fu-yoga",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "The Royals Season 2 Goes on Floors: Ishaan Khatter and Zeenat Aman Return",
          url: "https://www.buzzoriginals.com/the-royals-season-2-goes-on-floors",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Maharani Season 5 Release Date: Jan 2027 Expected",
          url: "https://www.buzzoriginals.com/maharani-season-5-release-date-january-2027",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Radhika Apte on Her Akka Role Rudra: Never Played Before",
          url: "https://www.buzzoriginals.com/radhika-apte-rudra-akka-netflix",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "IIFA 2026 Winners List: Dhurandhar Wins 12 Awards, The Ba***ds of Bollywood Best Series",
          url: "https://www.buzzoriginals.com/iifa-2026-winners-list",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Parivarik ManuRanjan: Pankaj Tripathi & Aditi Rao Hydari's Rom-Com Sets Sony LIV Date",
          url: "https://www.buzzoriginals.com/parivarik-manuranjan-ott-release-date-sony-liv",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Mirzapur: The Movie Is Now Streaming on Prime Video With an Extended Cut",
          url: "https://www.buzzoriginals.com/mirzapur-the-movie-prime-video-extended-cut",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Priyanka Chopra Joins Oscar-Qualified Short Film We Were Here",
          url: "https://www.buzzoriginals.com/priyanka-chopra-we-were-here-executive-producer",
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WebSeriesView />
    </>
  );
}
