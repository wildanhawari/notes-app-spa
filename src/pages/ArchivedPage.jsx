import React from 'react';
import PropTypes from 'prop-types';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';

function ArchivedPage({ notes, keyword, onKeywordChange }) {
  const archivedNotes = notes.filter(note => note.archived);
  const filteredNotes = archivedNotes.filter(note => 
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );
  
  return (
    <section className="archived-page">
      <h2>Catatan Arsip</h2>
      <SearchBar keyword={keyword} onKeywordChange={onKeywordChange} />
      <NotesList notes={filteredNotes} />
    </section>
  );
}

ArchivedPage.propTypes = {
  notes: PropTypes.arrayOf(PropTypes.object).isRequired,
  keyword: PropTypes.string.isRequired,
  onKeywordChange: PropTypes.func.isRequired,
};

export default ArchivedPage;