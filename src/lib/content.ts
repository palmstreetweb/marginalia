import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface MastheadContent {
  volume: string;
  date: string;
  weight: string;
  weatherline: string;
  pricing: string;
  display: string;
  display2: string;
  lede: string;
  features: { folio: string; title: string; author: string }[];
}

export interface ContentsItem {
  folio: string;
  section: string;
  title: string;
  author: string;
  blurb: string;
  type: "ESSAY" | "FICTION" | "DRAWING" | "POEM" | "INTERVIEW";
}

export interface ContentsContent {
  label: string;
  heading: string;
  intro: string;
  items: ContentsItem[];
}

export interface LedeContent {
  folio: string;
  byline: string;
  title: string;
  dropCap: string;
  paragraphs: string[];
  continued: string;
  pull: string;
}

export interface Contributor {
  name: string;
  bio: string;
  works: string;
  image: ImageRef;
}

export interface ContributorsContent {
  label: string;
  heading: string;
  body: string;
  people: Contributor[];
}

export interface BookshelfItem {
  title: string;
  author: string;
  imprint: string;
  year: string;
  cover: ImageRef;
}

export interface BookshelfContent {
  label: string;
  heading: string;
  body: string;
  items: BookshelfItem[];
}

export interface SubscribeContent {
  label: string;
  heading: string;
  body: string;
  tiers: { name: string; price: string; cadence: string; perks: string[] }[];
  ctaText: string;
  ctaHref: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  ogImage: string;
}

