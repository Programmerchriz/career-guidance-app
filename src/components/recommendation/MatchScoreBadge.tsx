interface MatchScoreBadgeProps {
  score: number;
}

export default function MatchScoreBadge({ score }: MatchScoreBadgeProps) {
  const percentage = Math.min(100, Math.max(0, Math.round(score * 100)));

  return (
    <div
      className="flex size-16 shrink-0 flex-col items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary"
      aria-label={`${percentage}% career match`}
    >
      <span className="font-heading text-lg font-semibold leading-none">
        {percentage}%
      </span>

      <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-wide">
        Match
      </span>
    </div>
  );
}
