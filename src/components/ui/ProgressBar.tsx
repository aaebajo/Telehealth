import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  showLabel?: boolean;
}

export default function ProgressBar({ value, className, showLabel }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full", className)}>
      <div className="h-1.5 w-full bg-sage-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${clamped}%`,
            background: "linear-gradient(90deg, #2e704c, #3bcc7a)",
            boxShadow: "0 0 8px rgba(59,204,122,0.5)",
          }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-sage-500 mt-1 text-right">{clamped}%</p>
      )}
    </div>
  );
}
