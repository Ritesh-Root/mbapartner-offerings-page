// Sample data for the MBA Partner courses prototype.
// Professional placeholder content + indicative pricing for the skeleton round —
// swap these rows for the real Wix Data Collection content when it's provided.
// The shape (fields + helpers) is final; only the values change.

export type Category = {
  slug: string;
  title: string;
  shortDescription: string;
  iconSlot: string; // icon key, mapped to a lucide icon in the UI
  displayOrder: number;
};

export type SyllabusModule = {
  moduleTitle: string;
  items: string[];
};

export type Faq = {
  question: string;
  answer: string;
};

export type Offering = {
  slug: string;
  title: string;
  categorySlug: string;
  summary: string;
  longDescription: string;
  whatYouGet: string[];
  whoIsItFor: string;
  durationLabel: string;
  formatLabel: string;
  priceCurrent: number;
  priceOriginal?: number;
  isComboEligible: boolean;
  badgeLabel?: string;
  heroImageSlot: string;
  gallerySlots: string[];
  faqs: Faq[];
  outcomes: string[];
  syllabus: SyllabusModule[];
  displayOrder: number;
};

export type Combo = {
  slug: string;
  title: string;
  summary: string;
  includedOfferingSlugs: string[];
  priceCurrent: number;
  priceOriginal?: number;
  savingsLabel: string;
  displayOrder: number;
};

export const CATEGORIES: Category[] = [
  {
    slug: "placement-preparation",
    title: "Placement Preparation",
    shortDescription:
      "Get interview-ready for final placements with structured prep, mock rounds and recruiter-grade feedback.",
    iconSlot: "target",
    displayOrder: 1,
  },
  {
    slug: "live-projects",
    title: "Live Projects",
    shortDescription:
      "Work on real industry briefs with mentor guidance and build a portfolio that stands out to recruiters.",
    iconSlot: "rocket",
    displayOrder: 2,
  },
  {
    slug: "case-competitions",
    title: "Case Competitions",
    shortDescription:
      "Master structured problem-solving and storytelling to shortlist and win national case competitions.",
    iconSlot: "trophy",
    displayOrder: 3,
  },
  {
    slug: "other-academic-offerings",
    title: "Other Academic Offerings",
    shortDescription:
      "Targeted academic support — from resume reviews to written submissions — for every stage of your MBA.",
    iconSlot: "graduation",
    displayOrder: 4,
  },
];

