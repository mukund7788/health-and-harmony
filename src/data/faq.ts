export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: "daily-audits",
    question: "How do the daily doctor audits work?",
    answer:
      "At the close of each day, your assigned doctor reviews your logged meals and tasks in your dedicated Google Sheet, approves your daily clearance, and shares quick feedback via Google Chat so you never drift off track.",
  },
  {
    id: "progno-standalone",
    question: "How does Progno work with Health & Harmony?",
    answer:
      "Progno is our child company and custom meal facility. Every meal is cooked under strict hygiene standards to match your exact doctor-prescribed diet chart and delivered on schedule—saving you grocery runs, cooking time, and kitchen cleanup.",
  },
  {
    id: "doorstep-samples",
    question: "Is doorstep lab sample collection included?",
    answer:
      "Yes. Programs including Single Sitting Insight, Active Sports, Specific Condition Programs, Post-Partum Rehab, and Second Opinions include doorstep sample collection for diagnostic lab reviews.",
  },
  {
    id: "pricing",
    question: "How is program pricing structured?",
    answer:
      "Because every clinical pathway is tailored to your medical history, diagnostics, and duration (from 7-day resets to 90-day foundations), pricing is shared after a brief inquiry on WhatsApp or during enlistment.",
  },
  {
    id: "second-opinions-systems",
    question: "Which medical systems are covered in Second Opinions?",
    answer:
      "Our Second Opinions program bridges four perspectives—Allopathy, Ayurveda, Homeopathy, and Dental—and coordinates directly with your family doctors to give you a unified, clear path forward.",
  },
];
