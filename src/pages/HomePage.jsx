import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';
import { FiPlus } from 'react-icons/fi';

function HomePage({ notes, keyword, onKeywordChange }) {
  const activeNotes = notes.filter(note => !note.archived);
  const filteredNotes = activeNotes.filter(note => 
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="homepage">
      <h2>Catatan Aktif</h2>
      <SearchBar keyword={keyword} onKeywordChange={onKeywordChange} />
      <NotesList notes={filteredNotes} />
      <div className="homepage__action">
        <Link to="/notes/new" className="action"><FiPlus /></Link>
      </div>
    </section>
  );
}

HomePage.propTypes = {
  notes: PropTypes.arrayOf(PropTypes.object).isRequired,
  keyword: PropTypes.string.isRequired,
  onKeywordChange: PropTypes.func.isRequired,
};

export default HomePage;