export const OFFERINGS: Offering[] = [
  {
    slug: "placement-bootcamp",
    title: "Placement Bootcamp",
    categorySlug: "placement-preparation",
    summary: "End-to-end placement prep covering aptitude, group discussions and interviews.",
    longDescription:
      "The Placement Bootcamp is an intensive, cohort-based program that takes you from résumé to offer letter. Over eight weeks you'll sharpen your aptitude, practise group discussions, build a recruiter-ready résumé and run repeated mock interviews with detailed feedback — so you walk into placement season prepared, not anxious.",
    whatYouGet: [
      "8 weeks of live, structured sessions",
      "3 one-on-one mock interviews with feedback",
      "Recruiter-reviewed résumé and LinkedIn profile",
      "Aptitude and reasoning practice sets",
    ],
    whoIsItFor:
      "Final-year MBA students heading into final placements who want a guided, end-to-end preparation plan.",
    durationLabel: "8 weeks",
    formatLabel: "Live online + recordings",
    priceCurrent: 14999,
    priceOriginal: 19999,
    isComboEligible: true,
    badgeLabel: "Bestseller",
    heroImageSlot: "Bootcamp cohort session",
    gallerySlots: ["Live session", "Mock interview", "Feedback report"],
    faqs: [
      {
        question: "Are the sessions live or recorded?",
        answer:
          "Sessions are live so you can ask questions in real time, and every session is recorded so you can revisit it any time.",
      },
      {
        question: "Do I get a certificate?",
        answer:
          "Yes — you receive a completion certificate and CV points on finishing the bootcamp.",
      },
      {
        question: "What if I miss a session?",
        answer:
          "No problem — recordings are shared after each session and remain available for the cohort.",
      },
    ],
    outcomes: [
      "Confidently clear HR and domain interview rounds",
      "A polished, recruiter-ready résumé and profile",
      "A repeatable framework for answering tough questions",
    ],
    syllabus: [
      {
        moduleTitle: "Module 1 — Foundations & Résumé",
        items: [
          "Profile audit and goal setting",
          "Résumé and LinkedIn rebuild",
          "Aptitude diagnostic",
        ],
      },
      {
        moduleTitle: "Module 2 — Group Discussions",
        items: ["GD frameworks", "Live practice rounds", "Feedback and scoring"],
      },
      {
        moduleTitle: "Module 3 — Interviews",
        items: [
          "HR and behavioural prep",
          "Domain interview drills",
          "Mock interviews with feedback",
        ],
      },
    ],
    displayOrder: 1,
  },
  {
    slug: "mock-interviews",
    title: "Mock Interview Masterclass",
    categorySlug: "placement-preparation",
    summary: "Focused one-on-one mock interviews with personalised, recruiter-grade feedback.",
    longDescription:
      "A focused, two-week sprint built around real interview practice. You'll sit through one-on-one mock interviews with experienced mentors, receive a structured feedback report after each round, and iterate quickly on the answers that matter most for your target roles.",
    whatYouGet: [
      "3 one-on-one mock interviews",
      "Personalised written feedback report",
      "Curated answer bank for common questions",
    ],
    whoIsItFor: "Students with interviews lined up who want sharp, targeted practice and feedback.",
    durationLabel: "2 weeks",
    formatLabel: "1:1 live online",
    priceCurrent: 4999,
    isComboEligible: true,
    heroImageSlot: "Mock interview session",
    gallerySlots: ["1:1 session", "Feedback report"],
    faqs: [
      {
        question: "Who conducts the mock interviews?",
        answer: "Experienced mentors and industry professionals aligned to your target domain.",
      },
      {
        question: "Can I choose the focus area?",
        answer: "Yes — sessions are tailored to the roles and companies you're targeting.",
      },
    ],
    outcomes: [
      "Sharper, more structured interview answers",
      "Clear sense of strengths and gaps before the real round",
    ],
    syllabus: [
      {
        moduleTitle: "Round 1 — Baseline",
        items: ["Profile and target alignment", "First mock interview", "Feedback report"],
      },
      {
        moduleTitle: "Round 2 — Iterate",
        items: ["Targeted practice", "Second and third mocks", "Final readiness review"],
      },
    ],
    displayOrder: 2,
  },
  {
    slug: "consulting-live-project",
    title: "Consulting Live Project",
    categorySlug: "live-projects",
    summary: "Solve a real consulting brief from a partner company under mentor guidance.",
    longDescription:
      "Work on a live consulting brief from a partner company, end to end. You'll scope the problem, run the analysis, and present recommendations to stakeholders — guided every step of the way by a mentor. You finish with a portfolio-ready project and a real deliverable to talk about in interviews.",
    whatYouGet: [
      "A real company brief to solve",
      "An assigned industry mentor",
      "Stakeholder presentation and feedback",
      "Completion certificate",
    ],
    whoIsItFor:
      "Students who want hands-on consulting experience and a portfolio project that signals real ability.",
    durationLabel: "6 weeks",
    formatLabel: "Hybrid · mentor-led",
    priceCurrent: 9999,
    priceOriginal: 12999,
    isComboEligible: true,
    badgeLabel: "New",
    heroImageSlot: "Project kickoff",
    gallerySlots: ["Kickoff", "Mentor review", "Final presentation"],
    faqs: [
      {
        question: "Is the project paid?",
        answer:
          "This is a learning engagement focused on experience and portfolio building, not a paid internship.",
      },
      {
        question: "Will I work in a team?",
        answer: "Yes — you'll collaborate in a small team with mentor checkpoints throughout.",
      },
    ],
    outcomes: [
      "A portfolio-ready consulting project",
      "Experience presenting recommendations to stakeholders",
    ],
    syllabus: [
      {
        moduleTitle: "Phase 1 — Discovery",
        items: ["Kickoff and brief", "Problem scoping", "Research plan"],
      },
      {
        moduleTitle: "Phase 2 — Analysis",
        items: ["Data gathering", "Frameworks and synthesis", "Mentor review"],
      },
      {
        moduleTitle: "Phase 3 — Delivery",
        items: ["Recommendation deck", "Stakeholder presentation", "Feedback and wrap-up"],
      },
    ],
    displayOrder: 1,
  },
  {
    slug: "marketing-live-project",
    title: "Marketing Live Project",
    categorySlug: "live-projects",
    summary:
      "Run a real marketing brief — from strategy to a go-to-market plan — with mentor support.",
    longDescription:
      "Take on a real marketing challenge from a partner brand. You'll research the market, define positioning, and build a go-to-market plan you can defend — supported by a mentor and finishing with a presentation-ready deliverable for your portfolio.",
    whatYouGet: [
      "A real marketing brief",
      "Mentor guidance and reviews",
      "A go-to-market plan deliverable",
    ],
    whoIsItFor:
      "Students targeting marketing and brand roles who want practical, portfolio-grade experience.",
    durationLabel: "5 weeks",
    formatLabel: "Hybrid · mentor-led",
    priceCurrent: 8999,
    isComboEligible: false,
    heroImageSlot: "Marketing strategy workshop",
    gallerySlots: ["Workshop", "Strategy review"],
    faqs: [
      {
        question: "What kind of brief will I work on?",
        answer:
          "A real challenge from a partner brand — positioning, launch or growth, depending on the cohort.",
      },
    ],
    outcomes: ["A defensible go-to-market plan", "Hands-on experience across the marketing funnel"],
    syllabus: [
      {
        moduleTitle: "Week 1–2 — Market & Positioning",
        items: ["Market research", "Audience and positioning"],
      },
      {
        moduleTitle: "Week 3–5 — Go-to-Market",
        items: ["Channel plan", "Campaign concept", "Final presentation"],
      },
    ],
    displayOrder: 2,
  },
  {
    slug: "case-comp-mentorship",
    title: "Case Competition Mentorship",
    categorySlug: "case-competitions",
    summary:
      "Frameworks, slide craft and coaching to shortlist and win national case competitions.",
    longDescription:
      "A four-week mentorship designed to get your team competition-ready. You'll learn the structuring frameworks judges look for, sharpen your storyline and slides, and get direct coaching on real competition prompts — so your submissions stand out and shortlist.",
    whatYouGet: [
      "A library of problem-solving frameworks",
      "Slide and storyline templates",
      "Direct coaching on real prompts",
    ],
    whoIsItFor:
      "Teams and individuals entering national case competitions who want a competitive edge.",
    durationLabel: "4 weeks",
    formatLabel: "Live online",
    priceCurrent: 7499,
    priceOriginal: 9999,
    isComboEligible: true,
    heroImageSlot: "Case coaching session",
    gallerySlots: ["Framework workshop", "Deck review"],
    faqs: [
      {
        question: "Can I join solo or do I need a team?",
        answer:
          "Both work — join with your team, or solo and apply the frameworks to your own submissions.",
      },
      {
        question: "Do you cover slide design?",
        answer: "Yes — storylining and slide craft are a core part of the mentorship.",
      },
    ],
    outcomes: [
      "A competition-ready deck and storyline",
      "Confidence with structuring and case frameworks",
    ],
    syllabus: [
      {
        moduleTitle: "Week 1 — Structuring",
        items: ["Issue trees", "Hypothesis-driven analysis"],
      },
      {
        moduleTitle: "Week 2 — Storylining",
        items: ["Pyramid principle", "Slide flow and craft"],
      },
      {
        moduleTitle: "Week 3–4 — Coaching",
        items: ["Live prompt practice", "Deck reviews and feedback"],
      },
    ],
    displayOrder: 1,
  },
  {
    slug: "academic-writing-support",
    title: "Academic Writing Support",
    categorySlug: "other-academic-offerings",
    summary:
      "One-on-one help with reports, dissertations and assignments — structure, clarity and citations.",
    longDescription:
      "Flexible, one-on-one support for your written submissions. Bring a report, dissertation chapter or assignment and get help with structure, clarity, argument and citations — so your work reads professionally and meets academic standards.",
    whatYouGet: [
      "Structure and argument review",
      "Clarity and language edits",
      "Citation and referencing help",
    ],
    whoIsItFor:
      "Students with written submissions due who want their work to read clearly and professionally.",
    durationLabel: "Flexible · self-paced",
    formatLabel: "Online · 1:1",
    priceCurrent: 2999,
    isComboEligible: false,
    heroImageSlot: "Writing review session",
    gallerySlots: [],
    faqs: [
      {
        question: "What types of documents do you support?",
        answer: "Reports, dissertation chapters, essays and assignments across most MBA subjects.",
      },
    ],
    outcomes: [],
    syllabus: [],
    displayOrder: 1,
  },
];