export interface SiteContent {
  nav: { links: NavLink[]; cta: NavLink };
  masthead: MastheadContent;
  contents: ContentsContent;
  lede: LedeContent;
  contributors: ContributorsContent;
  bookshelf: BookshelfContent;
  subscribe: SubscribeContent;
  footer: { copyright: string; links: NavLink[] };
  metadata: SeoMetadata;
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "This Issue", href: "#contents" },
      { name: "Lede", href: "#lede" },
      { name: "Contributors", href: "#contributors" },
      { name: "Bookshelf", href: "#bookshelf" },
    ],
    cta: { name: "Subscribe", href: "#subscribe" },
  },

  masthead: {
    volume: "Volume XII · Number 4",
    date: "Spring, MMXXVI",
    weight: "232 pages",
    weatherline: "Mild, with intermittent attention.",
    pricing: "$18 · Quarterly · NYC ↔ World",
    display: "On the long",
    display2: "look around.",
    lede: "Marginalia is a quarterly literary magazine of essays, fiction, drawings, interviews, and the small annotations that gather in the margins of the books we love. Published four times a year from a fourth-floor office on East Houston Street. Now in our twelfth volume.",
    features: [
      { folio: "P. 14", title: "What we owe the next reader", author: "Yiyun Yuen" },
      { folio: "P. 36", title: "Notes from a printer's daughter", author: "Salomé Wright" },
      { folio: "P. 52", title: "An interview with the night-shift librarian", author: "Dean Park" },
    ],
  },

  contents: {
    label: "I — The Issue",
    heading: "Contents",
    intro: "Twenty-six pieces this season, including a long essay on inherited libraries and a short conversation between two friends about leaving a city.",
    items: [
      { folio: "11", section: "FROM THE EDITORS", title: "On finishing things", author: "The Editors", blurb: "A short note about what we mean when we say a small magazine.", type: "ESSAY" },
      { folio: "14", section: "THE LEDE", title: "What we owe the next reader", author: "Yiyun Yuen", blurb: "On a library inherited from a stranger, and the moral weight of marginalia.", type: "ESSAY" },
      { folio: "28", section: "FICTION", title: "Three rooms, no view", author: "Inés Marcello", blurb: "A novella excerpt about a sublet, a small dog, and a husband who keeps moving the houseplants.", type: "FICTION" },
      { folio: "36", section: "FEATURE", title: "Notes from a printer's daughter", author: "Salomé Wright", blurb: "On growing up in a letterpress shop and inheriting the smell of ink.", type: "ESSAY" },
      { folio: "44", section: "PORTFOLIO", title: "Twelve drawings of empty rooms", author: "Tomás Kaer", blurb: "A folio of pencil drawings made over the course of a single summer.", type: "DRAWING" },
      { folio: "52", section: "INTERVIEW", title: "An interview with the night-shift librarian", author: "Dean Park", blurb: "What gets read between 11pm and 7am at the city's largest branch library.", type: "INTERVIEW" },
      { folio: "64", section: "POETRY", title: "Six poems for a long train", author: "Rin Aleksander", blurb: "Six short poems composed entirely on the 6:15 to Albany.", type: "POEM" },
      { folio: "78", section: "FROM THE ARCHIVE", title: "On a stolen edition of Calvino", author: "Anonymous", blurb: "A reader writes in about the only book they have ever taken without paying.", type: "ESSAY" },
    ],
  },

  lede: {
    folio: "PAGE 14",
    byline: "BY YIYUN YUEN  ·  ILLUSTRATED BY TOMÁS KAER",
    title: "What we owe the next reader",
    dropCap: "T",
    paragraphs: [
      "he library came to me by accident. A man I had never met died on a Wednesday in February, and his daughter, who lived in another country, mailed me four crates of his books because the bookseller two doors down from me had given her my name. I had not asked for them, and at first I resented their arrival, but I have grown to feel about that library the way one feels about a child one did not plan for: I would not trade it for anything, and the obligations it has placed on me are mostly invisible to the people I love.",
      "He had been an editor of medical textbooks, and a slow reader. The books were heavy. I spent the first week stacking them in piles around my apartment by the size of their margins. The widest margins, I noticed quickly, were the most marked-up — densely pencilled annotations that ran along the side of every page like a second, quieter book inside the first.",
      "What does one owe a reader who is already gone? It is the only inheritance question I have ever been able to answer in fewer than ten sentences, and even then, only on a good day. Here is my answer: we owe the next reader an honest passage. Which is to say — we do not erase what someone else has written in pencil along the side of a book. We let it stand. We let it argue. We let it disagree.",
    ],
    continued: "Continued on page 18 →",
    pull: "We owe the next reader an honest passage.",
  },

  contributors: {
    label: "II — The Hands",
    heading: "Contributors to No. 4.",
    body: "Twenty-six writers, two illustrators, one photographer, and a single anonymous reader. Most of them have appeared in these pages before. Some of them are appearing for the last time, and have said so.",
    people: [
      {
        name: "Yiyun Yuen",
        bio: "Writes essays, mostly about libraries. Lives in Brooklyn with a borrowed cat.",
        works: "Contributing editor since 2022.",
        image: { src: "/images/contributor-01.jpg", alt: "Portrait of Yiyun, a writer with shoulder-length hair." },
      },
      {
        name: "Salomé Wright",
        bio: "Grew up in a letterpress shop in Detroit. Writes about ink, attention, and grandparents.",
        works: "Five essays in Marginalia, 2023–2026.",
        image: { src: "/images/contributor-02.jpg", alt: "Portrait of Salomé wearing a high-collared shirt." },
      },
      {
        name: "Tomás Kaer",
        bio: "Draws empty rooms in pencil. The portfolio in this issue was made in twelve afternoons.",
        works: "Cover artist, No. 1 and No. 4.",
        image: { src: "/images/contributor-03.jpg", alt: "Portrait of Tomás holding a graphite pencil." },
      },
      {
        name: "Rin Aleksander",
        bio: "Poet, commuter, occasional translator from the Estonian.",
        works: "Three appearances since 2024.",
        image: { src: "/images/contributor-04.jpg", alt: "Portrait of Rin reading on a train." },
      },
    ],
  },

  bookshelf: {
    label: "III — The Shelf",
    heading: "What the staff is reading.",
    body: "A small selection of recent titles we have passed between us at the editorial table. Several of them have already had their margins filled.",
    items: [
      { title: "A Theatre for Dreamers", author: "Polly Samson", imprint: "Bloomsbury", year: "2020", cover: { src: "/images/book-01.jpg", alt: "A novel cover showing a Mediterranean island." } },
      { title: "The Years", author: "Annie Ernaux", imprint: "Seven Stories", year: "2017", cover: { src: "/images/book-02.jpg", alt: "A book of memoir essays in cream cover." } },
      { title: "Crossroads", author: "Jonathan Franzen", imprint: "FSG", year: "2021", cover: { src: "/images/book-03.jpg", alt: "A hardcover American novel from 2021." } },
      { title: "Real Estate", author: "Deborah Levy", imprint: "Bloomsbury", year: "2021", cover: { src: "/images/book-04.jpg", alt: "A small white book with a single illustration." } },
      { title: "The Loneliest Americans", author: "Jay Caspian Kang", imprint: "Crown", year: "2021", cover: { src: "/images/book-05.jpg", alt: "A nonfiction book with red and white cover." } },
      { title: "How to Read Now", author: "Elaine Castillo", imprint: "Viking", year: "2022", cover: { src: "/images/book-06.jpg", alt: "A green-spined book about critical reading." } },
    ],
  },

  subscribe: {
    label: "IV — Subscription",
    heading: "Four issues. Two hundred and eighty days.",
    body: "Marginalia is mailed on the first Friday of March, June, September, and December. We do not run advertisements. We do not do email marketing. We do, however, keep a slim paper envelope of bookmarks we send to every new subscriber, hand-stamped.",
    tiers: [
      {
        name: "Reader",
        price: "$64",
        cadence: "four issues / one year",
        perks: ["Print quarterly, posted from NYC", "Slim envelope of bookmarks", "Access to the online archive"],
      },
      {
        name: "Patron",
        price: "$160",
        cadence: "four issues + supplements",
        perks: ["All Reader benefits", "Annual portfolio supplement", "Name listed in the colophon", "Two issues of choice from the archive"],
      },
    ],
    ctaText: "Begin a subscription →",
    ctaHref: `mailto:${business.email}?subject=Subscription`,
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name} — A small magazine, printed in New York.`,
    links: [
      { name: "Colophon", href: "#colophon" },
      { name: "Submissions", href: "#submissions" },
      { name: "Press", href: "#press" },
    ],
  },

  metadata: {
    title: `${business.name} — ${business.tagline}`,
    description:
      "Marginalia is a quarterly literary magazine of essays, fiction, drawings, and interviews. Published four times a year from a fourth-floor office on East Houston Street.",
    ogImage: "/opengraph-image",
  },
};
