export const SITE_NAME = "ClarityMind ADHD";
export const SITE_TAGLINE = "Clarity starts here.";
export const BRAND_COLORS = {
  primary:   "#2e704c",
  secondary: "#3e8c60",
  cta:       "#3bcc7a",
  bg:        "#faf7f0",
  text:      "#1a2e23",
} as const;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://claritymindadhd.com.au";
export const PHONE = "1800 252 748";
export const EMAIL = "hello@claritymindadhd.com.au";
export const ABN = "12 345 678 901";

export const PRICING = {
  upfront: 2000,
  zipWeekly: 56,
  zipTotal: 2912,
  subscriptionMin: 79,
  subscriptionMax: 129,
} as const;

export const BOOKING_URL = "/booking";
export const QUIZ_URL = "/quiz";

export const URGENCY_SLOTS = 4;

export const AUSTRALIAN_STATES = [
  { code: "NSW", name: "New South Wales" },
  { code: "VIC", name: "Victoria" },
  { code: "QLD", name: "Queensland" },
  { code: "WA", name: "Western Australia" },
  { code: "SA", name: "South Australia" },
  { code: "TAS", name: "Tasmania" },
  { code: "ACT", name: "Australian Capital Territory" },
  { code: "NT", name: "Northern Territory" },
] as const;

export const ANNOUNCEMENT_MESSAGES = [
  `Only ${URGENCY_SLOTS} appointments available this week — secure yours now`,
  "Medicare rebate available for eligible patients",
  "Australia-wide telehealth — consult from anywhere",
  "Psychiatrist-reviewed assessments — not just GP referrals",
];
