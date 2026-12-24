import { useState } from "react";
import type { SubjectProps } from "./Subject";
import { normalizeText } from "./strutils";

const initialFilters = {
  study: "",
  grade: "",
  semester: "",
  type: "",
  language: "",
};

export type FilterKey = keyof typeof initialFilters;
export type FilterValues = typeof initialFilters;

export function useSubjectFilters(subjects: SubjectProps[]) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterValues>(initialFilters);
  const normalizedQuery = normalizeText(query.trim());

  const matches = subjects.flatMap((subject) => {
    if (
      !normalizeText(subject.name).includes(normalizedQuery) ||
      (filters.study && subject.study !== filters.study) ||
      (filters.grade && String(subject.grade) !== filters.grade) ||
      (filters.semester && String(subject.semester) !== filters.semester)
    ) return [];

    const notes = subject.notes.filter((note) =>
      (!filters.type || note.type === filters.type) &&
      (!filters.language || note.language === filters.language),
    );
    return notes.length ? [{ ...subject, notes }] : [];
  });

  function updateFilter(key: FilterKey, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function resetFilters() {
    setFilters(initialFilters);
    setQuery("");
  }

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    resetFilters,
    hasFilters: Boolean(query) || Object.values(filters).some(Boolean),
    matches,
  };
}
