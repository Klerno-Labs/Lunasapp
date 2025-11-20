import Link from "next/link";

const heroImagePrompt = `
Wide, soft 3D illustration of a friendly glowing sun above a small cartoon planet classroom,
kids of different ages exploring floating islands for math, reading, science, art, PE, music, and history.
Soft rounded shapes, buttercup glow, orange gelatin, and baby pink as main colors.
No weapons, no combat, just playful learning, whimsical clouds, and gentle sparkles.
`;

export default function Hero() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.2fr,1fr] items-center">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-buttercup/20 to-gelatin/20 border border-buttercup/30 px-4 py-1 text-xs font-semibold text-midnight shadow-md shadow-buttercup/20">
          🌞 Premium kids world · Ages 3-13
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight text-midnight">
          A sunshine-bright{" "}
          <span className="bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            learning world
          </span>{" "}
          they'll ask to play.
        </h1>
        <p className="text-base text-midnight/70 max-w-2xl">
          BrightWorld 3D wraps math, reading, science, art, PE, music, and history into one cozy,
          low-stress game. Kid-safe, no combat, no ads—just joyful quests powered by an AI guide.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/auth/signup"
            className="rounded-2xl bg-gradient-to-r from-buttercup via-babypink to-gelatin px-7 py-3 text-base font-semibold text-midnight shadow-lg shadow-buttercup/40 hover:shadow-gelatin/50 hover:scale-105 transition-all"
          >
            Start free world
          </Link>
          <div className="flex flex-col text-sm text-midnight/60">
            <span>✔ Free core subjects</span>
            <span>✔ Sun Pass for advanced quests</span>
          </div>
        </div>
        <div className="grid gap-3 text-sm md:grid-cols-3">
          <FeaturePill title="Built for homeschool">One login for all subjects, ages 3-13.</FeaturePill>
          <FeaturePill title="Game-first design">Quests, streaks, and cozy rewards.</FeaturePill>
          <FeaturePill title="Safe & gentle">No combat, no chat, no ads—ever.</FeaturePill>
        </div>
      </div>
      <div className="relative rounded-3xl bg-gradient-to-br from-buttercup/40 via-babypink/40 to-gelatin/40 p-[2px] shadow-2xl shadow-buttercup/30">
        <div className="h-full w-full rounded-3xl bg-white/80 backdrop-blur-sm flex items-center justify-center p-8">
          <img src="https://placehold.co/600x400/FFC300/FFF" alt="placeholder image" />
        </div>
      </div>
    </section>
  );
}

function FeaturePill({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white/70 border border-babypink/20 p-3 shadow-sm">
      <p className="text-xs font-semibold text-midnight">{title}</p>
      <p className="text-[0.85rem] text-midnight/60 mt-1">{children}</p>
    </div>
  );
}
