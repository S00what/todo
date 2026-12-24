import listIcon from "../assets/img/list.svg";
import gridIcon from "../assets/img/grid.svg";
import { useState } from "react";
import clsx from "clsx";
import NotesItem from "./NotesItem";
import type { Note } from "../interfaces";

interface NotesProps {
  notes: Note[];
  delNote: (id: string) => void;
  changeNote: (note: Note) => void;
}

const Notes = ({ notes, delNote, changeNote }: NotesProps) => {
  const [isList, setIsList] = useState(true);

  const viewIcon = isList ? listIcon : gridIcon;
  const spanText = isList ? "Список" : "Таблица";
  const notesListClass = clsx("notes__list", { active: !isList });
  const allNotesText = notes.length ? "Все заметки" : "Нет заметок";

  return (
    <main className="main">
      <div className="container">
        <div className="notes">
          <div className="notes__top">
            <h2 className="notes__top-title">{allNotesText}</h2>

            <button
              type="button"
              className="notes__top-btn"
              onClick={() => setIsList((current) => !current)}
            >
              <img src={viewIcon} alt="" />
              <span>{spanText}</span>
            </button>
          </div>

          <div className={notesListClass}>
            {notes.map((note) => (
              <NotesItem
                note={note}
                key={note.id}
                delNote={delNote}
                changeNote={changeNote}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Notes;
