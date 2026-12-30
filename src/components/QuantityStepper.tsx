import { Minus, Plus } from "lucide-react";
export function QuantityStepper({
  value,
  onChange,
  compact = false,
}: {
  value: number;
  onChange: (v: number) => void;
  compact?: boolean;
}) {
  return (
    <div className={`stepper ${compact ? "compact" : ""}`}>
      <button
        aria-label="Decrease quantity"
        disabled={value <= 0}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={12} />
      </button>
      <span>{value}</span>
      <button
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        <Plus size={12} />
      </button>
    </div>
  );
}
