import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { TriageProvider } from "@/store/triage-context";
import { ModeProvider, useMode } from "@/store/mode-context";
import Overview from "@/pages/Overview";
import Intake from "@/pages/Intake";
import Diagnostic from "@/pages/Diagnostic";
import Conversion from "@/pages/Conversion";
import Pathway from "@/pages/Pathway";
import Cohort from "@/pages/Cohort";
import Export from "@/pages/Export";
const queryClient = new QueryClient();
function StaffRoute({ component: Component }: { component: React.ComponentType }) {
  const { mode } = useMode();
  if (mode !== "staff") return <Redirect to="/intake" />;
  return <Component />;
}
function Router() {
  const { mode } = useMode();
  return (
    <Switch>
      <Route path="/">{mode === "staff" ? <Overview /> : <Redirect to="/intake" />}</Route>
      <Route path="/intake" component={Intake} />
      <Route path="/diagnostic" component={Diagnostic} />
      <Route path="/conversion"><StaffRoute component={Conversion} /></Route>
      <Route path="/pathway"><StaffRoute component={Pathway} /></Route>
      <Route path="/cohort"><StaffRoute component={Cohort} /></Route>
      <Route path="/export"><StaffRoute component={Export} /></Route>
      <Route component={NotFound} />
    </Switch>
  );
}
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ModeProvider>
        <TriageProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </TriageProvider>
      </ModeProvider>
    </QueryClientProvider>
  );
}
export default App;