import { memo } from 'react';

export interface TelemetryRowProps {
  label: string;
  value: string;
  accent?: boolean;
}

/**
 * Telemetry Row per DESIGN.md:
 * 1px solid rgba(255, 255, 255, 0.06) divider, Inter label + right-aligned JetBrains Mono metric.
 */
export const TelemetryRow = memo(function TelemetryRow({
  label,
  value,
  accent = false,
}: TelemetryRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] py-2.5 last:border-b-0">
      <span className="text-xs text-[#94A3B8]">{label}</span>
      <span
        className={`font-mono text-xs font-medium tracking-[0.04em] ${
          accent ? 'text-[#22E5FF]' : 'text-[#E1E2EB]'
        }`}
      >
        {value}
      </span>
    </div>
  );
});

TelemetryRow.displayName = 'TelemetryRow';
