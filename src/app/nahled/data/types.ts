// Shape of one firm's preview. One file per firm in this folder, registered in index.ts.
// Rule: ONLY facts you verified yourself (Mapy.com, the firm's own description, ARES, real reviews).
// Never invent prices, years in business, opening hours, service area or guarantees. Never use the firm's photos.

export type Review = {
  /** Real review text from Mapy.com, shortened, original wording kept. */
  quote: string;
  /** First name + initial only, e.g. "Anna V." */
  who: string;
  /** Month and year of the review, e.g. "červen 2026" */
  when: string;
};

export type PreviewFirm = {
  /** URL part: /nahled/<slug>. Lowercase, no diacritics, e.g. "rehak". */
  slug: string;
  /** Name as the firm uses it, e.g. "Tomáš Řehák". */
  name: string;
  /** One line under the name in the header, e.g. "Kominictví a revize spalinových cest". */
  tagline: string;
  /** End of the browser tab title: "Návrh webu: <name>, <metaTitle>", e.g. "kominík Zlín". */
  metaTitle: string;

  /** Big headline: what + where, e.g. "Kominík a revizní technik ve Zlíně". */
  h1: string;
  /** One or two sentences under the headline. First person for one-man firms ("Čistím…"). */
  intro: string;

  /** Phone as shown, Czech format: "702 335 229". The tel: link is built from it. */
  phone: string;
  /** Optional. Without it the "Napsat e-mail" button and e-mail line are hidden. */
  email?: string;
  address: { street: string; city: string };
  /** IČO from ARES (check it matches the address). */
  ico: string;

  /** Rating as shown with a Czech comma, e.g. "5,0". */
  rating: string;
  reviewCount: number;
  /** Mapy.com firm id (the number after id= in the Mapy.com link). */
  mapyId: string;

  /** Heading of the services list. Default "Co dělám"; use "Co děláme" for a team. */
  servicesTitle?: string;
  /** 3–5 services, from the firm's own description. Text may be short. */
  services: { title: string; text: string }[];

  /** Optional paper "checklist" panel in the hero (e.g. when you need a revize). */
  panel?: {
    title: string;
    items: string[];
    /** Optional plain line under the list. */
    note?: string;
    /** Optional question + link text that calls the firm, e.g. "Nevíte…?" + "Zavolejte, poradím." */
    ask?: { question: string; linkText: string };
  };

  /** Optional dark band with the thing customers praise most, backed by a real review. */
  highlight?: { title: string; text: string; quote: Review };

  /** The big review. Pick one that says something different from the other two. */
  featuredReview: Review;
  /** Exactly two more reviews. */
  reviews: [Review, Review];

  /**
   * Optional accent colour for buttons and the phone underline (default brass #c9a24a).
   * The page text on it is near-black, so it must be light enough: index.ts checks
   * contrast ≥ 4.5:1 against #1d1c1a and the build fails if it is too dark.
   */
  accent?: { base: string; hover: string };
};
