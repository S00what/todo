import removeIcon from "../assets/img/remove.svg";
import editIcon from "../assets/img/edit.svg";
import type { Note } from "../interfaces";

interface NotesItemProps {
  note: Note;
  delNote: (id: string) => void;
  changeNote: (note: Note) => void;
}
const NotesItem = ({ note, delNote, changeNote }: NotesItemProps) => {

  const { title, text, date, id } = note

  return (
    <article className="notes__list-item">
        <div className="notes__list-item_top">
          <h3 className="notes__list-item_top-title">{title}</h3>
          <p className="notes__list-item_top-date">{date}</p>
        </div>
        <p className="notes__list-item_desc">
          {text}
        </p>
        <div className="notes__list-item_bottom">

          <button type="button" className="notes__list-item_bottom-btn purple" onClick={() => changeNote(note)}>
            <img src={editIcon} alt="" />
            <span>РЕДАКТИРОВАТЬ</span>
          </button>

          <button type="button" className="notes__list-item_bottom-btn red" onClick={() => delNote(id)}>
            <img src={removeIcon} alt="" />
            <span >Удалить</span>
          </button>
        </div>
    </article>
  );

};

export default NotesItem;
