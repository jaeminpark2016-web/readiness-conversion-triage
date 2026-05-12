import React, { createContext, useContext, useState, useMemo } from "react";
export const THEMES = [
  "Digital government",
  "AI readiness",
  "Broadband / data infrastructure",
  "Digital economy",
  "Climate technology",
  "Urban services",
  "Energy infrastructure governance",
];
export const PROJECT_STAGES = [
  "No defined project yet",
  "Problem identified, no clear solution",
  "Use case defined, no partner alignment",
  "Partner engagement underway",
  "Concept note / pilot idea under development",
  "Finance / implementation preparation",
];
export const FOLLOW_UP_HISTORY = [
  "No prior follow-up track record",
  "Prior participation with limited follow-up",
  "Prior participation with some post-program action",
  "Prior participation with concept development or pilot progression",
];
export const SUPPORT_OPTIONS = [
  "Readiness diagnostic",
  "Learning visit / peer learning",
  "Concept note clinic",
  "Innovation grant screening",
  "Partner matching",
  "Finance alignment support",
  "Standards and regulatory clinic",
  "In-country technical mission",
];
export const STRATEGIC_FOCUS_AREAS = [
  "Digital & Data Systems",
  "Public Service Delivery",
  "Innovation, Market & Ecosystem Development",
];
export const PUBLIC_ROLES = [
  "Policy / regulation",
  "Implementation agency",
  "SOE / utility",
  "Standards / certification body",
  "Other public institution",
];
export const PRIVATE_ROLES = [
  "Project developer / implementer",
  "Technology provider",
  "Industry association",
  "Investor / financier",
  "Other private actor",
];
export type TriageState = {
  country: string;
  theme: string;
  public_institution: string;
  private_counterpart: string;
  problem_description: string;
  target_population: string;
  desired_support: string[];
  current_project_stage: string;
  clarity_of_questions: number;
  implementation_goal_defined: number;
  public_private_alignment: number;
  institutional_capacity: number;
  digital_readiness: number;
  coordination: number;
  finance_access: number;
  standards_readiness: number;
  regulatory_readiness: number;
  technical_provider_ecosystem: number;
  donor_mdb_access: number;
  leadership_support: number;
  staffing_time: number;
  procurement_feasibility: number;
  existing_use_case_defined: number;
  counterpart_identified: number;
  demand_offtake_clarity: number;
  pilot_site_or_entry_point: number;
  public_participant_role: string;
  private_participant_role: string;
  public_90_day_goal: string;
  private_90_day_goal: string;
  prior_follow_up_history: string;
  notes: string;
  strategic_focus_area: string;
};
const initialState: TriageState = {
  country: "",
  theme: "Digital government",
  public_institution: "",
  private_counterpart: "",
  problem_description: "",
  target_population: "",
  desired_support: [],
  current_project_stage: "No defined project yet",
  clarity_of_questions: 3,
  implementation_goal_defined: 3,
  public_private_alignment: 3,
  institutional_capacity: 3,
  digital_readiness: 3,
  coordination: 3,
  finance_access: 3,
  standards_readiness: 3,
  regulatory_readiness: 3,
  technical_provider_ecosystem: 3,
  donor_mdb_access: 3,
  leadership_support: 3,
  staffing_time: 3,
  procurement_feasibility: 3,
  existing_use_case_defined: 3,
  counterpart_identified: 3,
  demand_offtake_clarity: 3,
  pilot_site_or_entry_point: 3,
  public_participant_role: "Policy / regulation",
  private_participant_role: "Project developer / implementer",
  public_90_day_goal: "",
  private_90_day_goal: "",
  prior_follow_up_history: "No prior follow-up track record",
  notes: "",
  strategic_focus_area: "Digital & Data Systems",
};
export type ComputedScores = {
  "Institutional Readiness": number;
  "Project Readiness": number;
  "Ecosystem Readiness": number;
  "Participant Readiness": number;
  "Overall Readiness": number;
};
export type Bottleneck = { name: string; severity: number };
export type Recommendations = {
  before_program: string[];
  program_design: string[];
  after_program: string[];
  escalation_trigger: string[];
  cohort_decision: string[];
};
type TriageContextType = {
  state: TriageState;
  updateField: <K extends keyof TriageState>(key: K, value: TriageState[K]) => void;
  scores: ComputedScores;
  stage: string;
  stageNote: string;
  bottlenecks: Bottleneck[];
  recs: Recommendations;
};
const TriageContext = createContext<TriageContextType | undefined>(undefined);
export function TriageProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<TriageState>(initialState);
  const updateField = <K extends keyof TriageState>(key: K, value: TriageState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };
  const scores = useMemo(() => {
    const institutional =
      state.institutional_capacity * 0.22 +
      state.coordination * 0.18 +
      state.leadership_support * 0.18 +
      state.staffing_time * 0.16 +
      state.procurement_feasibility * 0.14 +
      state.public_private_alignment * 0.12;
    const project =
      state.implementation_goal_defined * 0.18 +
      state.clarity_of_questions * 0.12 +
      state.existing_use_case_defined * 0.2 +
      state.counterpart_identified * 0.18 +
      state.pilot_site_or_entry_point * 0.16 +
      state.demand_offtake_clarity * 0.16;
    const ecosystem =
      state.digital_readiness * 0.2 +
      state.finance_access * 0.2 +
      state.standards_readiness * 0.2 +
      state.regulatory_readiness * 0.16 +
      state.technical_provider_ecosystem * 0.12 +
      state.donor_mdb_access * 0.12;
    const prior_score =
      state.prior_follow_up_history === "Prior participation with concept development or pilot progression" ? 4
      : state.prior_follow_up_history === "Prior participation with some post-program action" ? 3
      : state.prior_follow_up_history === "Prior participation with limited follow-up" ? 2
      : 1;
    const participant =
      state.clarity_of_questions * 0.2 +
      state.implementation_goal_defined * 0.22 +
      state.public_private_alignment * 0.28 +
      prior_score * 0.15 +
      state.leadership_support * 0.15;
    const overall = institutional * 0.3 + project * 0.28 + ecosystem * 0.24 + participant * 0.18;
    return {
      "Institutional Readiness": Number(institutional.toFixed(2)),
      "Project Readiness": Number(project.toFixed(2)),
      "Ecosystem Readiness": Number(ecosystem.toFixed(2)),
      "Participant Readiness": Number(participant.toFixed(2)),
      "Overall Readiness": Number(overall.toFixed(2)),
    };
  }, [state]);
  const [stage, stageNote] = useMemo(() => {
    const o = scores["Overall Readiness"];
    const p = scores["Project Readiness"];
    const pa = scores["Participant Readiness"];
    const e = scores["Ecosystem Readiness"];
    const i = scores["Institutional Readiness"];
    if (o < 2.1) return ["L0–L1", "Internal diffusion is the most likely outcome unless readiness gaps are addressed before and after the program."];
    if (o < 2.8) return ["L1", "Early follow-up is likely, but progression beyond internal diffusion may stall."];
    if (o < 3.4) {
      if (p >= 3.2 && pa >= 3.2) return ["L2", "External engagement is plausible if partner matching and targeted support are provided."];
      return ["L1–L2", "Some external engagement may occur, but conversion risk remains high."];
    }
    if (o < 4.0) {
      if (e >= 3.2 && p >= 3.5) return ["L3", "Concept development is plausible within one program cycle if bottlenecks are actively managed."];
      return ["L2–L3", "Strong candidate for concept development, but enabling conditions remain binding."];
    }
    if (e >= 3.8 && i >= 3.8) return ["L3–L4", "Candidate may be ready for finance alignment support or pilot structuring."];
    return ["L3", "Concept development is the most likely near-term outcome."];
  }, [scores]);
  const bottlenecks = useMemo(() => {
    const bn = [
      { name: "Finance / offtake", severity: 6 - (state.finance_access + state.demand_offtake_clarity + state.donor_mdb_access) / 3 },
      { name: "Standards / quality infrastructure", severity: 6 - (state.standards_readiness + state.regulatory_readiness) / 2 },
      { name: "Institutional coordination", severity: 6 - (state.coordination + state.institutional_capacity + state.procurement_feasibility) / 3 },
      { name: "Public–private misalignment", severity: 6 - (state.public_private_alignment + state.counterpart_identified) / 2 },
      { name: "Technical ecosystem", severity: 6 - (state.digital_readiness + state.technical_provider_ecosystem) / 2 },
      { name: "Project definition", severity: 6 - (state.implementation_goal_defined + state.existing_use_case_defined + state.pilot_site_or_entry_point) / 3 },
      { name: "Participant absorptive readiness", severity: 6 - (state.clarity_of_questions + state.leadership_support + state.staffing_time) / 3 },
    ];
    return bn.sort((a, b) => b.severity - a.severity);
  }, [state]);
  const recs = useMemo(() => {
    const topNames = bottlenecks.slice(0, 3).map((b) => b.name);
    const before: string[] = ["Require a joint public–private readiness statement with a 90-day action goal."];
    const design: string[] = ["Frame the event as a progression step in a broader implementation pathway, not as a standalone learning activity."];
    const after: string[] = [
      "Weeks 2–4: Action Planning Clinic to convert observations into a country-specific roadmap.",
      "Months 2–3: Concept Note Checkpoint with partner matching and technical feedback.",
    ];
    const escalation: string[] = [];
    const cohort: string[] = [];
    if (topNames.includes("Public–private misalignment")) before.push("Run a pre-visit alignment call to clarify roles between the public enabler and private driver.");
    if (topNames.includes("Project definition")) before.push("Ask the country team to submit 2–3 concrete questions they want answered and a draft implementation use case.");
    if (topNames.includes("Participant absorptive readiness")) before.push("Screen for internal mandate, staffing availability, and leadership backing before confirming participation.");
    if (topNames.includes("Standards / quality infrastructure")) design.push("Include standards bodies, certification institutions, or regulatory agencies as core participants.");
    if (topNames.includes("Finance / offtake")) design.push("Integrate a finance and offtake structuring module with simple concept-note and de-risking templates.");
    if (topNames.includes("Institutional coordination")) design.push("Design a country-team track that includes cross-ministry coordination checkpoints and implementation ownership mapping.");
    if (topNames.includes("Technical ecosystem")) design.push("Match the team with a technical partner or platform provider early in the program cycle.");
    const focusArea = state.strategic_focus_area;
    if (focusArea === "Digital & Data Systems") {
      design.push("Anchor program content around data governance, interoperability, connectivity, and platform integration readiness.");
      after.push("Months 3–6: Support the team in mapping data assets, system ownership, interoperability gaps, and practical steps for digital system integration.");
      if (scores["Overall Readiness"] >= 3.0) escalation.push("If a data governance, connectivity, or system integration gap is identified, escalate to a targeted digital systems advisory pathway with relevant technical partners.");
    } else if (focusArea === "Public Service Delivery") {
      design.push("Structure program content around service delivery process mapping, user journey analysis, institutional ownership, and frontline implementation readiness.");
      after.push("Months 3–6: Support development of a public service delivery roadmap, including workflow redesign, beneficiary access considerations, and implementation ownership mapping.");
      if (scores["Overall Readiness"] >= 3.0) escalation.push("If a public service delivery pilot or reform entry point is identified, escalate to a targeted service delivery advisory pathway with relevant implementation partners.");
    } else if (focusArea === "Innovation, Market & Ecosystem Development") {
      design.push("Integrate ecosystem mapping, partner matching, market demand, offtake, and pilot pipeline development into the program design.");
      after.push("Months 3–6: Link the team to ecosystem-building support, private-sector engagement, finance-readiness review, and scale-up pathway development.");
      if (scores["Overall Readiness"] >= 3.0) escalation.push("If an innovation, market, or ecosystem development use case is identified, escalate to partner matching, pilot structuring, and finance-readiness support.");
    }
    if (scores["Overall Readiness"] >= 2.8) after.push("Months 4–6: Finance and Enabling Conditions Clinic with MDB, blended finance, and standards expertise.");
    else after.push("Months 4–6: Repeat readiness support before advancing to finance-facing engagement.");
    if (state.prior_follow_up_history === "Prior participation with concept development or pilot progression") {
      after.push("Place the team into an advanced cohort with milestone-based follow-up rather than a generic learning stream.");
    }
    if (["L2", "L2–L3", "L3", "L3–L4"].includes(stage)) escalation.push("If a concept note is drafted and a counterpart is identified, trigger a targeted mission involving technical providers, standards actors, and financing partners.");
    if (stage === "L3–L4") escalation.push("Consider linking the team directly to innovation grant review or pilot structuring support.");
    else escalation.push("Use milestone-triggered escalation only after the team demonstrates evidence of follow-up action.");
    const o = scores["Overall Readiness"];
    if (o < 2.4) cohort.push("Basic track only. Recommend a readiness-focused intervention before advanced opportunities.");
    else if (o < 3.4) cohort.push("Standard track. Suitable for learning plus tightly structured post-program conversion support.");
    else if (o < 4.1) cohort.push("Priority track. Candidate for re-invitation to a subsequent technical or concept-development event.");
    else cohort.push("Advanced implementers track. Candidate for special sessions, direct partner engagement, and repeated cohort participation.");
    cohort.push("Track the team at 3 and 6 months to determine whether re-invitation or advanced-stage support is warranted.");
    return { before_program: before, program_design: design, after_program: after, escalation_trigger: escalation, cohort_decision: cohort };
  }, [state, bottlenecks, scores, stage]);
  return (
    <TriageContext.Provider value={{ state, updateField, scores, stage, stageNote, bottlenecks, recs }}>
      {children}
    </TriageContext.Provider>
  );
}
export function useTriage() {
  const context = useContext(TriageContext);
  if (context === undefined) throw new Error("useTriage must be used within a TriageProvider");
  return context;
}