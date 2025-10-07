import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import NoteInput from '../components/NoteInput';

function AddNotePage({ onAddNote }) {
  const navigate = useNavigate();

  function onAddNoteHandler(note) {
    onAddNote(note);
    navigate('/');
  }

  return (
    <section className="add-new-page">
      <NoteInput onAddNote={onAddNoteHandler} />
    </section>
  );
}

AddNotePage.propTypes = {
  onAddNote: PropTypes.func.isRequired,
};

export default AddNotePage;