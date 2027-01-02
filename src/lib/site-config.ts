/**
 * ============================================================================
 * THE MEN'S REVIVAL CHAMBER — SINGLE EDITABLE SITE CONFIGURATION
 * ============================================================================
 * Edit values in this ONE file to update copy, pricing, links, Cal.com embeds,
 * Stripe payment URLs, contact info, SEO metadata, schema, and policies across
 * the entire website.
 *
 * Items marked with `TODO:` are placeholders for live business details that
 * were not included in the initial brief. Nothing is fabricated.
 */

export interface MembershipTier {
  id: "intensive" | "balance" | "maintenance";
  name: string;
  cadenceLabel: string;
  shortTag: string;
  popular?: boolean;
  pricePerSession: number;
  deposit: number;
  initialPayment: number;
  billingCycle: string;
  discountBadge: string;
  perks: string[];
  ctaLabel: string;
  /** Cal.com event link path (e.g. "the-mens-revival-chamber/revival-intensive") */
  calLink: string;
  /** Stripe Payment Link or Checkout URL for deposit + first session / subscription */
  stripeUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  /* ------------------------------------------------------------------------
   * 1. BRAND IDENTITY & URLS
   * --------------------------------------------------------------------- */
  brandName: "The Men's Revival Chamber",
  shortName: "Revival Chamber",
  tagline: "By Men, For Men",
  motto: "Restore. Recover. Revive.",
  pillars: ["Recovery", "Restoration", "Performance"],

  // TODO: Replace with your custom domain (e.g. "https://themensrevivalchamber.com.au")
  // once connected on Cloudflare Pages. Also update robots.txt, sitemap.xml, llms.txt, ai.txt.
  siteUrl: "https://the-men-revival-chamber.pages.dev",

  // Instagram URL supplied by the client (exact link preserves QR attribution).
  instagramUrl:
    "https://www.instagram.com/mens_revival_chamber?bqrl=Z2pwbTc0aTIwN3pz&utm_source=qr",
  // Clean canonical Instagram handle URL for JSON-LD sameAs and AI citations.
  instagramCanonical: "https://www.instagram.com/mens_revival_chamber/",
  instagramHandle: "@mens_revival_chamber",
  // Google Business Profile link.
  googleBusinessUrl: "https://maps.app.goo.gl/wgVu5qzFHpHGwa3w9",

  /* ------------------------------------------------------------------------
   * 2. LOCATION, CONTACT & PENDING LIVE DETAILS (TODOs)
   * --------------------------------------------------------------------- */
  address: {
    landmark: "Above Barbaros Barbershop",
    street: "320 Edgar Street",
    suburb: "Condell Park",
    state: "NSW",
    postcode: "2200",
    country: "AU",
    countryName: "Australia",
    full: "Above Barbaros Barbershop, 320 Edgar Street, Condell Park, NSW 2200",
    googleMapsUrl: "https://maps.app.goo.gl/wgVu5qzFHpHGwa3w9",
  },
  serviceAreas: [
    "Condell Park",
    "Bankstown",
    "Revesby",
    "Padstow",
    "Yagoona",
    "Punchbowl",
    "Liverpool",
    "Canterbury-Bankstown",
    "South-West Sydney",
  ],

  // International format for `tel:` links and JSON-LD `telephone`.
  phone: "+61 478 954 164",
  // Local Australian display format for visible UI.
  phoneDisplay: "0478 954 164",
  // Business contact email.
  email: "themensrevivalchamber@gmail.com",
  // Optional separate privacy email (falls back to `email` when blank).
  privacyEmail: "",
  // TODO: Add exact opening days/hours, e.g. "Mon–Sat, by appointment only"
  openingHoursText: "Strictly by appointment only",
  // Standard full-body session duration (membership base rate).
  sessionDurationLabel: "60-minute full-body session",
  // Australian Business Number (Individual/Sole Trader, not registered for GST).
  abn: "32 527 406 003",

  /* ------------------------------------------------------------------------
   * 3. BOOKING & PAYMENTS — CAL.COM + STRIPE INTEGRATION
   * ------------------------------------------------------------------------
   * Paste your live Cal.com namespace/slugs and Stripe Payment Links below.
   * When left empty, the Booking Drawer displays a clean, working fallback
   * directing clients to message @mens_revival_chamber on Instagram to reserve.
   *
   * Example Cal.com link: "taj-revival/single-session"
   * Example Stripe URL:   "https://buy.stripe.com/xxxxxxxx"
   */
  booking: {
    // Enable Cal.com inline embed script on-demand when a visitor clicks Book.
    calEmbedOrigin: "https://app.cal.com",
    // Live Cal.com event link for single sessions (60 min)
    singleSessionCalLink: "the-men-s-revival-chamber/single-60",
    // TODO: Replace with your live Stripe Payment Link for a single session
    singleSessionStripeUrl: "",
    // TODO: Replace with your Stripe Customer Portal link for the header "Log In" button
    memberPortalUrl: "",
    // Price currency
    currency: "AUD",
    currencySymbol: "$",
  },

