"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/lib/auth";

interface SessionGuardProps {
  children: React.ReactNode;
}

export default function SessionGuard({ children }: SessionGuardProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkSession();
  }, []);

  async function checkSession() {
    try {
      const session = await getSession();
      if (!session) {
        router.push("/auth/login");
      } else {
        setLoading(false);
      }
    } catch {
      router.push("/auth/login");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-4xl animate-pulse">🌞</div>
          <p className="text-white/70">Loading your world...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
