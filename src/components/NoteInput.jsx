import React from 'react';
import PropTypes from 'prop-types';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      body: '',
      titleCharLimit: 50,
    };
    this.onTitleChange = this.onTitleChange.bind(this);
    this.onBodyInput = this.onBodyInput.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
  }

  onTitleChange(event) {
    if (event.target.value.length <= this.state.titleCharLimit) {
      this.setState({ title: event.target.value });
    }
  }

  onBodyInput(event) {
    this.setState({ body: event.target.innerHTML });
  }

  onSubmit(event) {
    event.preventDefault();
    this.props.onAddNote(this.state);
  }

  render() {
    return (
      <div className="note-input">
        <h2>Buat Catatan</h2>
        <form onSubmit={this.onSubmit}>
          <p className="note-input__title__char-limit">
            Sisa karakter: {this.state.titleCharLimit - this.state.title.length}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChange}
            required
          />
          <div
            className="note-input__body content-editable"
            data-placeholder="Tuliskan catatanmu di sini ..."
            contentEditable
            onInput={this.onBodyInput}
          />
          <button type="submit">Buat</button>
        </form>
      </div>
    );
  }
}

NoteInput.propTypes = {
  onAddNote: PropTypes.func.isRequired,
};

export default NoteInput;