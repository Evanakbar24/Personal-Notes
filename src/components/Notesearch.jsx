import React from "react";

function NoteSearch({ onSearch }) {
  const [keyword, setKeyword] = React.useState("");

  const onChangeHandler = (event) => {
    setKeyword(event.target.value);
    onSearch(event.target.value);
  };

  return (
    <div className="note-search" data-testid="note-search">
      <input className="note-search__input" type="text" placeholder="Cari catatan..." value={keyword} onChange={onChangeHandler} data-testid="note-search-input" />
    </div>
  );
}

export default NoteSearch;
