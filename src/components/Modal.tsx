import { Note } from "@/interfaces";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface ModalPorps {
  addNotes: (note: Note) => void;
  changedNote: Note | null
  changeText: boolean 
  close: () => void;
}
const Modal = ({ addNotes, close, changedNote, changeText }: ModalPorps) => {
  const { t } = useTranslation();

  const [title, setTitle] = useState(changedNote?.title || "");
  const [text, setText] = useState(changedNote?.text || "");

  const hasTitle = clsx({ hasTitle: title.trim() });
  const hasText = clsx({ hasText: text.trim() });

  const changeTitle = changeText ? t("editNotes") : t("addNotes");
  const changeBtn = changeText ? "Изменить" : "Добавить";

  const createNote = () => {
    if (title.length > 2 && text.length > 2) {
      const newNote = {
        title: title,
        text: text,
        date: new Date().toLocaleDateString(),
        id: changedNote?.id || crypto.randomUUID(),
      };
      addNotes(newNote);
      close();
    }
  };

  return (
    <div className="modal" onClick={close}>
      <div className="modal__block" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__title">{changeTitle}</h2>

        <div className="modal__labels">
          <label className="modal__label">
            <input
              type="text"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
            />

            <span className={hasTitle}>Title</span>
          </label>

          <label className="modal__label">
            <input
              type="text"
              onChange={(e) => setText(e.target.value)}
              value={text}
            />
            <span className={hasText}>Content</span>
          </label>
        </div>

        <div className="modal__btns">
          <button className="modal__btn red" onClick={close}>
            Отмена
          </button>
          <button className="modal__btn purple" onClick={createNote}>
            {changeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
