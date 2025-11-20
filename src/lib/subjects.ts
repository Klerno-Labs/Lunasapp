import { SUBJECTS } from "@/game/config/subjects";
import type { SubjectConfig, SubjectSlug } from "@/types/game";

export function getSubjectBySlug(slug: string): SubjectConfig | undefined {
  return SUBJECTS.find((subject) => subject.slug === slug);
}

export function getSubjects(): SubjectConfig[] {
  return SUBJECTS;
}
