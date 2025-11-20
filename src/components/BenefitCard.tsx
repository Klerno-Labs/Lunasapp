export default function BenefitCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white/80 border border-buttercup/20 p-4 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-midnight mb-1">{title}</h3>
      <p className="text-midnight/60 text-sm">{body}</p>
    </div>
  );
}
