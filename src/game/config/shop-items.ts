export interface ShopItem {
  id: string;
  name: string;
  price: number;
  icon: string;
  premium: boolean;
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: "hat-cool", name: "Cool Hat", price: 50, icon: "🎩", premium: false },
  { id: "wings-sparkle", name: "Sparkle Wings", price: 100, icon: "✨", premium: true },
  { id: "pet-dragon", name: "Pet Dragon", price: 200, icon: "🐉", premium: true },
  { id: "trail-rainbow", name: "Rainbow Trail", price: 75, icon: "🌈", premium: false },
  { id: "wand-star", name: "Star Wand", price: 150, icon: "⭐", premium: true },
  { id: "notes-music", name: "Music Notes", price: 80, icon: "🎶", premium: false },
];
