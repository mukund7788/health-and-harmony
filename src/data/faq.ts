export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: "daily-audits",
    question: "How does the daily Google Sheet audit work?",
    answer:
      "At the close of each day, you log your meals, hydration, and activity in your personalized Google Sheet template. Your assigned doctor reviews your entries, approves daily task clearance, and shares quick feedback via Google Chat so you stay accountable without complicated apps.",
  },
  {
    id: "plan-cost",
    question: "What is the cost of a doctor-supervised diet plan at Health & Harmony?",
    answer:
      "Program fees depend on the clinical pathway and duration—from a Single Sitting Insight or 7 Days Detox to our 90-day 3 Month Foundation or specialized condition plans. Message us on WhatsApp (+91 81417 10180) for a transparent fee breakdown after a brief 5-minute goal check.",
  },
  {
    id: "progno-delivery-areas",
    question: "What are the delivery areas and timings for Progno custom meals?",
    answer:
      "Progno delivers fresh, calorie-counted, doctor-prescribed meals across [CITY] and [SERVICE AREAS] at dedicated breakfast, lunch, and dinner slots aligned with your custom diet chart. Online clinical consultations are available across India.",
  },
  {
    id: "type2-diabetes-diet",
    question: "Can a doctor-supervised diet plan help reverse or manage type 2 diabetes?",
    answer:
      "Structured medical nutrition therapy—focused on glycemic load, fiber timing, protein balance, and daily doctor monitoring—helps many clients significantly improve HbA1c, fasting glucose, and insulin sensitivity. All medication adjustments are coordinated with your treating physician.",
  },
  {
    id: "pcos-diet",
    question: "How does your PCOS and PCOD diet program work?",
    answer:
      "Our PCOS nutrition protocol targets insulin resistance, hormonal balance, and inflammation using low-glycemic whole foods, targeted micronutrients, and strength-aligned routines—paired with lab reviews and daily doctor audits.",
  },
  {
    id: "veg-jain-options",
    question: "Do you offer vegetarian and Jain custom meal options?",
    answer:
      "Yes. Both our personalised diet charts and Progno chef-cooked meal plans are customized to your cultural and dietary preferences, including pure vegetarian, Jain (no onion, no garlic, no root vegetables), and high-protein vegetarian menus.",
  },
  {
    id: "online-vs-in-person",
    question: "Do you offer online consultations as well as in-person visits?",
    answer:
      "Yes. We serve [CITY] and [SERVICE AREAS] with doorstep diagnostic sample collection and Progno meal delivery, while our virtual doctor consultations on Google Meet and daily Google Sheet audits are available to clients across India.",
  },
  {
    id: "doorstep-samples",
    question: "Is doorstep lab sample collection included in your programs?",
    answer:
      "Yes. Single Sitting Insight, Active Sports, Specific Condition Programs, Post-Partum Rehab, and Second Opinions include doorstep lab sample collection so your doctor can evaluate blood biomarkers objectively.",
  },
  {
    id: "progno-standalone",
    question: "How does Progno work with Health & Harmony?",
    answer:
      "Progno is our child company and custom meal facility. Every meal is prepared under strict food hygiene standards to match your exact doctor-prescribed diet chart, eliminating grocery shopping, cooking fatigue, and kitchen cleanup.",
  },
  {
    id: "second-opinions-systems",
    question: "Which medical systems are covered in your online Second Opinions?",
    answer:
      "Our Second Opinions program bridges Allopathy, Ayurveda, Homeopathy, and Dental expertise, and coordinates directly with your family doctor so you receive one clear, unified medical roadmap.",
  },
];
