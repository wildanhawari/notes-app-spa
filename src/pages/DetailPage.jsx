import React from 'react';
import PropTypes from 'prop-types';
import { useParams, useNavigate } from 'react-router-dom';
import NoteDetailAction from '../components/NoteDetailAction';
import NotFoundPage from './NotFoundPage';
import { showFormattedDate } from '../utils/date-formatter';
import parser from 'html-react-parser';

function DetailPage({ notes, onDelete, onToggleArchive }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = notes.find(note => note.id === id);

  if (!note) {
    return <NotFoundPage />;
  }

  function onDeleteHandler(id) {
    onDelete(id);
    navigate('/');
  }

  function onToggleArchiveHandler(id) {
    onToggleArchive(id);
    navigate('/');
  }

  return (
    <section className="detail-page">
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
      <div className="detail-page__body">{parser(note.body)}</div>
      <NoteDetailAction 
        id={note.id} 
        archived={note.archived}
        onDelete={onDeleteHandler}
        onToggleArchive={onToggleArchiveHandler} 
      />
    </section>
  );
}

DetailPage.propTypes = {
  notes: PropTypes.arrayOf(PropTypes.object).isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleArchive: PropTypes.func.isRequired,
};

export default DetailPage;