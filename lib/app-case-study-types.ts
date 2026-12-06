import type {
  EngineeringDecision,
  ProjectArchitecture,
  ProjectWalkthrough,
} from "@/lib/portfolio-types";

// The full case-study write-up for a live app on the Project Hub, shown on
// /apps/[slug] in the same layout as the /projects case studies. Every
// statement comes from the app's own public repository (README and code).
export type AppCaseStudy = {
  // Short "at a glance" stack, in the order shown.
  stack: string[];
  // "The system": what the app is, in a paragraph or two.
  system: string[];
  // Extra verified facts for the glance strip (e.g. Team, Event, Role).
  glance?: { label: string; value: string }[];
  walkthrough?: ProjectWalkthrough;
  architecture?: ProjectArchitecture;
  // At most three are rendered.
  decisions?: EngineeringDecision[];
  // Development and testing evidence (results, tests).
  evidence?: { heading: string; body: string[]; items?: string[] };
  limits?: string[];
};
