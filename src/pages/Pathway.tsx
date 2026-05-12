import { PageWrapper } from "@/components/layout/page-wrapper";
import { useTriage } from "@/store/triage-context";
import { CheckCircle2, ChevronRight, Settings, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
function LayoutDashboard(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>;
}
export default function Pathway() {
  const { stage, scores, bottlenecks, recs, state } = useTriage();
  const topNames = bottlenecks.slice(0, 3).map(b => b.name);
  const instruments: string[] = [];
  if (topNames.includes("Project definition") || ["L0–L1", "L1", "L1–L2"].includes(stage)) {
    instruments.push("Readiness diagnostic");
  }
  if (["L1–L2", "L2", "L2–L3"].includes(stage)) {
    instruments.push("Learning visit / peer learning", "Partner matching");
  }
  if (["L2–L3", "L3", "L3–L4"].includes(stage)) {
    instruments.push("Concept note clinic");
  }
  if (topNames.includes("Finance / offtake") || stage === "L3–L4") {
    instruments.push("Finance alignment support");
  }
  if (topNames.includes("Standards / quality infrastructure")) {
    instruments.push("Standards and regulatory clinic");
  }
  if (["L3", "L3–L4"].includes(stage) && scores["Overall Readiness"] >= 3.5) {
    instruments.push("Innovation grant screening", "In-country technical mission");
  }
  const uniqueInstruments = Array.from(new Set(instruments)).sort();
  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8 mb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Recommended Support Pathway</h2>
          <p className="text-muted-foreground mt-1">Translate diagnostics into a staged intervention package.</p>
        </div>
        <div className="mb-8 flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Active Focus</span>
          <span className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-sm font-semibold">{state.strategic_focus_area}</span>
          <span className="text-xs text-muted-foreground ml-2">— recommendations below are tailored to this focus area</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div className="bg-background border border-border p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <h3 className="font-bold flex items-center gap-2 mb-4">
                <Settings className="w-5 h-5 text-blue-500" /> Before program
              </h3>
              <ul className="space-y-3">
                {recs.before_program.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-background border border-border p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <h3 className="font-bold flex items-center gap-2 mb-4">
                <ChevronRight className="w-5 h-5 text-emerald-500" /> After program
              </h3>
              <ul className="space-y-3">
                {recs.after_program.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-8">
            <div className="bg-background border border-border p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
              <h3 className="font-bold flex items-center gap-2 mb-4">
                <LayoutDashboard className="w-5 h-5 text-purple-500" /> Program design
              </h3>
              <ul className="space-y-3">
                {recs.program_design.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-background border border-border p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
              <h3 className="font-bold flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-amber-500" /> Escalation trigger
              </h3>
              <ul className="space-y-3">
                {recs.escalation_trigger.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-primary/5 rounded-2xl border border-primary/20 shadow-sm p-6 md:p-8">
        <h2 className="text-lg font-bold mb-4 text-primary">Suggested support instruments</h2>
        <div className="flex flex-wrap gap-2">
          {uniqueInstruments.length > 0 ? (
            uniqueInstruments.map(inst => (
              <span key={inst} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold text-sm shadow-sm">
                {inst}
              </span>
            ))
          ) : (
            <span className="text-muted-foreground text-sm italic">No specific instruments triggered.</span>
          )}
        </div>
      </motion.div>
    </PageWrapper>
  );
}