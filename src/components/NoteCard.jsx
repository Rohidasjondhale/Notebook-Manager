import React from "react";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";

function NoteCard({ note, onEdit, onDelete }) {
  const preview = note.description.length > 145 ? note.description.slice(0, 145) + "..." : note.description;
  return (
    <article className={"note-card note-" + note.color}>
      <div className="note-card-top">
        <span className="note-tag">PERSONAL NOTE</span>
        <div className="card-actions">
          <button className="tiny-icon" onClick={function () { onEdit(note); }} aria-label="Edit note"><Pencil size={16} /></button>
          <button className="tiny-icon delete-icon" onClick={function () { onDelete(note.id); }} aria-label="Delete note"><Trash2 size={16} /></button>
        </div>
      </div>
      <h3>{note.title}</h3>
      <p className="note-preview">{preview}</p>
      <div className="note-card-footer"><CalendarDays size={14} /><span>{note.createdAt}</span></div>
    </article>
  );
}

export default NoteCard;