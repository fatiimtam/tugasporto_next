export default function CircleBar({ value, label }: { value: number; label: string }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="absolute w-25 h-25 -rotate-90">
          <circle cx="50" cy="50" r={r} stroke="#334155" strokeWidth="8" fill="none" />
          <circle
            cx="50" cy="50" r={r} stroke="#ced4da" strokeWidth="8" fill="none"
            strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)}
          />
        </svg>
        <span className="text-white font-semibold">{value}%</span>
      </div>
      <p className="mt-2 text-sm">{label}</p>
    </div>
  );
}
