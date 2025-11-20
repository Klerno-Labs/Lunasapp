import type { ChildProfile } from "@/types/user";

export function getAgeBand(age: number): ChildProfile["ageBand"] {
  if (age >= 3 && age <= 5) return "PREK_K";
  if (age >= 6 && age <= 7) return "G1_2";
  if (age >= 8 && age <= 9) return "G3_4";
  if (age >= 10 && age <= 11) return "G5_6";
  return "G7_8"; // 12–13 default
}

export function getInitialDifficulty(age: number): number {
  if (age >= 3 && age <= 5) return 1; // PreK/K
  if (age >= 6 && age <= 7) return 3; // G1/2
  if (age >= 8 && age <= 9) return 5; // G3/4
  if (age >= 10 && age <= 11) return 7; // G5/6
  return 9; // G7/8
}
