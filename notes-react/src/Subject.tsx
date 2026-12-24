import { noteTypeDict, studyDict } from "./dictionaries";

const pdfVersion = Date.now();

export type NoteProps = {
  title: string;
  description: string;
  pdfPath: string;
  language: "es" | "en";
  type: "theory" | "exercises" | "memory";
};

export type SubjectProps = {
  name: string;
  grade: 1 | 2 | 3 | 4 | 5 | 6 | "other";
  semester: 1 | 2 | "anual";
  study: "math" | "software";
  notes: NoteProps[];
};

export default function Subject({ props }: { props: SubjectProps }) {
  return (
    <section className={`subject ${props.study}`}>
      <div className="subject-heading">
        <div>
          <p className="subject-meta">
            <span>{studyDict[props.study] || props.study}</span>
            <span>
              {props.grade === "other"
                ? "Otros cursos"
                : `${props.grade}º curso`}
            </span>
            <span>
              {props.semester === "anual"
                ? "Anual"
                : `${props.semester}.º semestre`}
            </span>
          </p>
          <h3>{props.name}</h3>
        </div>
        <span className="subject-count">
          {props.notes.length}{" "}
          {props.notes.length === 1 ? "archivo" : "archivos"}
        </span>
      </div>
      <ul className="notes-list">
        {props.notes.map((note) => (
          <li key={note.pdfPath}>
            <a
              href={`${note.pdfPath}?v=${pdfVersion}`}
              title={note.description}
              lang={note.language}
            >
              <span className="note-name">
                {note.title}
                <span className="note-type">
                  {noteTypeDict[note.type] || note.type}
                  {note.language === "en" ? " · English" : ""}
                </span>
              </span>
              <span className="open-note" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
