import React from 'react';
import { Search, Plus, Trash2, Moon, Sun } from 'lucide-react';

const Sidebar = ({ 
  notes, 
  activeNoteId, 
  setActiveNoteId, 
  createNote, 
  deleteNote,
  searchQuery,
  setSearchQuery,
  isOpen,
  toggleTheme,
  isDarkMode
}) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-header-top">
          <h1>Markdown Notes</h1>
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            title="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        <button className="btn-primary" onClick={createNote}>
          <Plus size={18} /> New Note
        </button>
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search notes..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <ul className="notes-list">
        {notes.length === 0 ? (
          <li className="note-item" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            No notes found.
          </li>
        ) : (
          notes.map(note => (
            <li 
              key={note.id} 
              className={`note-item ${activeNoteId === note.id ? 'active' : ''}`}
              onClick={() => setActiveNoteId(note.id)}
            >
              <div className="note-title">{note.title || 'Untitled Note'}</div>
              <div className="note-date">
                {new Date(note.updatedAt).toLocaleDateString(undefined, {
                  year: 'numeric', month: 'short', day: 'numeric',
                  hour: '2-digit', minute: '2-digit'
                })}
              </div>
              <button 
                className="delete-btn" 
                onClick={(e) => deleteNote(note.id, e)}
                title="Delete note"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;