  /* ------------------------------------------------------------------------
   * 4. SEO METADATA (Meta description strictly 150–160 characters)
   * --------------------------------------------------------------------- */
  seo: {
    title: "The Men's Revival Chamber | Men's Massage Condell Park",
    // 153 characters — tailored for CTR, local SEO, AEO, and GEO citation.
    description:
      "Men-only deep tissue & therapeutic bodywork in Condell Park, Sydney. Above Barbaros Barbershop, 320 Edgar St. Private, by appointment. Book online today.",
    keywords: [
      "men's massage Condell Park",
      "men only massage Sydney",
      "deep tissue massage Condell Park",
      "therapeutic bodywork Bankstown",
      "male massage therapist South-West Sydney",
      "sports recovery massage men Sydney",
      "The Men's Revival Chamber",
    ],
  },

  /* ------------------------------------------------------------------------
   * 5. SINGLE SESSION OPTION
   * --------------------------------------------------------------------- */
  singleSession: {
    name: "Single Session",
    subtitle: "Flexible bookings · No ongoing commitment",
    // Standard 60-min base rate matching the membership cards ($135 = 10% off $150; $142.50 = 5% off $150).
    price: 150,
    durations: [
      {
        label: "45 min",
        minutes: 45,
        price: 120,
        calLink: "the-men-s-revival-chamber/single-45",
        stripeUrl: "",
      },
      {
        label: "60 min",
        minutes: 60,
        price: 150,
        calLink: "the-men-s-revival-chamber/single-60",
        stripeUrl: "",
      },
      {
        label: "90 min",
        minutes: 90,
        price: 220,
        calLink: "the-men-s-revival-chamber/single-90",
        stripeUrl: "",
      },
    ],
    features: [
      "Choose 45, 60, or 90 minutes to suit your body",
      "Book any available time slot online",
      "Pay in advance to secure your session",
      "24-hour free reschedule cancellation policy applies",
    ],
    ctaLabel: "Book a Single Session",
  },

  /* ------------------------------------------------------------------------
   * 6. REVIVAL MEMBERSHIP TIERS (Exact figures from client Membership cards)
   * --------------------------------------------------------------------- */
  memberships: [
    {
      id: "intensive",
      name: "Revival Intensive",
      cadenceLabel: "Weekly Membership",
      shortTag: "Weekly membership · 10% member discount",
      popular: true,
      pricePerSession: 135,
      deposit: 100,
      initialPayment: 235,
      billingCycle: "weekly",
      discountBadge: "Save 10%",
      perks: [
        "10% member discount on every session ($135/session)",
        "Dedicated weekly appointment time reserved for you",
        "Complimentary 30-min extension every 12 sessions",
        "Priority rescheduling & booking access",
        "Price protection for 12 months",
        "Birthday treatment upgrade",
      ],
      ctaLabel: "Join Weekly",
      calLink: "the-men-s-revival-chamber/revival-weekly",
      // TODO: Add live Stripe Payment Link
      stripeUrl: "",
    },
    {
      id: "balance",
      name: "Revival Balance",
      cadenceLabel: "Fortnightly Membership",
      shortTag: "Fortnightly membership · 5% member discount",
      pricePerSession: 142.5,
      deposit: 100,
      initialPayment: 242.5,
      billingCycle: "fortnightly",
      discountBadge: "Save 5%",
      perks: [
        "5% member discount on every session ($142.50/session)",
        "Dedicated fortnightly appointment time reserved",
        "Complimentary 15-min extension every 6 sessions",
        "Priority rescheduling & booking access",
        "Price protection for 12 months",
        "Birthday treatment upgrade",
      ],
      ctaLabel: "Join Fortnightly",
      calLink: "the-men-s-revival-chamber/revival-fortnightly",
      // TODO: Add live Stripe Payment Link
      stripeUrl: "",
    },
    {
      id: "maintenance",
      name: "Revival Maintenance",
      cadenceLabel: "Monthly Membership",
      shortTag: "Monthly membership · Exclusive membership perks",
      pricePerSession: 150,
      deposit: 100,
      initialPayment: 250,
      billingCycle: "monthly",
      discountBadge: "Member Perks",
      perks: [
        "Consistent monthly recovery rate ($150/session)",
        "Dedicated monthly appointment time reserved",
        "Priority rescheduling & booking access",
        "Price protection for 12 months",
        "Birthday treatment upgrade",
        "Exclusive loyalty rewards & member perks",
      ],
      ctaLabel: "Join Monthly",
      calLink: "the-men-s-revival-chamber/revival-monthly",
      // TODO: Add live Stripe Payment Link
      stripeUrl: "",
    },
  ] satisfies MembershipTier[],

  /* ------------------------------------------------------------------------
   * 7. MEMBER BENEFITS AT A GLANCE
   * --------------------------------------------------------------------- */
  memberBenefitsGlance: [
    "Dedicated appointment time reserved for you",
    "Exclusive member pricing",
    "Complimentary session upgrades",
    "Price protection (12 months)",
    "Birthday reward",
    "Priority rescheduling",
    "Loyalty rewards",
  ],

