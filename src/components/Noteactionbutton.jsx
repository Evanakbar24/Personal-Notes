import React from "react";

function NoteActionButton({ variant, onClick, children, ...props }) {
  return (
    <button className={`note-item__${variant}-button`} type="button" onClick={onClick} data-testid={`note-item-${variant}-button`} {...props}>
      {children}
    </button>
  );
}

export default NoteActionButton;
