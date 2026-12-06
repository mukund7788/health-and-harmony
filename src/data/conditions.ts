import type { FAQItem } from "./faq";

export interface ConditionPageData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  biomarkers: string[];
  protocolPillars: { heading: string; body: string }[];
  sampleDay: { meal: string; focus: string }[];
  longFormSections: { heading: string; paragraphs: string[] }[];
  faqs: FAQItem[];
  recommendedProgram: string;
}

export const CONDITIONS: ConditionPageData[] = [
  {
    slug: "diabetes-diet-program",
    title: "Diabetes & Prediabetes",
    metaTitle: "Diabetes Diet Program & Meal Delivery in [CITY] | HnH",
    metaDescription:
      "Doctor-supervised diabetes diet program and diabetic meal delivery in [CITY]. Stabilize blood sugar, HbA1c & insulin sensitivity with daily doctor audits.",
    h1: "Doctor-Supervised Diabetes & Prediabetes Diet Program",
    eyebrow: "Medical Nutrition Therapy · Glycemic Control",
    intro:
      "Managing type 2 diabetes or prediabetes requires more than cutting out sugar. Health & Harmony combines pathology-backed metabolic profiling, daily Google Sheet doctor audits, and optional Progno diabetic meal delivery so your blood glucose stays steady without guesswork.",
    biomarkers: [
      "HbA1c (3-month average)",
      "Fasting & Post-Prandial Glucose",
      "Fasting Insulin & HOMA-IR",
      "Lipid Profile & Kidney Markers",
    ],
    protocolPillars: [
      {
        heading: "Glycemic-Load Sequencing",
        body: "We structure fiber, protein, and complex carbohydrate order at every meal to blunt post-meal glucose spikes while keeping energy steady.",
      },
      {
        heading: "Daily Doctor Audit Clearance",
        body: "Every evening your assigned doctor reviews your meal log and glucose readings in Google Sheets and adjusts portions in real time.",
      },
      {
        heading: "Progno Diabetic Meal Delivery",
        body: "In [CITY] & [SERVICE AREAS], Progno cooks and delivers calorie-counted, low-glycemic meals timed to your exact prescription.",
      },
    ],
    sampleDay: [
      { meal: "Morning", focus: "Hydration protocol + soaked seeds & cinnamon-botanical infusion" },
      { meal: "Breakfast", focus: "High-protein savory moong chilla or eggs with fiber-rich greens" },
      { meal: "Lunch (Progno)", focus: "Portion-controlled millet/quinoa, dal or lean protein, and sautéed non-starchy vegetables" },
      { meal: "Dinner (Progno)", focus: "Light, early-evening protein and vegetable bowl for overnight glycemic stability" },
    ],
    longFormSections: [
      {
        heading: "Why Generic Diabetes Charts Fail in Real Life",
        paragraphs: [
          "Most patients handed a generic printed diet sheet struggle within two weeks. Real-world schedules, travel, family meals, and medications create daily variables that a static PDF cannot adapt to. When post-meal blood sugar spikes or evening cravings hit, patients are left guessing whether to skip dinner or change portions.",
          "At Health & Harmony, our clinical nutritionist and physician team treat type 2 diabetes and prediabetes as a dynamic metabolic puzzle. Through our 6-step Healing Horizons pathway—starting with a deep History Session, doorstep lab collection, and a Specialist Roundtable—we map how your body responds to carbohydrates, stress, and sleep.",
        ],
      },
      {
        heading: "Medical Nutrition Therapy Backed by Daily Accountability",
        paragraphs: [
          "Instead of extreme starvation or unsustainable zero-carb fads, our doctor-supervised diet plan calibrates exact macro and micronutrient targets around Indian home-style foods—including pure vegetarian and Jain options. You track your daily meals and readings in a clean Google Sheet, and your doctor personally reviews and clears your day each evening.",
          "If you live in [CITY] or [SERVICE AREAS], you can pair your clinical chart with Progno—our child company's custom meal facility. Progno eliminates grocery fatigue and hidden restaurant oils by delivering calorie-counted, diabetic-friendly meals directly to your doorstep at precise times.",
        ],
      },
      {
        heading: "Coordinating Safely With Your Treating Physician",
        paragraphs: [
          "As nutrition and lifestyle habits improve insulin sensitivity, medication dosages sometimes need careful review. Our doctors coordinate end-to-end with your family physician so any adjustments to oral hypoglycemics or insulin happen safely based on objective lab trends.",
        ],
      },
    ],
    faqs: [
      {
        id: "dm-1",
        question: "Can this diet program help lower HbA1c naturally?",
        answer:
          "Yes. Consistent glycemic-load control, adequate protein, and post-meal movement—monitored daily by our doctors—routinely support meaningful reductions in HbA1c and fasting glucose.",
      },
      {
        id: "dm-2",
        question: "Are vegetarian and Jain diabetic meals available?",
        answer:
          "Yes. Both our personalised diet charts and Progno diabetic meal delivery support pure vegetarian and Jain preferences.",
      },
    ],
    recommendedProgram: "3 Month Foundation",
  },
  {
    slug: "pcos-diet-plan",
    title: "PCOS & PCOD",
    metaTitle: "PCOS & PCOD Diet Plan by Doctors in [CITY] | HnH",
    metaDescription:
      "Doctor-led PCOS & PCOD diet plan in [CITY] and online across India. Balance hormones, insulin resistance & cycles with daily audits and Progno meals.",
    h1: "Doctor-Led PCOS & PCOD Diet Plan for Hormonal Balance",
    eyebrow: "Endocrine & Metabolic Care",
    intro:
      "PCOS and PCOD are driven by interconnected insulin, androgen, and inflammatory signals—not willpower. Our doctors and clinical nutritionists design a sustainable personalised diet plan that restores cycle regularity, energy, and skin/hair health.",
    biomarkers: [
      "Fasting Insulin & OGTT",
      "LH / FSH & Total Testosterone",
      "TSH, Vitamin D & B12",
      "hs-CRP & Lipid Ratios",
    ],
    protocolPillars: [
      {
        heading: "Insulin-Sensitizing Meals",
        body: "Anti-inflammatory, high-fiber, protein-anchored meals that steady blood sugar and reduce androgen surges.",
      },
      {
        heading: "Cycle-Synced Movement",
        body: "Tailored strength and recovery workout suggestions scaled to your energy levels rather than exhausting cardio.",
      },
      {
        heading: "Daily Google Chat & Sheet Support",
        body: "Quick daily doctor check-ins help you navigate cravings, travel, and festive meals without losing momentum.",
      },
    ],
    sampleDay: [
      { meal: "Morning", focus: "Warm water with spearmint/botanical infusion + soaked nuts" },
      { meal: "Breakfast", focus: "Protein-rich besan/paneer or egg scramble with seeded toast" },
      { meal: "Lunch (Progno)", focus: "Balanced low-GI grain, lentil/protein, and cruciferous vegetable sabzi" },
      { meal: "Dinner (Progno)", focus: "Light anti-inflammatory soup & protein bowl 3 hours before sleep" },
    ],
    longFormSections: [
      {
        heading: "Addressing the Root Cause of PCOS Beyond Weight",
        paragraphs: [
          "Many women with PCOS or PCOD are told simply to eat less and exercise more—advice that often worsens cortisol, fatigue, and hormonal imbalance. Whether you are dealing with lean PCOS, stubborn weight gain, irregular cycles, or acne, the underlying driver is usually insulin resistance paired with low-grade inflammation.",
          "Health & Harmony begins with a comprehensive History Session and Vitality Metrics lab evaluation (with doorstep sample collection). Our multidisciplinary Specialist Roundtable reviews your hormone panel, thyroid markers, and micronutrient deficiencies before crafting your Metabolic Profiling & Nutritional Blueprint.",
        ],
      },
      {
        heading: "Sustainable Food Habits Without Deprivation",
        paragraphs: [
          "Your personalised diet plan includes familiar Indian meals, smart snack swaps, and targeted herbal infusions—never crash diets. With daily end-of-day doctor audits in Google Sheets and optional Progno chef-cooked meal delivery in [CITY], staying consistent becomes effortless.",
        ],
      },
    ],
    faqs: [
      {
        id: "pcos-1",
        question: "Do I need to give up dairy or gluten completely for PCOS?",
        answer:
          "Not always. We evaluate your individual gut tolerance, inflammatory markers, and symptoms before making targeted, practical swaps rather than blanket restrictions.",
      },
      {
        id: "pcos-2",
        question: "Is this program available online outside [CITY]?",
        answer:
          "Yes. We offer online consultations on Google Meet and daily Google Sheet audits across India, with Progno meal delivery in [CITY] and [SERVICE AREAS].",
      },
    ],
    recommendedProgram: "3 Month Foundation",
  },
  {
    slug: "weight-loss-program",
    title: "Weight Loss & Obesity",
    metaTitle: "Doctor-Supervised Weight Loss Program in [CITY] | HnH",
    metaDescription:
      "Sustainable weight loss program with doctor supervision, calorie-counted Progno meal delivery in [CITY], and daily Google Sheet audits. Book on WhatsApp.",
    h1: "Doctor-Supervised Weight Loss & Metabolic Reset Program",
    eyebrow: "Clinical Weight Management",
    intro:
      "Lasting fat loss happens when your metabolism, hormones, and daily routine work together. Health & Harmony pairs medical nutrition therapy and daily doctor audits with Progno's calorie-counted, high-protein meal delivery.",
    biomarkers: [
      "Resting Metabolic Rate Estimate",
      "HbA1c, Fasting Insulin & Lipids",
      "Thyroid Panel (TSH, T3, T4)",
      "Vitamin D, B12 & Iron Studies",
    ],
    protocolPillars: [
      {
        heading: "Calorie-Counted Precision",
        body: "Exact energy and protein targets calculated from your biology so you lose fat while preserving lean muscle.",
      },
      {
        heading: "Zero Kitchen Fatigue via Progno",
        body: "Progno delivers portion-controlled, chef-cooked meals on time—eliminating impulse ordering and grocery waste.",
      },
      {
        heading: "Tailored Workout & Audit Loop",
        body: "Custom activity trackers in Google Sheets paired with daily doctor clearance keep your habits compounding.",
      },
    ],
    sampleDay: [
      { meal: "Morning", focus: "Hydration + digestive rest herbal infusion" },
      { meal: "Breakfast", focus: "High-protein, high-satiety breakfast tailored to your workday" },
      { meal: "Lunch (Progno)", focus: "Macro-balanced calorie-counted meal box delivered to home or office" },
      { meal: "Dinner (Progno)", focus: "Light, protein-forward dinner engineered for overnight recovery" },
    ],
    longFormSections: [
      {
        heading: "Why Crash Diets Rebound—and Clinical Nutrition Lasts",
        paragraphs: [
          "Extreme calorie-cutting slows metabolic rate, triggers muscle loss, and leads to inevitable rebound weight gain. At Health & Harmony, our doctors first rule out hidden metabolic roadblocks such as subclinical hypothyroidism, insulin resistance, vitamin deficiencies, or poor sleep.",
          "Using your lab baseline and food preferences, we build a realistic, sustainable diet chart with 3 planned updates over 90 days. Daily evening audits keep you accountable on busy workdays, while Progno's high-protein meal delivery in [CITY] ensures you never skip a meal or reach for unhealthy takeout.",
        ],
      },
      {
        heading: "Built for Busy Schedules",
        paragraphs: [
          "Whether you prefer cooking at home with clear portion guidelines or outsourcing your meals completely to Progno, our system adapts to your lifestyle. You track progress visually in your Google Sheets growth dashboard with direct support from your assigned doctor.",
        ],
      },
    ],
    faqs: [
      {
        id: "wl-1",
        question: "How much weight can I expect to lose safely?",
        answer:
          "Safe, sustainable fat loss typically averages 0.5 to 1 kg per week depending on your starting baseline, metabolic health, and adherence—focused on preserving muscle and energy.",
      },
      {
        id: "wl-2",
        question: "Can I start with a 7-day reset first?",
        answer:
          "Yes. Our 7 Days Detox program is ideal for clearing bloating and sluggishness before transitioning into the 3 Month Foundation.",
      },
    ],
    recommendedProgram: "3 Month Foundation",
  },
  {
    slug: "thyroid-diet-plan",
    title: "Thyroid Care",
    metaTitle: "Thyroid Diet Plan & Clinical Nutrition in [CITY] | HnH",
    metaDescription:
      "Doctor-supervised thyroid diet plan for hypothyroidism and Hashimoto's in [CITY] & online. Support energy, metabolism & gut health with daily audits.",
    h1: "Doctor-Supervised Thyroid Diet Plan & Metabolic Support",
    eyebrow: "Thyroid & Energy Restoration",
    intro:
      "Persistent fatigue, hair fall, and unexplained weight gain often linger even when thyroid medication is started. Our clinical nutritionists and doctors address micronutrient gaps, gut absorption, and metabolic pacing.",
    biomarkers: [
      "TSH, Free T3 & Free T4",
      "Anti-TPO & Anti-Tg Antibodies",
      "Selenium, Zinc, Ferritin & Vitamin D",
      "Fasting Glucose & Lipid Profile",
    ],
    protocolPillars: [
      {
        heading: "Medication-Timed Meal Scheduling",
        body: "Clear spacing between morning thyroid medication, calcium/iron-rich foods, and coffee or tea for optimal absorption.",
      },
      {
        heading: "Thyroid-Key Micronutrients",
        body: "Food-first optimization of selenium, zinc, iodine balance, and B-vitamins to support T4-to-T3 conversion.",
      },
      {
        heading: "Gut & Inflammation Focus",
        body: "Gentle digestive rest protocols and anti-inflammatory meals tailored to autoimmune thyroid patterns.",
      },
    ],
    sampleDay: [
      { meal: "Early Morning", focus: "Thyroid medication window followed by 45-minute wait before tea/food" },
      { meal: "Breakfast", focus: "Selenium-rich Brazil nut / seed mix + warm protein breakfast" },
      { meal: "Lunch (Progno)", focus: "Cooked crucifers, whole grains, and gut-friendly protein" },
      { meal: "Dinner (Progno)", focus: "Early, light warm meal supporting restful sleep" },
    ],
    longFormSections: [
      {
        heading: "Supporting Thyroid Conversion Through Nutrition",
        paragraphs: [
          "Standard thyroid care often stops at prescribing levothyroxine and rechecking TSH once a year. Yet thyroid hormone conversion and cellular energy depend heavily on liver health, gut integrity, iron stores, selenium, and stress management.",
          "Through Health & Harmony's History Session and Vitality Metrics review, we examine your full thyroid panel alongside ferritin, Vitamin D, and metabolic markers. Your custom diet chart is engineered to nourish thyroid pathways while fitting smoothly around your daily medication timing.",
        ],
      },
    ],
    faqs: [
      {
        id: "th-1",
        question: "Do I have to avoid all cruciferous vegetables with hypothyroidism?",
        answer:
          "No. Thoroughly cooking broccoli, cabbage, or cauliflower deactivates goitrogens while preserving their valuable fiber and antioxidants.",
      },
      {
        id: "th-2",
        question: "Do you coordinate with my endocrinologist or family doctor?",
        answer:
          "Yes. Our Specific Condition Programs include end-to-end coordination with your family doctor or specialist.",
      },
    ],
    recommendedProgram: "Specific Condition Programs",
  },
  {
    slug: "fatty-liver-diet",
    title: "Fatty Liver & Gut",
    metaTitle: "Fatty Liver & Gut Health Diet Program in [CITY] | HnH",
    metaDescription:
      "Reverse fatty liver (MASLD/NAFLD) and restore gut health with a doctor-supervised diet plan and Progno clean meal delivery in [CITY].",
    h1: "Clinical Fatty Liver & Gut Health Nutrition Program",
    eyebrow: "Hepatic & Digestive Recovery",
    intro:
      "Non-alcoholic fatty liver (NAFLD/MASLD) and chronic bloating respond remarkably well to targeted medical nutrition therapy. We reduce hepatic fat, calm gut inflammation, and restore metabolic clarity.",
    biomarkers: [
      "Liver Function Test (SGOT, SGPT, GGT)",
      "Triglycerides & HDL/LDL Ratio",
      "Fasting Insulin & HbA1c",
      "Ultrasound Liver Grading Review",
    ],
    protocolPillars: [
      {
        heading: "Fructose & Refined-Oil Elimination",
        body: "Replacing hidden sugars and inflammatory cooking oils with clean, liver-supportive whole foods.",
      },
      {
        heading: "Digestive Rest & Microbiome Support",
        body: "Structured meal timing and prebiotic fiber to reduce bloating, acidity, and sluggishness.",
      },
      {
        heading: "Progno Clean-Kitchen Execution",
        body: "Zero-waste, hygienically prepared meals with strictly controlled oil and portion sizes.",
      },
    ],
    sampleDay: [
      { meal: "Morning", focus: "Warm hydration + digestive-rest herbal infusion" },
      { meal: "Breakfast", focus: "Soluble-fiber oats/millets or savory lentil/egg plate" },
      { meal: "Lunch (Progno)", focus: "Low-oil home-style dal, greens, and controlled complex carbs" },
      { meal: "Dinner (Progno)", focus: "Early light protein & steamed vegetable bowl" },
    ],
    longFormSections: [
      {
        heading: "Reversing Fatty Liver Starts in the Kitchen",
        paragraphs: [
          "There is no magic pill for fatty liver—clinical guidelines consistently show that targeted nutrition, modest fat loss, and eliminating refined fructose are the primary drivers of liver recovery. Combined with gut-rest protocols, most clients notice lighter digestion and better afternoon energy within weeks.",
          "Our doctors review your liver enzymes (SGOT/SGPT), lipid panel, and ultrasound reports, then build a clean, sustainable meal chart monitored daily via Google Sheets.",
        ],
      },
    ],
    faqs: [
      {
        id: "fl-1",
        question: "How long does it take to see improvements in fatty liver markers?",
        answer:
          "With consistent adherence to our 90-day 3 Month Foundation or Specific Condition Program, many clients see measurable improvements in liver enzymes and triglycerides within 8 to 12 weeks.",
      },
    ],
    recommendedProgram: "Specific Condition Programs",
  },
  {
    slug: "sports-nutrition",
    title: "Sports Performance",
    metaTitle: "Sports Nutritionist & Active Meal Delivery in [CITY] | HnH",
    metaDescription:
      "Work with a clinical sports nutritionist & physio team in [CITY] or online. High-protein Progno meals, recovery tracking & performance lab audits.",
    h1: "Clinical Sports Nutrition & Athletic Recovery Program",
    eyebrow: "Performance & Conditioning",
    intro:
      "Designed for athletes, runners, and active individuals who want to fuel peak output, accelerate muscle recovery, and prevent injury—combining doctor + physio consults with high-protein Progno meal delivery.",
    biomarkers: [
      "Ferritin, Iron & Hemoglobin",
      "Vitamin D, Calcium & Magnesium",
      "CK, Inflammation & Hydration Markers",
      "Body Composition & Recovery Load",
    ],
    protocolPillars: [
      {
        heading: "Doctor + Physio Alignment",
        body: "Joint virtual sessions with your assigned doctor and sports physiotherapist tailored to your exact sport.",
      },
      {
        heading: "Periodized Macro & Hydration Fueling",
        body: "Pre-workout, intra-session electrolyte, and post-training protein timing mapped to training intensity.",
      },
      {
        heading: "High-Protein Progno Meal Delivery",
        body: "Macro-accurate, high-protein meals delivered on schedule so you hit recovery targets without cooking.",
      },
    ],
    sampleDay: [
      { meal: "Pre-Training", focus: "Quick-digesting carbohydrate + clean hydration electrolyte mix" },
      { meal: "Post-Training", focus: "High-bioavailability protein + micronutrient recovery meal" },
      { meal: "Lunch (Progno)", focus: "High-protein balanced plate synced to training load" },
      { meal: "Dinner (Progno)", focus: "Anti-inflammatory recovery dinner with magnesium-rich greens" },
    ],
    longFormSections: [
      {
        heading: "Fueling Training Deadlines Without Burnout",
        paragraphs: [
          "Whether you are preparing for a marathon, competitive racquet sports, or strength conditioning, under-fueling and poor electrolyte balance quietly stall progress and trigger soft-tissue injuries. Our Active Sports Program pairs medical diagnostics with sports physiotherapy and precision nutrition.",
          "Daily workout and nutrition tracking inside Google Sheets keeps your training load and recovery synchronized, while Progno's high-protein meal delivery removes meal-prep hours from your week.",
        ],
      },
    ],
    faqs: [
      {
        id: "sp-1",
        question: "Do you work with vegetarian athletes?",
        answer:
          "Yes. We design high-protein vegetarian sports nutrition plans using complete plant and dairy protein combinations, paired with clean hydration mixes.",
      },
    ],
    recommendedProgram: "Active Sports Program",
  },
];

export function getConditionBySlug(slug: string): ConditionPageData | undefined {
  return CONDITIONS.find((c) => c.slug === slug);
}
