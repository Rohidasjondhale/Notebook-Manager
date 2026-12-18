import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

function NoteModal({ isOpen, onClose, onSave, selectedNote }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("lavender");

  useEffect(function () {
    if (selectedNote) {
      setTitle(selectedNote.title);
      setDescription(selectedNote.description);
      setColor(selectedNote.color);
    } else {
      setTitle("");
      setDescription("");
      setColor("lavender");
    }
  }, [selectedNote, isOpen]);

  if (!isOpen) {
    return null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === "" || description.trim() === "") {
      alert("Please enter both title and description.");
      return;
    }
    onSave({
      id: selectedNote ? selectedNote.id : null,
      title: title.trim(),
      description: description.trim(),
      color: color
    });
    onClose();
  }

  return createPortal(
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="modal-card" onMouseDown={function (event) { event.stopPropagation(); }}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">YOUR PERSONAL SPACE</span>
            <h2>{selectedNote ? "Edit note" : "Create a note"}</h2>
            <p>Capture an idea before it slips away.</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="note-title">Note title</label>
          <input id="note-title" value={title} onChange={function (event) { setTitle(event.target.value); }} placeholder="e.g. Ideas for this week" maxLength="70" autoFocus />
          <label htmlFor="note-description">Description</label>
          <textarea id="note-description" value={description} onChange={function (event) { setDescription(event.target.value); }} placeholder="Write your thoughts here..." rows="6" />
          <label>Choose a color</label>
          <div className="color-options">
            {["lavender", "peach", "mint", "blue", "yellow"].map(function (item) {
              return <button key={item} type="button" className={"color-dot " + item + (color === item ? " selected" : "")} onClick={function () { setColor(item); }} aria-label={item}></button>;
            })}
          </div>
          <div className="modal-actions">
            <button className="button button-light" type="button" onClick={onClose}>Cancel</button>
            <button className="button button-primary" type="submit">{selectedNote ? "Update note" : "Add to notebook"}</button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

export default NoteModal;