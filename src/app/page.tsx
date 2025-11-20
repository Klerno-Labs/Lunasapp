import Link from "next/link";

const heroImagePrompt = `
Wide, soft 3D illustration of a friendly glowing sun above a small cartoon planet classroom,
kids of different ages exploring floating islands for math, reading, science, art, PE, music, and history.
Soft rounded shapes, buttercup glow, orange gelatin, and baby pink as main colors.
No weapons, no combat, just playful learning, whimsical clouds, and gentle sparkles.
`;

export default function HomePage() {
  return (
    <main className="space-y-12">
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
            <div className="space-y-3 text-center">
              <p className="text-midnight font-semibold text-lg">Hero illustration placeholder</p>
              <p className="text-midnight/60 text-sm">Use this prompt in your image tool:</p>
              <p className="text-xs text-left text-midnight/50 max-h-48 overflow-y-auto">{heroImagePrompt}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-midnight">Seven subjects, one bright universe</h2>
        <p className="text-midnight/70 max-w-2xl">
          Jump between math quests, story adventures, science labs, art studios, PE playfields,
          music stages, and history trails—guided by the same friendly AI teacher.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: "🧮", title: "Math Quests", body: "Number puzzles, counting games, logic challenges." },
            { icon: "📚", title: "Reading Realms", body: "Sight words, stories, and comprehension journeys." },
            { icon: "🔬", title: "Science Lab", body: "Hands-on experiments and curious 'why' prompts." },
            { icon: "🎨", title: "Art Studio", body: "Shapes, colors, and expressive, no-wrong-answers art." },
            { icon: "🤸‍♂️", title: "PE Playfield", body: "Rhythm, timing, and movement mini-games—no combat." },
            { icon: "🎵", title: "Music Stage", body: "Beat tapping, pattern play, and musical discovery." },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white/60 border border-buttercup/20 p-4 backdrop-blur-sm shadow-md hover:shadow-lg hover:border-buttercup/40 transition-all"
            >
              <div className="text-2xl mb-2">{card.icon}</div>
              <h3 className="font-semibold text-midnight">{card.title}</h3>
              <p className="text-midnight/60 text-sm mt-1">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6 rounded-3xl bg-white/60 border border-babypink/20 p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-midnight">Parents love cozy progress, kids love playtime</h2>
        <div className="grid gap-6 md:grid-cols-3 text-sm">
          <BenefitCard
            title="Less nagging, more exploring"
            body="Swap worksheets for quests with built-in streaks and gentle goals."
          />
          <BenefitCard
            title="Grows up with them"
            body="Difficulty adapts from pre-K through middle school, across all subjects."
          />
          <BenefitCard
            title="Safe by design"
            body="No ads, no combat, no chat—just bright islands and calm music."
          />
        </div>
      </section>

      <section className="rounded-3xl bg-gradient-to-r from-buttercup/40 via-babypink/40 to-gelatin/40 border-2 border-buttercup/50 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-xl">
        <div className="space-y-2">
          <h3 className="text-lg md:text-xl font-bold text-midnight">Ready to test BrightWorld 3D?</h3>
          <p className="text-sm text-midnight/70 max-w-md">
            Create a free account, add your child's age, and let the AI teacher place them in the right cozy world.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            href="/auth/signup"
            className="rounded-2xl bg-midnight px-5 py-2.5 text-sm md:text-base font-semibold text-buttercup shadow-lg hover:bg-midnight/90 hover:scale-105 transition-all"
          >
            Create free profile
          </Link>
          <div className="flex gap-2 text-[0.75rem] text-midnight/70">
            <span className="px-2 py-1 rounded-full bg-white/50 border border-buttercup/30">🔒 No ads</span>
            <span className="px-2 py-1 rounded-full bg-white/50 border border-buttercup/30">🌞 Free core subjects</span>
          </div>
        </div>
      </section>
    </main>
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

function BenefitCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white/80 border border-buttercup/20 p-4 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-midnight mb-1">{title}</h3>
      <p className="text-midnight/60 text-sm">{body}</p>
    </div>
  );
}
