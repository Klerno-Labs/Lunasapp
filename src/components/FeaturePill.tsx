export default function FeaturePill({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white/70 border border-babypink/20 p-3 shadow-sm">
      <p className="text-xs font-semibold text-midnight">{title}</p>
      <p className="text-[0.85rem] text-midnight/60 mt-1">{children}</p>
    </div>
  );
}
