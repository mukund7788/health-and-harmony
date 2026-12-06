export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  readTime: string;
  category: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedConditionSlug: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-daily-doctor-audits-improve-diet-adherence",
    title: "Why Daily Doctor Audits Beat Printed Diet Charts Every Time",
    metaDescription:
      "Learn why 80% of static diet charts fail by week two and how Health & Harmony's daily Google Sheet doctor audit keeps your nutrition on track.",
    publishedAt: "2026-12-01",
    readTime: "5 min read",
    category: "Clinical Nutrition",
    excerpt:
      "Most patients know what healthy eating looks like—the real gap is daily course correction when work, travel, or cravings get in the way.",
    sections: [
      {
        heading: "The Week-Two Drop-Off Problem",
        paragraphs: [
          "Almost everyone has received a printed diet chart at some point. For the first four days, motivation is high. By week two, an unexpected late meeting, a family dinner, or afternoon fatigue disrupts the plan—and with no feedback loop until the next monthly appointment, old habits quietly return.",
          "In medical nutrition therapy, consistency matters far more than perfection. A single off-plan meal does not derail metabolic progress; going three weeks without clinical adjustment does.",
        ],
      },
      {
        heading: "How the End-of-Day Google Sheet Audit Works",
        paragraphs: [
          "At Health & Harmony, every client receives a structured Google Sheet tailored to their meal chart and activity targets. At the close of each day, your assigned doctor reviews your log, approves daily task clearance, and leaves quick, practical notes in Google Chat.",
          "If a lunch was skipped or blood sugar ran high after dinner, your doctor adjusts the very next day's portions—turning nutrition into a calm, guided habit rather than guesswork.",
        ],
      },
    ],
    relatedConditionSlug: "weight-loss-program",
  },
  {
    slug: "indian-diabetic-meal-plan-glycemic-load",
    title: "Indian Diabetic Diet Plan: Managing Glycemic Load Without Giving Up Home Food",
    metaDescription:
      "A doctor's guide to lowering post-meal blood sugar spikes on an Indian vegetarian or non-vegetarian diet using fiber sequencing and Progno meals.",
    publishedAt: "2026-11-28",
    readTime: "6 min read",
    category: "Diabetes Care",
    excerpt:
      "You do not need bland salads to steady HbA1c. Meal order, dal-to-grain ratios, and evening timing make the biggest difference.",
    sections: [
      {
        heading: "Meal Sequencing: Fiber First, Protein Second, Carbs Last",
        paragraphs: [
          "One of the simplest clinical nutrition shifts for type 2 diabetes and prediabetes is changing the order in which you eat the exact same plate. Starting lunch with a crisp non-starchy vegetable salad and dal or paneer before eating roti or rice slows gastric emptying and flattens the post-prandial glucose curve.",
          "At Health & Harmony, our doctors pair this sequencing with objective blood glucose logs in your daily audit sheet so you can see the difference in your own readings.",
        ],
      },
      {
        heading: "Portion Precision With Progno Diabetic Meal Delivery",
        paragraphs: [
          "Guessing oil quantities and carbohydrate portions at home or in restaurants is where most diabetic plans slip. Progno prepares calorie-counted, low-glycemic Indian meals synced directly to your doctor-prescribed chart.",
        ],
      },
    ],
    relatedConditionSlug: "diabetes-diet-program",
  },
  {
    slug: "pcos-insulin-resistance-breakfast-ideas",
    title: "Best High-Protein Indian Breakfasts for PCOS and Insulin Resistance",
    metaDescription:
      "Why sweet or carb-heavy breakfasts worsen PCOS fatigue and cravings—and 4 doctor-approved, high-protein Indian swaps to balance hormones.",
    publishedAt: "2026-11-24",
    readTime: "5 min read",
    category: "PCOS & Hormones",
    excerpt:
      "Starting your morning with 20–25g of clean protein stabilizes insulin, reduces mid-afternoon sugar cravings, and supports steady energy.",
    sections: [
      {
        heading: "Why Morning Sugar Spikes Drive PCOS Symptoms",
        paragraphs: [
          "In PCOS and PCOD, morning cortisol naturally makes cells slightly more insulin-resistant. Eating a refined-carb breakfast like sweetened cereal, white toast, or plain poha without protein triggers a sharp glucose spike followed by an energy crash two hours later.",
          "Anchoring breakfast with savory moong dal chilla with paneer, besan-spinach omelette, or soaked chia and Greek yogurt/hung curd keeps insulin calm for hours.",
        ],
      },
    ],
    relatedConditionSlug: "pcos-diet-plan",
  },
  {
    slug: "thyroid-medication-food-timing-guide",
    title: "Hypothyroidism Diet Guide: Timing Your Morning Thyroid Pill, Tea & Micronutrients",
    metaDescription:
      "Are coffee, calcium, or iron blocking your thyroid medication? A clinical nutritionist's checklist for energy, selenium, and gut absorption.",
    publishedAt: "2026-11-20",
    readTime: "4 min read",
    category: "Thyroid Health",
    excerpt:
      "Even the right levothyroxine dose cannot work properly if morning chai, iron supplements, or high-calcium meals interfere with absorption.",
    sections: [
      {
        heading: "The 45-to-60 Minute Morning Window",
        paragraphs: [
          "Thyroid hormone tablets require an empty stomach and clean water to absorb predictably. Drinking milk tea or coffee within 20 minutes of your pill can significantly reduce absorption, leaving TSH elevated and fatigue unresolved.",
          "Our clinical nutritionists also evaluate ferritin, Vitamin D, selenium, and zinc from your diagnostic panel so thyroid hormone conversion works smoothly all day.",
        ],
      },
    ],
    relatedConditionSlug: "thyroid-diet-plan",
  },
  {
    slug: "fatty-liver-reversal-diet-checklist",
    title: "Can Fatty Liver Be Reversed With Diet? A Doctor's 90-Day Checklist",
    metaDescription:
      "Evidence-based nutrition steps to reduce liver fat (NAFLD/MASLD), lower triglycerides, and support digestive rest in 90 days.",
    publishedAt: "2026-11-15",
    readTime: "5 min read",
    category: "Liver & Gut",
    excerpt:
      "Removing liquid fructose, cutting hidden cooking oils, and adding structured digestive rest can measurably improve SGOT and SGPT in 12 weeks.",
    sections: [
      {
        heading: "Three High-Impact Changes for Liver Recovery",
        paragraphs: [
          "First, eliminate sweetened beverages, fruit juices, and late-night desserts—fructose is processed directly by the liver into triglycerides. Second, switch to measured, minimal cold-pressed oils. Third, give your digestive tract an overnight 12-hour rest window.",
          "Pairing our 3 Month Foundation or 7 Days Detox with Progno clean meals takes the guesswork out of daily liver-friendly cooking.",
        ],
      },
    ],
    relatedConditionSlug: "fatty-liver-diet",
  },
  {
    slug: "when-to-seek-a-multi-system-second-opinion",
    title: "When Should You Get a Multi-System Second Opinion Online?",
    metaDescription:
      "Confused by conflicting medical advice? Learn how combining Allopathy, Ayurveda, Homeopathy, and Dental reviews brings clarity.",
    publishedAt: "2026-11-10",
    readTime: "4 min read",
    category: "Second Opinions",
    excerpt:
      "Many minds focused on one truth reveal what a single glance misses—especially when chronic symptoms span multiple body systems.",
    sections: [
      {
        heading: "Why One Lens Sometimes Misses the Whole Picture",
        paragraphs: [
          "Chronic fatigue, recurring gut inflammation, or stubborn metabolic issues often sit at the intersection of lifestyle, dental/oral health, endocrine balance, and prior medications. Seeing four separate specialists who never speak to each other leaves the patient connecting the dots alone.",
          "Health & Harmony's Second Opinions pathway brings Allopathy, Ayurveda, Homeopathy, and Dental perspectives into one coordinated review—and communicates directly with your family doctor.",
        ],
      },
    ],
    relatedConditionSlug: "diabetes-diet-program",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
