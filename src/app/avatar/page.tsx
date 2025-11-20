"use client";

import SessionGuard from "@/components/SessionGuard";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { AVATAR_OPTIONS, AvatarCategory, getOptionsByCategory } from "@/game/config/avatar-options";
import AvatarModel from "@/three/AvatarModel";
import { useOwnedItemsStore } from "@/store/ownedItemsStore";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import Toast from "@/components/Toast";
import { getCurrentUser } from "@/lib/auth";
import { fetchAvatarConfig, saveAvatarConfig } from "@/lib/db/avatar";

export default function AvatarPage() {
  const categories: AvatarCategory[] = ["body", "hair", "outfit", "pet"];
  const [activeCategory, setActiveCategory] = useState<AvatarCategory>("body");
  const [bodyId, setBodyId] = useState("body-round");
  const [hairId, setHairId] = useState("hair-short");
  const [outfitId, setOutfitId] = useState("outfit-comfy");
  const [petId, setPetId] = useState<string | undefined>(undefined);
  const { hasItem } = useOwnedItemsStore();
  const { child, hydrated } = useHydratedChildProfile();
  const [toast, setToast] = useState<{ msg: string; variant: "success" | "error" | "info" } | null>(null);

  useEffect(() => {
    async function loadConfig() {
      if (!child) return;
      try {
        const user = await getCurrentUser();
        if (!user) return;
        const cfg = await fetchAvatarConfig(user.id, child.id);
        if (cfg) {
          setBodyId(cfg.bodyId);
          setHairId(cfg.hairId);
          setOutfitId(cfg.outfitId);
          setPetId(cfg.petId);
        }
      } catch (err) {
        console.warn("[Avatar] failed to load config", err);
      }
    }
    loadConfig();
  }, [child]);

  const options = useMemo(() => getOptionsByCategory(activeCategory), [activeCategory]);

  async function handleSave() {
    if (!child) {
      setToast({ msg: "Add a child profile first.", variant: "error" });
      return;
    }
    try {
      const user = await getCurrentUser();
      if (!user) throw new Error("Not signed in");
      await saveAvatarConfig(user.id, child.id, {
        bodyId,
        hairId,
        outfitId,
        petId,
      });
      setToast({ msg: "Avatar saved!", variant: "success" });
    } catch (err: any) {
      setToast({ msg: err?.message || "Failed to save avatar.", variant: "error" });
    }
  }

  return (
    <SessionGuard>
      <main className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            Customize Your Avatar
          </h1>
          <p className="text-sm text-white/70">
            Change your look with earned cosmetics
          </p>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-buttercup/10 via-babypink/10 to-gelatin/10 border border-white/10 p-4">
          <div className="h-80">
            <AvatarModel bodyId={bodyId} hairId={hairId} outfitId={outfitId} petId={petId} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm border ${
                  activeCategory === cat
                    ? "bg-buttercup text-midnight border-buttercup"
                    : "bg-white/5 border-white/10 text-white/80"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {options.map((opt) => {
              const unlocked = opt.defaultUnlocked || hasItem(opt.id);
              const equipped =
                opt.category === "body"
                  ? bodyId === opt.id
                  : opt.category === "hair"
                  ? hairId === opt.id
                  : opt.category === "outfit"
                  ? outfitId === opt.id
                  : petId === opt.id;
              const onSelect = () => {
                if (!unlocked) return;
                if (opt.category === "body") setBodyId(opt.id);
                if (opt.category === "hair") setHairId(opt.id);
                if (opt.category === "outfit") setOutfitId(opt.id);
                if (opt.category === "pet") setPetId(opt.id);
              };
              return (
                <button
                  key={opt.id}
                  onClick={onSelect}
                  disabled={!unlocked}
                  className={`rounded-2xl border p-3 text-left transition ${
                    equipped
                      ? "border-buttercup bg-buttercup/20"
                      : "border-white/10 bg-white/5 hover:border-buttercup/50"
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <div className="font-semibold text-white">{opt.name}</div>
                  <div className="text-xs text-white/60">
                    {unlocked ? (equipped ? "Equipped" : "Unlocked") : "Locked (buy in shop)"}
                  </div>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="rounded-2xl bg-gradient-to-r from-buttercup to-gelatin px-5 py-2.5 font-semibold text-midnight shadow-lg hover:shadow-gelatin/50 transition"
            >
              Save Avatar
            </button>
          </div>
        </div>

        <div className="flex justify-center gap-4 text-sm">
          <Link
            href="/dashboard"
            className="text-white/70 hover:text-buttercup transition"
          >
            ← Back to dashboard
          </Link>
        </div>
      </main>
      <Toast
        message={toast?.msg ?? null}
        onClose={() => setToast(null)}
        variant={toast?.variant ?? "info"}
      />
    </SessionGuard>
  );
}