export const COMBOS: Combo[] = [
  {
    slug: "placement-power-combo",
    title: "Placement Power Combo",
    summary:
      "The Placement Bootcamp and Mock Interview Masterclass, bundled for full interview readiness.",
    includedOfferingSlugs: ["placement-bootcamp", "mock-interviews"],
    priceCurrent: 17999,
    priceOriginal: 19998,
    savingsLabel: "Save ₹1,999 (10%)",
    displayOrder: 1,
  },
  {
    slug: "consulting-launchpad",
    title: "Consulting Launchpad",
    summary:
      "Pair a real consulting project with case-competition mentorship to build standout experience.",
    includedOfferingSlugs: ["consulting-live-project", "case-comp-mentorship"],
    priceCurrent: 15499,
    priceOriginal: 17498,
    savingsLabel: "Save ₹1,999 (11%)",
    displayOrder: 2,
  },
  {
    slug: "all-rounder-combo",
    title: "All-Rounder Combo",
    summary: "Placement prep, a live project and case mentorship together — the complete MBA edge.",
    includedOfferingSlugs: [
      "placement-bootcamp",
      "consulting-live-project",
      "case-comp-mentorship",
    ],
    priceCurrent: 27999,
    priceOriginal: 32497,
    savingsLabel: "Save ₹4,498 (14%)",
    displayOrder: 3,
  },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function getOffering(slug: string) {
  return OFFERINGS.find((o) => o.slug === slug);
}
export function getCombo(slug: string) {
  return COMBOS.find((c) => c.slug === slug);
}
export function offeringsByCategory(categorySlug: string) {
  return OFFERINGS.filter((o) => o.categorySlug === categorySlug);
}
export function combosContaining(offeringSlug: string) {
  return COMBOS.filter((c) => c.includedOfferingSlugs.includes(offeringSlug));
}
export function offeringCountByCategory(categorySlug: string) {
  return offeringsByCategory(categorySlug).length;
}
