import React from "react";
interface TriageSliderProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  description?: string;
}
export function TriageSlider({ label, value, onChange, description }: TriageSliderProps) {
  return (
    <div className="mb-6 bg-white p-4 rounded-xl border border-border shadow-sm">
      <div className="flex justify-between items-center mb-2">
        <label className="font-semibold text-foreground text-sm">{label}</label>
        <span className="inline-block bg-primary/10 text-primary font-bold px-3 py-1 rounded-full text-xs">
          {value} / 5
        </span>
      </div>
      {description && <p className="text-xs text-muted-foreground mb-4">{description}</p>}
      <div className="flex items-center gap-4">
        <span className="text-xs font-medium text-muted-foreground">Low (1)</span>
        <input
          type="range"
          min="1"
          max="5"
          step="1"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="flex-1 h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <span className="text-xs font-medium text-muted-foreground">High (5)</span>
      </div>
    </div>
  );
}