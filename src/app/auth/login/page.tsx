"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signIn({ email, password });
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to log in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="text-4xl">🌞</div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            Welcome back to the sunshine
          </h1>
          <p className="text-sm text-midnight/60">
            Log in to continue your cozy quests
          </p>
        </div>

        <div className="rounded-3xl bg-white/70 backdrop-blur-md border-2 border-buttercup/30 p-6 shadow-2xl shadow-buttercup/20">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl bg-red-100 border-2 border-red-300 p-3 text-sm text-red-700 font-medium">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-midnight">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl bg-white border-2 border-buttercup/20 px-4 py-2.5 text-midnight placeholder:text-midnight/40 focus:border-buttercup focus:outline-none focus:ring-2 focus:ring-buttercup/30 transition-all"
                placeholder="parent@example.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-midnight">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl bg-white border-2 border-buttercup/20 px-4 py-2.5 text-midnight placeholder:text-midnight/40 focus:border-buttercup focus:outline-none focus:ring-2 focus:ring-buttercup/30 transition-all"
                placeholder="Your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-gradient-to-r from-buttercup via-babypink to-gelatin px-6 py-3 font-bold text-midnight shadow-lg shadow-buttercup/40 hover:shadow-gelatin/50 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-midnight/70">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/signup"
              className="font-bold text-gelatin hover:text-buttercup transition-colors"
            >
              Sign up free
            </Link>
          </div>
        </div>

        <div className="text-center text-xs text-midnight/50">
          <p>
            <Link href="/" className="hover:text-buttercup transition-colors font-medium">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
