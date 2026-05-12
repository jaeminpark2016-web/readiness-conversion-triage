import { PageWrapper } from "@/components/layout/page-wrapper";
import { useTriage } from "@/store/triage-context";
import { Users, Info, GitMerge } from "lucide-react";
import { motion } from "framer-motion";
export default function Cohort() {
  const { scores, recs } = useTriage();
  const overall = scores["Overall Readiness"];
  const getTrackBadge = () => {
    if (overall < 2.4) return { label: "Basic readiness track", class: "bg-red-100 text-red-800 border-red-200", desc: "This team should not be over-exposed to advanced programming before core readiness gaps are addressed." };
    if (overall < 3.4) return { label: "Standard conversion track", class: "bg-amber-100 text-amber-800 border-amber-200", desc: "The team is suitable for learning plus tightly structured post-program follow-up." };
    if (overall < 4.1) return { label: "Priority progression track", class: "bg-emerald-100 text-emerald-800 border-emerald-200", desc: "The team is a strong candidate for a staged concept-development pathway and targeted follow-up." };
    return { label: "Advanced implementers track", class: "bg-blue-100 text-blue-800 border-blue-200", desc: "The team can be considered for advanced sessions, direct missions, and repeated cohort participation." };
  };
  const track = getTrackBadge();
  const milestones = [
    { name: "L1 to L2 transition", action: "Trigger a follow-up check to confirm whether external engagement actually occurred." },
    { name: "Partner identified + concept note drafted", action: "Escalate to technical partner engagement, concept note refinement, and standards/finance discussions." },
    { name: "TA request submitted or pilot site identified", action: "Consider targeted in-country mission and inclusion in advanced implementers sessions." },
    { name: "Finance-facing dialogue initiated", action: "Link to innovation grant or pilot support review where appropriate." },
  ];
  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8 mb-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">Cohort Decision & Escalation Logic</h2>
          <p className="text-muted-foreground mt-1">Use readiness and conversion logic to determine re-invitation, advanced-track eligibility, and milestone-triggered engagement.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-background border border-border rounded-xl p-6 shadow-sm">
              <h3 className="font-bold flex items-center gap-2 mb-4 text-foreground">
                <Users className="w-5 h-5 text-primary" /> Cohort decision
              </h3>
              <ul className="space-y-3">
                {recs.cohort_decision.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-background border border-border rounded-xl p-6 shadow-sm">
              <h3 className="font-bold flex items-center gap-2 mb-4 text-foreground">
                <Info className="w-5 h-5 text-primary" /> Practical interpretation
              </h3>
              <span className={`inline-block px-3 py-1 text-xs font-bold rounded-md border mb-3 ${track.class}`}>
                {track.label}
              </span>
              <p className="text-sm text-foreground/80 leading-relaxed">{track.desc}</p>
            </div>
          </div>
          <div className="bg-background border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 mb-6 text-foreground">
              <GitMerge className="w-5 h-5 text-primary" /> Milestone-triggered escalation logic
            </h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              {milestones.map((m, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-primary bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10" />
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
                    <h4 className="font-bold text-sm mb-1 text-primary">{m.name}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{m.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}