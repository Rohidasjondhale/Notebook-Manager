import React from "react";
import { BookOpen, Sparkles, StickyNote } from "lucide-react";

function Sidebar({ totalNotes }) {
  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><BookOpen size={21} /></div><span>NoteBook<span className="brand-period">.</span></span></div>
      <div className="side-label">WORKSPACE</div>
      <div className="side-link active"><StickyNote size={18} /><span>All notes</span><span className="side-count">{totalNotes}</span></div>
      <div className="sidebar-tip">
        <div className="tip-icon"><Sparkles size={17} /></div>
        <h4>A little reminder</h4>
        <p>Great ideas start with a single note. Keep writing!</p>
      </div>
      <div className="sidebar-bottom">Made for your ideas <span>✦</span></div>
    </aside>
  );
}

export default Sidebar;