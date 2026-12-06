export interface JourneyStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const HEALING_HORIZONS_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "Enlistment",
    subtitle: "Onboarding & Portal Access",
    description:
      "Formal registration, regulatory consent, secure communication setup, and issuance of your dedicated client credentials.",
    highlights: [
      "Official registration & compliance consent",
      "Protected direct communication channels",
      "Client credentials & audit tool access",
    ],
  },
  {
    step: "02",
    title: "History Session",
    subtitle: "Medical & Lifestyle Baseline",
    description:
      "A comprehensive clinical dialogue that goes beyond immediate complaints to map your past medical history and daily patterns.",
    highlights: [
      "Past & present medical background review",
      "Lifestyle, sleep & stress pattern mapping",
      "Uncovers hidden health patterns early",
    ],
  },
  {
    step: "03",
    title: "Vitality Metrics & Diagnostics",
    subtitle: "Biomarker Decoding",
    description:
      "Rigorous evaluation of lab work and clinical data to establish an objective physiological baseline without guesswork.",
    highlights: [
      "Doorstep sample collection available",
      "Comprehensive pathology & lab review",
      "Actionable biological signal mapping",
    ],
  },
  {
    step: "04",
    title: "Specialist Roundtable",
    subtitle: "Multidisciplinary Alignment",
    description:
      "Our clinical team reviews your complete history, reports, and vitality metrics together with you to align on one unified strategy.",
    highlights: [
      "Team-led multidisciplinary case review",
      "Direct Q&A with your assigned specialists",
      "Synchronized medical path forward",
    ],
  },
  {
    step: "05",
    title: "Metabolic Profiling & Blueprint",
    subtitle: "Precision Nutrition Engineering",
    description:
      "We calculate your exact energy demands and macro/micro nutrient targets, blending clinical needs with your food preferences.",
    highlights: [
      "Exact metabolic & energy calculations",
      "Doctor & nutritionist-aligned diet chart",
      "Tailored to your tastes & daily routine",
    ],
  },
  {
    step: "06",
    title: "Delivery",
    subtitle: "Ready-to-Execute Protocol",
    description:
      "Official handover of your customized nutrition roadmap, portion guidelines, and daily audit schedule for lasting results.",
    highlights: [
      "Clear daily portion & timing guidelines",
      "Optional Progno kitchen meal sync",
      "Transition into daily doctor audits",
    ],
  },
];

export interface WorkspaceTool {
  name: string;
  role: string;
  detail: string;
}

export const WORKSPACE_ECOSYSTEM: WorkspaceTool[] = [
  {
    name: "Google Sheets",
    role: "Daily Audits & Growth Dashboard",
    detail:
      "Structured meal audit templates, specialized workout trackers, and visual progress dashboards.",
  },
  {
    name: "Google Chat",
    role: "Daily Doctor Check-ins",
    detail:
      "Quick daily communication with your assigned doctor for immediate guidance and doubt solving.",
  },
  {
    name: "Google Meet",
    role: "Virtual Consultations",
    detail:
      "Dedicated 1-on-1 video sessions for history mapping, specialist roundtables, and follow-ups.",
  },
  {
    name: "Google Drive & Gmail",
    role: "Secure Records & Official Notices",
    detail:
      "Encrypted preservation of your lab reports, meal charts, and official clinical updates.",
  },
];
