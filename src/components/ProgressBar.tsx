interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const pct = (current / total) * 100;

  return (
    <div className="flex flex-col items-end gap-1">
      <span className="text-xs font-semibold text-gray-400 tabular-nums">
        {Math.min(current + 1, total)} / {total}
      </span>
      <div className="w-24 h-1.5 bg-purple-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-pink-400 to-purple-400
            rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
