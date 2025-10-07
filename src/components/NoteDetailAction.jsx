import React from 'react';
import PropTypes from 'prop-types';
import { FiTrash2, FiArchive, FiBookOpen } from 'react-icons/fi';

function NoteDetailAction({ id, archived, onDelete, onToggleArchive }) {
  return (
    <div className="detail-page__action">
      <button className="action" onClick={() => onToggleArchive(id)}>
        {archived ? <FiBookOpen /> : <FiArchive />}
      </button>
      <button className="action" onClick={() => onDelete(id)}>
        <FiTrash2 />
      </button>
    </div>
  );
}

NoteDetailAction.propTypes = {
  id: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleArchive: PropTypes.func.isRequired,
};

export default NoteDetailAction;