  /* ------------------------------------------------------------------------
   * 8. HOW IT WORKS (4 Steps)
   * --------------------------------------------------------------------- */
  howItWorks: [
    {
      step: "01",
      title: "Choose",
      description:
        "Select a flexible single session or the Revival Membership cadence that matches your recovery goals.",
    },
    {
      step: "02",
      title: "Secure",
      description:
        "Pay online to confirm your session — or pay the $100 refundable holding deposit plus your first session for membership.",
    },
    {
      step: "03",
      title: "Confirm",
      description:
        "Receive instant booking confirmation, appointment reminders, and arrival instructions for our Condell Park chamber.",
    },
    {
      step: "04",
      title: "Arrive & Revive",
      description:
        "Step into our private room above Barbaros Barbershop and unwind with full-body deep tissue bodywork.",
    },
  ],

  /* ------------------------------------------------------------------------
   * 9. BOOKING & CANCELLATION POLICY
   * --------------------------------------------------------------------- */
  cancellationPolicy: [
    {
      label: "24+ hours' notice",
      detail: "Reschedule or cancel your appointment at no charge.",
    },
    {
      label: "Less than 24 hours' notice",
      detail: "A 50% cancellation fee applies (up to the full session price).",
    },
    {
      label: "Membership clients",
      detail:
        "Applicable fees may be deducted from your $100 refundable holding deposit, which must be replenished to maintain your reserved booking.",
    },
  ],

  /* ------------------------------------------------------------------------
   * 10. THERAPY FOCUS AREAS (Services section)
   * --------------------------------------------------------------------- */
  therapyFocus: [
    {
      title: "Full-Body Deep Tissue",
      description:
        "Slow, targeted therapeutic pressure from head to toe to release chronic knots, deep muscular tension, and postural stiffness.",
    },
    {
      title: "Therapeutic Bodywork",
      description:
        "Structured, restorative bodywork tailored to your body's tension patterns, supporting mobility, circulation, and physical ease.",
    },
    {
      title: "Physical Recovery",
      description:
        "Ideal for hard-working bodies, gym-goers, and tradies managing muscle soreness, training fatigue, and tightness.",
    },
    {
      title: "Stress Reset & Unwind",
      description:
        "A calm, unhurried men-only sanctuary built to lower everyday stress, quiet the mind, and help you leave recharged.",
    },
  ],

  /* ------------------------------------------------------------------------
   * 11. FAQ — Optimized for AEO (concise 40–60 word direct answers) & FAQPage JSON-LD
   * --------------------------------------------------------------------- */
  faqs: [
    {
      question: "Where is The Men's Revival Chamber located?",
      answer:
        "The Men's Revival Chamber is located above Barbaros Barbershop at 320 Edgar Street, Condell Park, NSW 2200 in Sydney's Canterbury-Bankstown area. Sessions are strictly by appointment only in a private, respectful setting designed for comfort and complete peace of mind.",
    },
    {
      question: "Who are your massage and bodywork sessions for?",
      answer:
        "The Men's Revival Chamber is strictly a men-only space — built by men, for men. Whether you carry tension from physical work, heavy training, long hours at a desk, or everyday stress, every session is tailored to help you relax, recover, and recharge.",
    },
    {
      question: "What type of massage do you specialise in?",
      answer:
        "We specialise in full-body deep tissue massage and therapeutic bodywork from head to toe. Treatments focus on relieving built-up muscle tension, easing tightness, supporting physical recovery from soreness and fatigue, and giving you a calm environment to reset.",
    },
    {
      question: "How much does a session or Revival Membership cost?",
      answer:
        "Single Sessions are $120 (45 min), $150 (60 min), or $220 (90 min) AUD with no ongoing commitment. Membership options (based on the 60-min session) are Revival Intensive ($135/session weekly, 10% off), Revival Balance ($142.50/session fortnightly, 5% off), and Revival Maintenance ($150/session monthly with exclusive perks), plus a $100 refundable holding deposit.",
    },
    {
      question: "How does the $100 refundable holding deposit work?",
      answer:
        "Every Revival Membership begins with a one-time $100 refundable holding deposit alongside your first session payment ($235 weekly, $242.50 fortnightly, or $250 monthly). It secures your dedicated recurring slot and is refundable subject to the cancellation policy.",
    },
    {
      question: "What is your booking and cancellation policy?",
      answer:
        "All visits are strictly by appointment only and paid online in advance. Give 24+ hours' notice to reschedule or cancel at no charge. Cancellations inside 24 hours incur a 50% fee (up to the session price). For members, fees may be deducted from the $100 holding deposit.",
    },
  ] satisfies FaqItem[],

  /* ------------------------------------------------------------------------
   * 12. NAVIGATION LINKS (Mirrors client mockup order)
   * --------------------------------------------------------------------- */
  navLinks: [
    { label: "Home", href: "/#top" },
    { label: "Massage Therapy", href: "/#therapy" },
    { label: "Memberships", href: "/#memberships" },
    { label: "About", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ],

  lastUpdated: "2027-01-01",
};

/** Helper to format AUD prices cleanly (e.g. $135.00 or $142.50) */
export function formatAud(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
