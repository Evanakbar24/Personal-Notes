import React from "react";

const MAX_TITLE_LENGTH = 50;

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: "",
      body: "",
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const value = event.target.value;
    if (value.length <= MAX_TITLE_LENGTH) {
      this.setState({ title: value });
    }
  }

  onBodyChangeEventHandler(event) {
    this.setState({ body: event.target.value });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote({
      title: this.state.title,
      body: this.state.body,
    });
    this.setState({ title: "", body: "" });
  }

  render() {
    const { title, body } = this.state;
    const remainingChars = MAX_TITLE_LENGTH - title.length;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>
        <form onSubmit={this.onSubmitEventHandler} data-testid="note-input-form">
          <p className="note-input__title__char-limit" data-testid="note-input-title-remaining">
            Sisa karakter: {remainingChars}
          </p>
          <input className="note-input__title" type="text" placeholder="Ini adalah judul ..." value={title} onChange={this.onTitleChangeEventHandler} required data-testid="note-input-title-field" />
          <textarea className="note-input__body" placeholder="Tuliskan catatanmu di sini ..." value={body} onChange={this.onBodyChangeEventHandler} required data-testid="note-input-body-field" />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
