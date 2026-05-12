import { PageWrapper } from "@/components/layout/page-wrapper";
import { useTriage } from "@/store/triage-context";
import { TriageSlider } from "@/components/ui/slider-custom";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { motion } from "framer-motion";
export default function Diagnostic() {
  const { state, updateField, scores } = useTriage();
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Institutional", "Project", "Ecosystem", "Participant / Pairing"];
  const chartData = Object.entries(scores).map(([name, score]) => ({
    name: name.replace(" Readiness", ""),
    score
  }));
  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8 mb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Readiness Diagnostic</h2>
          <p className="text-muted-foreground mt-1">Rate readiness across institutional, project, ecosystem, and participant dimensions.</p>
        </div>
        <div className="flex overflow-x-auto space-x-2 border-b border-border mb-6 custom-scrollbar pb-2">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2 text-sm font-semibold rounded-t-lg whitespace-nowrap transition-colors ${
                activeTab === i
                  ? 'bg-primary/10 text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-2">
          {activeTab === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8">
              <div className="space-y-2">
                <TriageSlider label="Institutional capacity" value={state.institutional_capacity} onChange={(v) => updateField("institutional_capacity", v)} />
                <TriageSlider label="Interagency coordination" value={state.coordination} onChange={(v) => updateField("coordination", v)} />
                <TriageSlider label="Leadership support" value={state.leadership_support} onChange={(v) => updateField("leadership_support", v)} />
              </div>
              <div className="space-y-2">
                <TriageSlider label="Dedicated staffing / time" value={state.staffing_time} onChange={(v) => updateField("staffing_time", v)} />
                <TriageSlider label="Procurement / legal feasibility" value={state.procurement_feasibility} onChange={(v) => updateField("procurement_feasibility", v)} />
              </div>
            </motion.div>
          )}
          {activeTab === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8">
              <div className="space-y-2">
                <TriageSlider label="Clarity of implementation goal" value={state.implementation_goal_defined} onChange={(v) => updateField("implementation_goal_defined", v)} />
                <TriageSlider label="Use case / project idea defined" value={state.existing_use_case_defined} onChange={(v) => updateField("existing_use_case_defined", v)} />
                <TriageSlider label="Relevant counterpart identified" value={state.counterpart_identified} onChange={(v) => updateField("counterpart_identified", v)} />
              </div>
              <div className="space-y-2">
                <TriageSlider label="Demand / offtake clarity" value={state.demand_offtake_clarity} onChange={(v) => updateField("demand_offtake_clarity", v)} />
                <TriageSlider label="Pilot site or entry point identified" value={state.pilot_site_or_entry_point} onChange={(v) => updateField("pilot_site_or_entry_point", v)} />
              </div>
            </motion.div>
          )}
          {activeTab === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8">
              <div className="space-y-2">
                <TriageSlider label="Digital infrastructure readiness" value={state.digital_readiness} onChange={(v) => updateField("digital_readiness", v)} />
                <TriageSlider label="Access to finance / de-risking" value={state.finance_access} onChange={(v) => updateField("finance_access", v)} />
                <TriageSlider label="Standards / certification readiness" value={state.standards_readiness} onChange={(v) => updateField("standards_readiness", v)} />
              </div>
              <div className="space-y-2">
                <TriageSlider label="Regulatory readiness" value={state.regulatory_readiness} onChange={(v) => updateField("regulatory_readiness", v)} />
                <TriageSlider label="Technical provider ecosystem" value={state.technical_provider_ecosystem} onChange={(v) => updateField("technical_provider_ecosystem", v)} />
                <TriageSlider label="Access to donors / MDBs" value={state.donor_mdb_access} onChange={(v) => updateField("donor_mdb_access", v)} />
              </div>
            </motion.div>
          )}
          {activeTab === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-1 lg:col-span-2 max-w-2xl">
              <p className="text-sm text-primary font-medium mb-6 bg-primary/5 p-4 rounded-xl border border-primary/20">Use this tab to assess whether the country team is coming as a coordinated pair or as disconnected actors.</p>
              <TriageSlider label="Clarity of questions for the program" value={state.clarity_of_questions} onChange={(v) => updateField("clarity_of_questions", v)} />
              <TriageSlider label="Public–private alignment" value={state.public_private_alignment} onChange={(v) => updateField("public_private_alignment", v)} />
            </motion.div>
          )}
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8">
        <h2 className="text-xl font-bold mb-6">Composite readiness scores</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 5]} hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--foreground))', fontSize: 12, fontWeight: 500 }} width={100} />
                <Tooltip cursor={{ fill: 'hsl(var(--secondary))' }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === "Overall" ? "hsl(var(--primary))" : "hsl(var(--primary) / 0.6)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="overflow-hidden rounded-xl border border-border bg-background">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/50 text-muted-foreground uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-6 py-4 font-bold">Dimension</th>
                  <th className="px-6 py-4 font-bold text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {Object.entries(scores).map(([name, score]) => (
                  <tr key={name} className={name === "Overall Readiness" ? "bg-primary/5 font-bold" : ""}>
                    <td className="px-6 py-4 text-foreground">{name}</td>
                    <td className="px-6 py-4 text-right text-primary font-mono">{score.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}