import { PageWrapper } from "@/components/layout/page-wrapper";
import { useTriage } from "@/store/triage-context";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { motion } from "framer-motion";
export default function Conversion() {
  const { stage, stageNote, bottlenecks } = useTriage();
  const explanations: Record<string, string> = {
    "Finance / offtake": "Teams may show strong interest but stall because they cannot test demand assumptions or access de-risking pathways.",
    "Standards / quality infrastructure": "Even technically motivated teams may not progress if certification, testing, or regulatory readiness is weak.",
    "Institutional coordination": "Internal diffusion often fails to convert into action when no cross-agency ownership exists.",
    "Public–private misalignment": "Private actors may move faster, while public actors remain constrained by mandate, procurement, or regulatory processes.",
    "Technical ecosystem": "The absence of a provider or implementation ecosystem limits practical follow-through.",
    "Project definition": "Generic interest is not enough; a concrete use case and entry point are usually required for conversion.",
    "Participant absorptive readiness": "Poorly prepared participants may attend but fail to translate learning into program-relevant action.",
  };
  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8 mb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Conversion Analysis</h2>
          <p className="text-muted-foreground mt-1">Estimate likely conversion stage and diagnose the most binding progression bottlenecks.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="bg-primary p-6 rounded-xl text-primary-foreground shadow-sm">
              <div className="text-sm font-medium uppercase tracking-wider text-primary-foreground/70 mb-2">Estimated conversion stage</div>
              <div className="text-4xl font-extrabold mb-4">{stage}</div>
              <div className="text-sm leading-relaxed bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                {stageNote}
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="font-bold text-lg mb-2">Analytical interpretation</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              This estimate is not a prediction of success. It is a structured reading of whether the country team is likely to remain at internal diffusion, move into external engagement, or progress toward concept development and finance alignment if the program provides the right form of support.
            </p>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8">
        <h2 className="text-xl font-bold mb-6">Top bottlenecks</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bottlenecks.slice().reverse()} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 6]} hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} hide />
                <Tooltip cursor={{ fill: 'hsl(var(--secondary))' }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '12px' }} />
                <Bar dataKey="severity" radius={[0, 4, 4, 0]} barSize={24}>
                  {bottlenecks.slice().reverse().map((entry, index) => {
                    const fill = entry.severity >= 2.6 ? "#ef4444" : entry.severity >= 2.0 ? "#f59e0b" : "#10b981";
                    return <Cell key={`cell-${index}`} fill={fill} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="overflow-hidden rounded-xl border border-border bg-background">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/50 text-muted-foreground uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-6 py-4 font-bold">Constraint</th>
                  <th className="px-6 py-4 font-bold text-right">Severity Index</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bottlenecks.map((b) => (
                  <tr key={b.name}>
                    <td className="px-6 py-3 text-foreground font-medium">{b.name}</td>
                    <td className="px-6 py-3 text-right">
                      <span className={`px-2 py-1 rounded font-mono text-xs ${
                        b.severity >= 2.6 ? "bg-red-100 text-red-700" : b.severity >= 2.0 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {b.severity.toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <h3 className="text-lg font-bold mb-4 border-t border-border pt-8">Why these bottlenecks matter</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bottlenecks.slice(0, 5).map(b => (
            <div key={b.name} className="bg-secondary/30 p-4 rounded-xl border border-border/50">
              <h4 className="font-bold text-foreground mb-1">{b.name}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{explanations[b.name]}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </PageWrapper>
  );
}