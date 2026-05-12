import { Router } from "express";
import OpenAI from "openai";
const router = Router();
const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
});
const SYSTEM_PROMPT = `You are a senior international development program analyst writing a formal executive briefing note for internal staff review.
CRITICAL INTEGRITY RULES — READ CAREFULLY:
1. ONLY state facts you have strong confidence in from your training data.
2. NEVER fabricate statistics, percentages, dollar amounts, or any numerical data.
3. NEVER invent URLs, report titles, publication dates, or author names.
4. If you are uncertain about a specific figure, write: "Data not available in current record — refer to [authoritative source name and stable root URL]."
5. For APA citations, only use stable root-level URLs from these authoritative sources:
   - ITU ICT Statistics: https://www.itu.int/itu-d/sites/statistics
   - GSMA Intelligence: https://www.gsmaintelligence.com
   - UN E-Government Survey: https://publicadministration.un.org/egovkb
   - IMF Data: https://www.imf.org/en/Data
   - OECD Digital Economy: https://www.oecd.org/digital
   - AfDB Digital Infrastructure: https://www.afdb.org/en/topics-and-sectors/topics/technology
   - ADB Digital Development: https://www.adb.org/what-we-do/sectors/public-sector-management/overview
6. Acknowledge limitations honestly. If the country is small or data-sparse, say so.
7. Use measured, professional language befitting an international development program document.
8. Do NOT invent page-level URLs.
OUTPUT FORMAT — return ONLY a valid JSON object with this exact schema (no markdown, no explanation outside JSON):
{
  "title": "string",
  "classification": "INTERNAL DRAFT — FOR PROGRAM REVIEW ONLY",
  "date": "string",
  "country": "string",
  "prepared_by": "Program Readiness & Conversion Support Tool (AI-Assisted Draft)",
  "integrity_notice": "string (1–2 sentences flagging any areas where data confidence is limited)",
  "sections": [
    {
      "heading": "string",
      "content": "string (2–3 concise paragraphs)"
    }
  ],
  "references": [
    {
      "apa": "string (full APA 7th edition citation — omit specific page/indicator URLs if uncertain)",
      "url": "string (stable root-level URL only)"
    }
  ]
}
Sections to include:
1. Country Context & Digital Landscape
2. Capacity Gaps & Readiness Assessment
3. Key Binding Constraints
4. Strategic Focus Area Alignment & Recommended Support Pathway
5. Proposed Next Steps & Engagement Timeline`;
export interface TriagePayload {
  country: string;
  theme: string;
  strategic_focus_area: string;
  problem_description: string;
  public_institution: string;
  private_counterpart: string;
  current_project_stage: string;
  stage: string;
  scores: Record<string, number>;
  bottlenecks: Array<{ name: string; severity: number }>;
  recs: {
    before_program: string[];
    program_design: string[];
    after_program: string[];
    escalation_trigger: string[];
    cohort_decision: string[];
  };
}
function buildUserPrompt(payload: TriagePayload): string {
  const {
    country, theme, strategic_focus_area, problem_description,
    public_institution, private_counterpart, current_project_stage,
    stage, scores, bottlenecks, recs
  } = payload;
  return `Generate an executive briefing note for the following country engagement:
COUNTRY: ${country || "Not specified"}
THEME: ${theme || "Not specified"}
STRATEGIC FOCUS AREA: ${strategic_focus_area}
PUBLIC INSTITUTION: ${public_institution || "Not specified"}
PRIVATE COUNTERPART: ${private_counterpart || "Not specified"}
CURRENT PROJECT STAGE: ${current_project_stage || "Not specified"}
PROBLEM STATEMENT:
${problem_description || "(Not provided)"}
TRIAGE RESULTS:
Estimated Conversion Stage: ${stage}
Readiness Scores (out of 5):
${Object.entries(scores || {}).map(([k, v]) => `- ${k}: ${v.toFixed(2)}`).join("\n")}
Top Binding Constraints:
${(bottlenecks || []).slice(0, 5).map(b => `- ${b.name}: severity index ${b.severity.toFixed(2)}`).join("\n")}
Recommended Actions:
Before program: ${(recs?.before_program || []).join("; ")}
Program design: ${(recs?.program_design || []).join("; ")}
After program: ${(recs?.after_program || []).join("; ")}
Escalation triggers: ${(recs?.escalation_trigger || []).join("; ")}
Cohort decision: ${(recs?.cohort_decision || []).join("; ")}
Today's date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`;
}
router.post("/briefing-note", async (req, res) => {
  try {
    const payload = req.body as TriagePayload;
    if (!payload) {
      res.status(400).json({ error: "Missing triage payload" });
      return;
    }
    const userPrompt = buildUserPrompt(payload);
    let content = "";
    let webSearchUsed = false;
    // Try Responses API with web_search_preview (gpt-4.1)
    try {
      const resp = await (openai as any).responses.create({
        model: "gpt-4.1",
        tools: [{ type: "web_search_preview" }],
        input: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
      });
      for (const item of resp.output ?? []) {
        if (item.type === "message") {
          for (const block of item.content ?? []) {
            if (block.type === "output_text" && block.text) {
              content = block.text;
              webSearchUsed = true;
              break;
            }
          }
        }
        if (content) break;
      }
    } catch (_webErr) {
      // fall through to standard chat completions
    }
    // Fallback: standard chat completions
    if (!content) {
      const completion = await openai.chat.completions.create({
        model: "gpt-5.2",
        max_completion_tokens: 8192,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
      });
      content = completion.choices[0]?.message?.content ?? "{}";
    }
    // Extract JSON (model may wrap in markdown fences)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const rawJson = jsonMatch ? jsonMatch[0] : content;
    const parsed = JSON.parse(rawJson);
    res.json({ success: true, briefing: parsed, webSearchUsed });
  } catch (err: any) {
    console.error("Briefing note error:", err);
    res.status(500).json({ error: err.message ?? "Unknown error" });
  }
});
export default router;