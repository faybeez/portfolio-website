interface SectionNumberProps { number: string; label: string; }

export function SectionNumber({ number, label }: SectionNumberProps) {
  return (
    <div className="flex items-center gap-3 text-ink-400">
      <span className="label-mono">{number}</span>
      <span className="h-px w-8 bg-ink/20" />
      <span className="label-mono">{label}</span>
    </div>
  );
}
