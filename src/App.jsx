import React, { useState } from 'react';
import { Routes, Route, Link, useSearchParams } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddNotePage from './pages/AddNotePage';
import ArchivedPage from './pages/ArchivedPage';
import DetailPage from './pages/DetailPage';
import NotFoundPage from './pages/NotFoundPage';
import { getAllNotes } from './utils/local-data';

function App() {
  const [notes, setNotes] = useState(getAllNotes());
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [keyword, setKeyword] = useState(() => {
    return searchParams.get('keyword') || '';
  });

  function onAddNoteHandler({ title, body }) {
    setNotes(prevNotes => [
      ...prevNotes,
      {
        id: `notes-${+new Date()}`,
        title,
        body,
        createdAt: new Date().toISOString(),
        archived: false,
      }
    ]);
  }

  function onDeleteHandler(id) {
    setNotes(notes.filter(note => note.id !== id));
  }
  
  function onToggleArchiveHandler(id) {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, archived: !note.archived } : note
    ));
  }

  function onKeywordChangeHandler(keyword) {
    setKeyword(keyword);
    setSearchParams({ keyword });
  }

  return (
    <div className="note-app">
      <header className="note-app__header">
        <h1>Aplikasi Catatan</h1>
        <nav className="navigation">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/archived">Arsip</Link></li>
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          <Route 
            path="/" 
            element={<HomePage notes={notes} keyword={keyword} onKeywordChange={onKeywordChangeHandler} />} 
          />
          <Route path="/notes/new" element={<AddNotePage onAddNote={onAddNoteHandler} />} />
          <Route 
            path="/archived" 
            element={<ArchivedPage notes={notes} keyword={keyword} onKeywordChange={onKeywordChangeHandler} />} 
          />
          <Route 
            path="/notes/:id" 
            element={<DetailPage notes={notes} onDelete={onDeleteHandler} onToggleArchive={onToggleArchiveHandler} />} 
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;