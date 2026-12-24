import type { SubjectProps } from "./Subject";
import { noteTypeDict, studyDict } from "./dictionaries";
import type { FilterKey, FilterValues } from "./useSubjectFilters";

type SubjectFiltersProps = {
  subjects: SubjectProps[];
  filters: FilterValues;
  hasFilters: boolean;
  onChange: (key: FilterKey, value: string) => void;
  onReset: () => void;
};

export function SubjectFilters({ subjects, filters, hasFilters, onChange, onReset }: SubjectFiltersProps) {
  const options: [FilterKey, string, Record<string, string>][] = [
    ["study", "Estudios", studyDict],
    ["grade", "Curso", Object.fromEntries(
      [...new Set(subjects.map((subject) => subject.grade))]
        .sort()
        .map((grade) => [String(grade), grade === "other" ? "Otros" : `${grade}º`]),
    )],
    ["semester", "Semestre", { "1": "Primer semestre", "2": "Segundo semestre", anual: "Anual" }],
    ["type", "Tipo de documento", noteTypeDict],
    ["language", "Idioma", { es: "Español", en: "English" }],
  ];

  return (
    <details className="filters">
      <summary>Filtros</summary>
      <div className="filters-content">
        <div className="filter-fields">
          {options.map(([key, label, values]) => (
            <div className="filter-field" key={key}>
              <label htmlFor={`filter-${key}`}>{label}</label>
              <select id={`filter-${key}`} value={filters[key]} onChange={(event) => onChange(key, event.target.value)}>
                <option value="">Todos</option>
                {Object.entries(values).map(([value, name]) => (
                  <option value={value} key={value}>{name}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
        {hasFilters && <button className="reset" onClick={onReset}>Limpiar búsqueda y filtros</button>}
      </div>
    </details>
  );
}
