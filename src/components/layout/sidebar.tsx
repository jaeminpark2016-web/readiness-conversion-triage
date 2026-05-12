import { Link, useLocation } from "wouter";
import { LayoutDashboard, FileText, Activity, LineChart, Map, Users, Download, Menu, Globe, ShieldCheck, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useState } from "react";
import { useMode } from "@/store/mode-context";
function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
const ALL_NAV_ITEMS = [
  { href: "/",           label: "Overview",               icon: LayoutDashboard, staffOnly: true  },
  { href: "/intake",     label: "1. Country Team Intake",  icon: FileText,        staffOnly: false },
  { href: "/diagnostic", label: "2. Readiness Diagnostic", icon: Activity,        staffOnly: false },
  { href: "/conversion", label: "3. Conversion Analysis",  icon: LineChart,       staffOnly: true  },
  { href: "/pathway",    label: "4. Support Pathway",  icon: Map,             staffOnly: true  },
  { href: "/cohort",     label: "5. Cohort & Escalation",  icon: Users,           staffOnly: true  },
  { href: "/export",     label: "6. Export Summary",       icon: Download,        staffOnly: true  },
];
function ModeToggle() {
  const { mode, setMode } = useMode();
  return (
    <div className="p-4 border-b border-sidebar-border">
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">View Mode</p>
      <div className="flex rounded-lg overflow-hidden border border-border text-xs font-semibold">
        <button onClick={() => setMode("country")} className={cn("flex-1 flex items-center justify-center gap-1.5 py-2 px-2 transition-all", mode === "country" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted")}>
          <Globe className="w-3.5 h-3.5" /> Country
        </button>
        <button onClick={() => setMode("staff")} className={cn("flex-1 flex items-center justify-center gap-1.5 py-2 px-2 transition-all", mode === "staff" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted")}>
          <ShieldCheck className="w-3.5 h-3.5" /> Program Staff
        </button>
      </div>
    </div>
  );
}
function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const [location] = useLocation();
  const { mode } = useMode();
  const visibleItems = ALL_NAV_ITEMS.filter(item => !item.staffOnly || mode === "staff");
  return (
    <nav className="flex-1 py-4 px-3 space-y-1">
      {visibleItems.map(item => {
        const isActive = location === item.href;
        return (
          <Link key={item.href} href={item.href} onClick={onNavigate}
            className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              isActive ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground")}>
            <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground")} />
            {item.label}
          </Link>
        );
      })}
      {mode === "country" && (
        <p className="px-3 pt-4 text-[10px] text-muted-foreground leading-relaxed">
          Additional pages are available to Program Staff. Switch to Staff view to access them.
        </p>
      )}
    </nav>
  );
}
function SidebarHeader() {
  return (
    <div className="p-6 border-b border-sidebar-border">
      <div className="flex items-center gap-2 font-bold text-xl text-sidebar-foreground">
        <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
          <Activity className="w-5 h-5" />
        </div>
        Readiness Triage
      </div>
    </div>
  );
}
function SidebarFooter() {
  return (
    <div className="p-5 border-t border-sidebar-border text-xs text-muted-foreground">
      <p>100% Client-Side Engine</p>
      <p className="mt-0.5">No data leaves your browser.</p>
    </div>
  );
}
export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      {/* Desktop */}
      <aside className="w-64 flex-shrink-0 bg-sidebar border-r border-sidebar-border hidden md:flex flex-col h-screen sticky top-0 overflow-y-auto custom-scrollbar">
        <SidebarHeader /><ModeToggle /><NavLinks /><SidebarFooter />
      </aside>
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-sidebar border-b border-sidebar-border shadow-md">
        <div className="flex items-center gap-2 font-bold text-base text-sidebar-foreground">
          <div className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </div>
          Readiness Triage
        </div>
        <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors" aria-label="Open menu">
          <Menu className="w-5 h-5 text-sidebar-foreground" />
        </button>
      </div>
      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative w-72 max-w-[85vw] bg-sidebar flex flex-col h-full shadow-2xl animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-sidebar-border">
              <div className="flex items-center gap-2 font-bold text-xl text-sidebar-foreground">
                <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                Readiness Triage
              </div>
              <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-sidebar-accent transition-colors">
                <X className="w-4 h-4 text-sidebar-foreground" />
              </button>
            </div>
            <ModeToggle />
            <NavLinks onNavigate={() => setMobileOpen(false)} />
            <SidebarFooter />
          </div>
        </div>
      )}
    </>
  );
}