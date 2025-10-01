export default function TechSkillBar({ name, value }: { name: string; value: number }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm mb-1">
        <span>{name}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded h-2 overflow-hidden">
        <div className="h-2 bg-gray-300 rounded" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
