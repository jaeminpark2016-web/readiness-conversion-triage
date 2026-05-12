import { PageWrapper } from "@/components/layout/page-wrapper";
import { useTriage } from "@/store/triage-context";
import { Download, FileText, Table, Sparkles, Loader2, AlertCircle, ChevronDown, ChevronUp, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface BriefingSection { heading: string; content: string; }
interface BriefingReference { apa: string; url: string; }
interface BriefingNote {
  title: string; classification: string; date: string; country: string;
  prepared_by: string; integrity_notice: string;
  sections: BriefingSection[]; references: BriefingReference[];
}

export default function Export() {
  const { state, scores, stage, stageNote, bottlenecks, recs } = useTriage();
  const [briefing, setBriefing] = useState<BriefingNote | null>(null);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [webSearchUsed, setWebSearchUsed] = useState(false);
  const [rawOpen, setRawOpen] = useState(false);

  const buildRawText = () => {
    const lines = [
      "Implementation Readiness & Conversion Triage — Raw Summary",
      `Generated: ${new Date().toISOString()}`,
      "",
      "A. COUNTRY TEAM PROFILE",
      `Country: ${state.country || "(Not specified)"}`,
      `Theme: ${state.theme}`,
      `Public institution: ${state.public_institution || "(Not specified)"}`,
      `Private counterpart: ${state.private_counterpart || "(Not specified)"}`,
      `Strategic Focus Area: ${state.strategic_focus_area}`,
      `Current project stage: ${state.current_project_stage}`,
      "",
      "B. PROBLEM STATEMENT",
      state.problem_description || "(No description provided)",
      "",
      "C. READINESS SCORES",
      ...Object.entries(scores).map(([k, v]) => `- ${k}: ${v.toFixed(2)} / 5`),
      "",
      `D. ESTIMATED CONVERSION STAGE: ${stage}`,
      stageNote,
      "",
      "E. TOP BOTTLENECKS",
      ...bottlenecks.slice(0, 5).map(b => `- ${b.name}: severity index ${b.severity.toFixed(2)}`),
      "",
      "F. RECOMMENDED SUPPORT PATHWAY",
    ];
    [
      { label: "Before program", items: recs.before_program },
      { label: "Program design", items: recs.program_design },
      { label: "After program", items: recs.after_program },
      { label: "Escalation trigger", items: recs.escalation_trigger },
      { label: "Cohort decision", items: recs.cohort_decision },
    ].forEach(section => {
      lines.push("", section.label.toUpperCase());
      section.items.forEach(item => lines.push(`- ${item}`));
    });
    return lines.join("\n");
  };

  const downloadText = (filename: string, text: string, type = "text/plain") => {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const buildCsv = () => {
    const rows = [
      ["Field", "Value"],
      ["Country", state.country || "Not specified"],
      ["Theme", state.theme],
      ["Strategic Focus Area", state.strategic_focus_area],
      ["Estimated Conversion Stage", stage],
      ...Object.entries(scores).map(([k, v]) => [k, v.toFixed(2)]),
      ...bottlenecks.slice(0, 5).map((b) => [`Bottleneck: ${b.name}`, b.severity.toFixed(2)]),
    ];
    return rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  };

  const generateBriefing = async () => {
    setGenerating(true);
    setError(null);
    try {
      const response = await fetch("/api/briefing-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state, scores, stage, bottlenecks, recs, ...state }),
      });
      if (!response.ok) throw new Error(`Briefing API failed with status ${response.status}`);
      const data = await response.json();
      if (!data.success) throw new Error(data.error || "Briefing generation failed");
      setBriefing(data.briefing);
      setWebSearchUsed(Boolean(data.webSearchUsed));
    } catch (err: any) {
      setError(err.message || "Unknown error while generating briefing note");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8 mb-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">Export Summary</h2>
          <p className="text-muted-foreground mt-1">Export the structured triage record, readiness scores, and AI-assisted briefing note.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button onClick={() => downloadText("readiness-triage-summary.txt", buildRawText())} className="flex items-start gap-4 p-5 rounded-xl border border-border bg-background hover:bg-secondary/50 transition-all text-left">
            <FileText className="w-6 h-6 text-primary flex-shrink-0" />
            <div><div className="font-bold">Download raw summary</div><div className="text-sm text-muted-foreground mt-1">Plain-text country team and readiness record.</div></div>
          </button>
          <button onClick={() => downloadText("readiness-triage-scores.csv", buildCsv(), "text/csv")} className="flex items-start gap-4 p-5 rounded-xl border border-border bg-background hover:bg-secondary/50 transition-all text-left">
            <Table className="w-6 h-6 text-primary flex-shrink-0" />
            <div><div className="font-bold">Download CSV</div><div className="text-sm text-muted-foreground mt-1">Scores and bottlenecks in spreadsheet format.</div></div>
          </button>
          <button onClick={generateBriefing} disabled={generating} className="flex items-start gap-4 p-5 rounded-xl border border-primary/30 bg-primary/5 hover:bg-primary/10 transition-all text-left disabled:opacity-60">
            {generating ? <Loader2 className="w-6 h-6 text-primary flex-shrink-0 animate-spin" /> : <Sparkles className="w-6 h-6 text-primary flex-shrink-0" />}
            <div><div className="font-bold text-primary">Generate AI briefing</div><div className="text-sm text-muted-foreground mt-1">Draft a program-style internal briefing note.</div></div>
          </button>
        </div>
      </motion.div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-8 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-0.5" />
          <div><div className="font-bold">Briefing generation failed</div><div className="text-sm mt-1">{error}</div></div>
        </div>
      )}

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8 mb-8">
        <button onClick={() => setRawOpen(!rawOpen)} className="w-full flex items-center justify-between text-left">
          <div>
            <h3 className="text-xl font-bold">Raw structured summary</h3>
            <p className="text-sm text-muted-foreground mt-1">Review the current export text before downloading.</p>
          </div>
          {rawOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        <AnimatePresence>
          {rawOpen && (
            <motion.pre initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-6 overflow-auto custom-scrollbar bg-secondary/40 border border-border rounded-xl p-4 text-xs leading-relaxed whitespace-pre-wrap">
              {buildRawText()}
            </motion.pre>
          )}
        </AnimatePresence>
      </motion.div>

      {briefing && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-bold tracking-widest text-primary uppercase mb-2">{briefing.classification}</div>
              <h2 className="text-2xl font-bold text-foreground">{briefing.title}</h2>
              <p className="text-sm text-muted-foreground mt-1">{briefing.country} • {briefing.date}</p>
              {webSearchUsed && <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1"><Globe className="w-3 h-3" /> Web search tool was used by the API.</p>}
            </div>
            <button onClick={() => downloadText("readiness-ai-briefing-note.json", JSON.stringify(briefing, null, 2), "application/json")} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm shadow-sm">
              <Download className="w-4 h-4" /> Download JSON
            </button>
          </div>
          <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-4 mb-6 text-sm">
            {briefing.integrity_notice}
          </div>
          <div className="space-y-6">
            {briefing.sections.map((section, i) => (
              <section key={i} className="border-b border-border pb-5 last:border-b-0">
                <h3 className="font-bold text-lg mb-2">{section.heading}</h3>
                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">{section.content}</p>
              </section>
            ))}
          </div>
          {briefing.references.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border">
              <h3 className="font-bold mb-3">References</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {briefing.references.map((ref, i) => <li key={i}>{ref.apa} <span className="font-mono">{ref.url}</span></li>)}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </PageWrapper>
  );
}
