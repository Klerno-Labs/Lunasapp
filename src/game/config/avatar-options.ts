export type AvatarCategory = "body" | "hair" | "outfit" | "pet";

export interface AvatarOption {
  id: string;
  name: string;
  category: AvatarCategory;
  price: number;
  defaultUnlocked: boolean;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  { id: "body-round", name: "Round Body", category: "body", price: 0, defaultUnlocked: true },
  { id: "body-tall", name: "Tall Body", category: "body", price: 0, defaultUnlocked: true },
  { id: "hair-short", name: "Short Hair", category: "hair", price: 0, defaultUnlocked: true },
  { id: "hair-spiky", name: "Spiky Hair", category: "hair", price: 50, defaultUnlocked: false },
  { id: "outfit-hero", name: "Hero Cape", category: "outfit", price: 50, defaultUnlocked: false },
  { id: "outfit-comfy", name: "Comfy Hoodie", category: "outfit", price: 0, defaultUnlocked: true },
  { id: "pet-star", name: "Star Friend", category: "pet", price: 100, defaultUnlocked: false },
  { id: "pet-cloud", name: "Cloud Buddy", category: "pet", price: 100, defaultUnlocked: false },
];

export function getOptionsByCategory(category: AvatarCategory) {
  return AVATAR_OPTIONS.filter((opt) => opt.category === category);
}
