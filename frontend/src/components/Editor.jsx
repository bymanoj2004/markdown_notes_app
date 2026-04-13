import React from 'react';

const Editor = ({ content, onChange }) => {
  return (
    <div className="editor-pane">
      <textarea
        className="editor-textarea"
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your markdown here..."
      />
    </div>
  );
};

export default Editor;
