import { PageWrapper } from "@/components/layout/page-wrapper";
import { useTriage, THEMES, PROJECT_STAGES, FOLLOW_UP_HISTORY, SUPPORT_OPTIONS, PUBLIC_ROLES, PRIVATE_ROLES, STRATEGIC_FOCUS_AREAS } from "@/store/triage-context";
import { motion } from "framer-motion";
export default function Intake() {
  const { state, updateField } = useTriage();
  const toggleSupport = (option: string) => {
    const curr = state.desired_support;
    if (curr.includes(option)) {
      updateField("desired_support", curr.filter((o) => o !== option));
    } else {
      updateField("desired_support", [...curr, option]);
    }
  };
  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">Country Team Intake</h2>
          <p className="text-muted-foreground mt-1">Capture the country team, problem, and desired support before applying readiness logic.</p>
        </div>
        {/* Strategic Focus Area */}
        <div className="mb-8 p-5 rounded-2xl border-2 border-primary/20 bg-primary/5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Strategic Focus Area</span>
            <span className="text-xs text-muted-foreground">— select the primary focus of this engagement</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {STRATEGIC_FOCUS_AREAS.map((focusArea) => {
              const isSelected = state.strategic_focus_area === focusArea;
              return (
                <button
                  key={focusArea}
                  type="button"
                  onClick={() => updateField("strategic_focus_area", focusArea)}
                  className={`text-left p-4 rounded-xl border-2 font-medium text-sm transition-all ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  {focusArea}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            This selection does not change the readiness score. It tailors the recommended pathway, export summary, and briefing note to the engagement context.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-8">
          {/* Left Col */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Country</label>
              <input type="text" value={state.country} onChange={(e) => updateField("country", e.target.value)} placeholder="e.g. Kenya" className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Public institution</label>
              <input type="text" value={state.public_institution} onChange={(e) => updateField("public_institution", e.target.value)} placeholder="e.g. Ministry of ICT" className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Public participant role</label>
              <select value={state.public_participant_role} onChange={(e) => updateField("public_participant_role", e.target.value)} className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                {PUBLIC_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Public participant 90-day goal</label>
              <textarea value={state.public_90_day_goal} onChange={(e) => updateField("public_90_day_goal", e.target.value)} placeholder="What should the public institution achieve within 90 days after the program?" className="w-full p-3 rounded-xl border border-border bg-background h-28 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" />
            </div>
          </div>
          {/* Right Col */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Theme</label>
              <select value={state.theme} onChange={(e) => updateField("theme", e.target.value)} className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                {THEMES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Private counterpart / project driver</label>
              <input type="text" value={state.private_counterpart} onChange={(e) => updateField("private_counterpart", e.target.value)} placeholder="e.g. local platform provider" className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Private participant role</label>
              <select value={state.private_participant_role} onChange={(e) => updateField("private_participant_role", e.target.value)} className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                {PRIVATE_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Private participant 90-day goal</label>
              <textarea value={state.private_90_day_goal} onChange={(e) => updateField("private_90_day_goal", e.target.value)} placeholder="What should the private actor achieve within 90 days after the program?" className="w-full p-3 rounded-xl border border-border bg-background h-28 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" />
            </div>
          </div>
        </div>
        <div className="space-y-6 border-t border-border pt-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Policy / implementation problem description</label>
            <textarea value={state.problem_description} onChange={(e) => updateField("problem_description", e.target.value)} placeholder="Describe the specific bottleneck or challenge..." className="w-full p-3 rounded-xl border border-border bg-background h-32 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Target population / end user</label>
              <input type="text" value={state.target_population} onChange={(e) => updateField("target_population", e.target.value)} placeholder="e.g. rural households, MSMEs" className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Current project stage</label>
              <select value={state.current_project_stage} onChange={(e) => updateField("current_project_stage", e.target.value)} className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                {PROJECT_STAGES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-3">Desired support from the program</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {SUPPORT_OPTIONS.map(opt => {
                const isSelected = state.desired_support.includes(opt);
                return (
                  <label key={opt} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${isSelected ? 'border-primary bg-primary/5' : 'border-border bg-background hover:bg-secondary/50'}`}>
                    <input type="checkbox" checked={isSelected} onChange={() => toggleSupport(opt)} className="mt-0.5 accent-primary w-4 h-4" />
                    <span className={`text-sm ${isSelected ? 'font-medium text-primary' : 'text-foreground/80'}`}>{opt}</span>
                  </label>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Prior post-program follow-up history</label>
              <select value={state.prior_follow_up_history} onChange={(e) => updateField("prior_follow_up_history", e.target.value)} className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                {FOLLOW_UP_HISTORY.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Additional notes</label>
              <textarea value={state.notes} onChange={(e) => updateField("notes", e.target.value)} placeholder="Political economy constraints, etc." className="w-full p-3 rounded-xl border border-border bg-background h-24 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" />
            </div>
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}