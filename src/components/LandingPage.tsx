"use client";
import Link from "next/link";

const subjects = [
  { icon: "🧮", title: "Math", href: "/subject/math" },
  { icon: "📚", title: "Reading", href: "/subject/reading" },
  { icon: "🔬", title: "Science", href: "/subject/science" },
  { icon: "🎨", title: "Art", href: "/subject/art" },
  { icon: "🤸‍♂️", title: "PE", href: "/subject/pe" },
  { icon: "🎵", title: "Music", href: "/subject/music" },
  { icon: "🏛️", title: "History", href: "/subject/history" },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-buttercup/20 via-babypink/20 to-gelatin/20 flex flex-col items-center justify-center p-4 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-extrabold text-midnight">
          Welcome to BrightWorld!
        </h1>
        <p className="text-lg md:text-xl text-midnight/80">
          Choose a subject to start your adventure!
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {subjects.map((subject) => (
          <Link href={subject.href} key={subject.title}>
            <div className="group aspect-square bg-white/70 rounded-3xl border-4 border-buttercup/50 flex flex-col items-center justify-center text-center p-4 hover:bg-buttercup/50 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-2xl">
              <div className="text-5xl md:text-7xl transition-transform duration-300 group-hover:scale-110">
                {subject.icon}
              </div>
              <h2 className="mt-4 text-xl md:text-2xl font-bold text-midnight">
                {subject.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>

      <div className="absolute bottom-8">
        <Link href="/auth/login">
          <div className="text-midnight/60 hover:text-midnight font-semibold transition-colors">
            Are you a parent? Login here.
          </div>
        </Link>
      </div>
    </div>
  );
}
