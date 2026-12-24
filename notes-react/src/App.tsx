import "./css/style.css";
import data from "./assets/index.json";
import Subject, { type SubjectProps } from "./Subject";
import SearchBox from "./SearchBox";
import { SubjectFilters } from "./Filters";
import { EmptyResults } from "./EmptyResults";
import { useSubjectFilters } from "./useSubjectFilters";

const subjects = (data as { subjects: SubjectProps[] }).subjects;

function Footer() {
  return <footer className="wrap footer"><a href="#inicio">Volver arriba</a></footer>;
}

export default function App() {
  const { query, setQuery, filters, updateFilter, resetFilters, hasFilters, matches } = useSubjectFilters(subjects);
  const noteCount = matches.reduce((total, subject) => total + subject.notes.length, 0);

  return (
    <>
      <main className="wrap content" id="inicio">
        <SearchBox query={query} setQuery={setQuery} />
        <SubjectFilters subjects={subjects} filters={filters} hasFilters={hasFilters} onChange={updateFilter} onReset={resetFilters} />
        <p className="result-count" aria-live="polite">
          {matches.length} {matches.length === 1 ? "asignatura" : "asignaturas"} <span>·</span>{" "}
          {noteCount} {noteCount === 1 ? "documento" : "documentos"}
        </p>
        <div className="results">
          {matches.length ? matches.map((subject) => (
            <Subject key={`${subject.study}-${subject.name}`} props={subject} />
          )) : <EmptyResults onReset={resetFilters} />}
        </div>
      </main>
      <Footer />
    </>
  );
}
