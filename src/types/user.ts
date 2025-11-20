export type SubscriptionType = "FREE" | "SUN_PASS_SINGLE" | "SUN_PASS_FAMILY";

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  ageBand: "PREK_K" | "G1_2" | "G3_4" | "G5_6" | "G7_8";
  difficultyLevel: number; // 1–10
  avatarConfigId?: string;
  avatar_body_id?: string;
  avatar_hair_id?: string;
  avatar_outfit_id?: string;
  avatar_pet_id?: string;
}

export interface Account {
  id: string;
  email: string;
  subscriptionType: SubscriptionType;
  children: ChildProfile[]; // in v1: typically 1, family: up to 3
}
