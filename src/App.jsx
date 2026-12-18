import React, { useMemo, useState } from "react";
import { Plus, Search, Sparkles, NotebookPen, X, WandSparkles } from "lucide-react";
import { useNotes } from "./context/NotesContext";
import Sidebar from "./components/Sidebar";
import NoteCard from "./components/NoteCard";
import NoteModal from "./components/NoteModal";

function App() {
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  const [searchText, setSearchText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [aiNote, setAiNote] = useState(null);
  const [summary, setSummary] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);

  const filteredNotes = useMemo(function () {
    return notes.filter(function (note) {
      return note.title.toLowerCase().includes(searchText.toLowerCase()) ||
        note.description.toLowerCase().includes(searchText.toLowerCase());
    });
  }, [notes, searchText]);

  function openAddModal() {
    setSelectedNote(null);
    setIsModalOpen(true);
  }

  function openEditModal(note) {
    setSelectedNote(note);
    setIsModalOpen(true);
  }

  function saveNote(note) {
    if (note.id) {
      updateNote(note);
    } else {
      addNote(note);
    }
  }

  async function summarizeNote(note) {
    setAiNote(note);
    setSummary("");
    setIsSummarizing(true);
    try {
      const response = await fetch("http://localhost:5000/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: note.description })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Could not summarize this note.");
      }
      setSummary(data.summary);
    } catch (error) {
      setSummary(error.message + " Make sure the backend is running and your Gemini API key is set.");
    }
    setIsSummarizing(false);
  }

  return (
    <div className="app-layout">
      <Sidebar totalNotes={notes.length} />
      <main className="main-content">
        <header className="topbar">
          <div className="welcome-text"><span className="eyebrow">YOUR SECOND BRAIN</span><h1>Good ideas live here<span>.</span></h1><p>A calm place to collect everything on your mind.</p></div>
          <div className="avatar">R</div>
        </header>

        <section className="dashboard-toolbar">
          <div><h2>Your notes <span className="count-pill">{notes.length}</span></h2><p>{notes.length === 1 ? "One thought saved." : "All your thoughts, in one place."}</p></div>
          <button className="button button-primary add-button" onClick={openAddModal}><Plus size={18} /> Add new note</button>
        </section>

        <div className="search-row">
          <div className="search-box"><Search size={18} /><input value={searchText} onChange={function (event) { setSearchText(event.target.value); }} placeholder="Search your notes..." /><span className="shortcut">⌘ K</span></div>
          <span className="showing-text">Showing {filteredNotes.length} of {notes.length}</span>
        </div>

        {filteredNotes.length > 0 ? (
          <section className="notes-grid">
            {filteredNotes.map(function (note) {
              return <div key={note.id} className="note-wrapper"><NoteCard note={note} onEdit={openEditModal} onDelete={function (id) { if (window.confirm("Delete this note?")) { deleteNote(id); } }} /><button className="ai-link" onClick={function () { summarizeNote(note); }}><Sparkles size={15} /> Summarize with AI</button></div>;
            })}
          </section>
        ) : (
          <div className="empty-state"><div className="empty-icon"><NotebookPen size={28} /></div><h3>{searchText ? "No matching notes" : "Your notebook is waiting"}</h3><p>{searchText ? "Try another search word." : "Start with a thought, a plan, or something you want to remember."}</p>{!searchText && <button className="button button-primary" onClick={openAddModal}><Plus size={17} /> Create your first note</button>}</div>
        )}
        <footer className="page-footer">A little progress, one note at a time <span>✦</span></footer>
      </main>

      <NoteModal isOpen={isModalOpen} onClose={function () { setIsModalOpen(false); }} onSave={saveNote} selectedNote={selectedNote} />

      {aiNote && <div className="modal-overlay" onMouseDown={function () { setAiNote(null); }}><div className="ai-modal" onMouseDown={function (event) { event.stopPropagation(); }}>
        <div className="ai-modal-heading"><div className="ai-heading-icon"><WandSparkles size={21} /></div><button className="icon-button" onClick={function () { setAiNote(null); }}><X size={20} /></button></div>
        <span className="eyebrow">GEMINI AI ASSISTANT</span><h2>Note summary</h2><p className="ai-source-title">{aiNote.title}</p>
        <div className="summary-content">{isSummarizing ? <div className="loading-text"><span className="spinner"></span> Creating your summary...</div> : summary}</div>
        <button className="button button-primary full-button" onClick={function () { setAiNote(null); }}>Done</button>
      </div></div>}
    </div>
  );
}

export default App;