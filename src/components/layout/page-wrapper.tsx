import React from "react";
import { Sidebar } from "./sidebar";
import { Hero } from "./hero";
export function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 pt-[52px] md:pt-0">
        <Hero />
        <main className="flex-1 p-6 md:p-8 overflow-x-hidden max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}