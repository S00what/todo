import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Notes from "./components/Notes";
import edit from "./assets/img/edit.svg";
import Modal from "./components/Modal";
import type { Note } from "./interfaces";

const App = () => {

  const currentNotes = JSON.parse(localStorage.getItem('notes') || '[]')

  const [notes, setNotes] = useState<Note[]>(currentNotes)
  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [changedNote, setChangedNote] = useState<Note | null>(null)
  const [changeText, setChangeText] = useState<boolean>(false)
  const [searchText, setSearchText] = useState<string>('')

  const open = () => {
    setChangedNote(null)
    setModalOpen(true)
    setChangeText(false)
  }

  const close = () => setModalOpen(false)

  const addNotes = (note: Note) => {

    if (!changedNote) {
      setNotes([...notes, note])
    } else {
      setNotes(notes.map(e => e.id === note.id ? note : e))
    }

  }

  const delNote = (id: string) => setNotes(notes.filter(note => note.id !== id))

  const changeNote = (note: Note) => {
    setModalOpen(true)
    setChangedNote(note)
    setChangeText(true)
  }

  const searchedNotes = notes.filter(note =>
    note.title?.toLowerCase().includes(searchText.toLowerCase()) || note.text?.toLowerCase().includes(searchText.toLowerCase()))


  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  return (
    <>
      <Navbar searchText={searchText} setSearchText={setSearchText} />

      <Notes notes={searchedNotes} delNote={delNote} changeNote={changeNote} />

      {modalOpen && <Modal addNotes={addNotes} close={close} changedNote={changedNote} changeText={changeText} />}


      {!modalOpen && <button className="btn" onClick={open}><img src={edit} alt="" /></button>}

    </>
  );


};

export default App;
