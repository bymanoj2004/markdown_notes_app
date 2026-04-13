import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { debounce } from 'lodash';
import { Menu, Save, CheckCircle, Moon, Sun } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import Preview from './components/Preview';

const API_URL = 'http://localhost:3001/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState('Saved');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.body.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const newTheme = !prev;
      localStorage.setItem('theme', newTheme ? 'dark' : 'light');
      if (newTheme) {
        document.body.setAttribute('data-theme', 'dark');
      } else {
        document.body.removeAttribute('data-theme');
      }
      return newTheme;
    });
  };

  // Fetch all notes on load
  const fetchNotes = async () => {
    try {
      const response = await axios.get(API_URL);
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const createNote = async () => {
    try {
      const newNoteData = { title: 'Untitled Note', content: '# Untitled Note\n\nWrite something...' };
      const response = await axios.post(API_URL, newNoteData);
      setNotes([response.data, ...notes]);
      setActiveNoteId(response.data.id);
      setIsSidebarOpen(false); // Close sidebar on mobile
    } catch (error) {
      console.error('Error creating note:', error);
    }
  };

  const deleteNote = async (id, e) => {
    if (e) e.stopPropagation();
    try {
      await axios.delete(`${API_URL}/${id}`);
      setNotes(notes.filter(n => n.id !== id));
      if (activeNoteId === id) {
        setActiveNoteId(null);
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  // Debounced save
  const debouncedSave = useCallback(
    debounce(async (id, data) => {
      try {
        await axios.put(`${API_URL}/${id}`, data);
        setSaveStatus('Saved');
        // Refresh notes list to update timestamps silently
        fetchNotes();
      } catch (error) {
        setSaveStatus('Error saving');
        console.error('Error updating note:', error);
      }
    }, 1000),
    []
  );

  const updateNote = (id, updatedFields) => {
    setSaveStatus('Saving...');
    setNotes(notes.map(note => (note.id === id ? { ...note, ...updatedFields } : note)));
    debouncedSave(id, updatedFields);
  };

  const activeNote = notes.find(n => n.id === activeNoteId);

  // Filter notes
  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (n.content && n.content.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="app-container">
      <Sidebar 
        notes={filteredNotes} 
        activeNoteId={activeNoteId} 
        setActiveNoteId={(id) => {
          setActiveNoteId(id);
          setIsSidebarOpen(false);
        }}
        createNote={createNote}
        deleteNote={deleteNote}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isOpen={isSidebarOpen}
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />
      
      <main className="workspace">
        <header className="workspace-header">
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Menu size={20} />
          </button>
          
          {activeNote ? (
            <>
              <input 
                type="text" 
                className="note-title-input" 
                value={activeNote.title}
                onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                placeholder="Note Title"
              />
              <div className="save-status">
                {saveStatus === 'Saving...' ? <Save size={16} /> : <CheckCircle size={16} />}
                {saveStatus}
              </div>
            </>
          ) : (
            <div className="note-title-input" style={{ color: 'var(--text-secondary)' }}>
              Select or create a note
            </div>
          )}
        </header>

        {activeNote ? (
          <div className="split-view">
            <Editor 
              content={activeNote.content} 
              onChange={(newContent) => updateNote(activeNote.id, { content: newContent })}
            />
            <Preview content={activeNote.content} />
          </div>
        ) : (
          <div className="empty-state">
            <div style={{ textAlign: 'center' }}>
              <h2>Markdown Notes</h2>
              <p>Create a new note or select one from the sidebar.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
