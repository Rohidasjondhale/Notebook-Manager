import React, { createContext, useContext, useEffect, useState } from "react";

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(function () {
    const savedNotes = localStorage.getItem("notebook-notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  useEffect(function () {
    localStorage.setItem("notebook-notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(note) {
    const newNote = {
      id: Date.now(),
      title: note.title,
      description: note.description,
      color: note.color,
      createdAt: new Date().toLocaleDateString()
    };
    setNotes(function (oldNotes) {
      return [newNote, ...oldNotes];
    });
  }

  function updateNote(updatedNote) {
    setNotes(function (oldNotes) {
      return oldNotes.map(function (note) {
        if (note.id === updatedNote.id) {
          return { ...note, title: updatedNote.title, description: updatedNote.description, color: updatedNote.color };
        }
        return note;
      });
    });
  }

  function deleteNote(noteId) {
    setNotes(function (oldNotes) {
      return oldNotes.filter(function (note) {
        return note.id !== noteId;
      });
    });
  }

  const value = { notes, addNote, updateNote, deleteNote };
  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  return useContext(NotesContext);
}