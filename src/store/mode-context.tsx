import React, { createContext, useContext, useState } from "react";
export type Mode = "country" | "staff";
type ModeContextType = { mode: Mode; setMode: (m: Mode) => void };
const ModeContext = createContext<ModeContextType | undefined>(undefined);
export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("country");
  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
}
export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within ModeProvider");
  return ctx;
}