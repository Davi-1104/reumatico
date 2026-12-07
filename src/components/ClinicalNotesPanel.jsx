import { useState } from 'react';

const ClinicalNotesPanel = ({ notes, onAddNote, onDeleteNote }) => {
  const [text, setText] = useState('');

  const handleAdd = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    onAddNote({
      id: `note-${Date.now()}`,
      content: trimmed,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setText('');
  };

  return (
    <div className="w-full h-full flex flex-col justify-between bg-white border border-black rounded-2xl p-4 gap-3">
      <div>
        <h3 className="font-bold text-sm">📋 Clinical Notes & Text Boxes</h3>
        <p className="text-xs text-gray-500">
          Add text boxes or observations for this evaluation.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1">
        {notes.length > 0 ? (
          notes.map((note) => (
            <div
              key={note.id}
              className="p-3 bg-[#E6EAEF] border border-black rounded-xl flex flex-col gap-1"
            >
              <div className="flex justify-between items-center text-[11px] text-gray-600">
                <span>{note.createdAt}</span>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  className="font-bold text-red-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <p className="text-xs text-black whitespace-pre-wrap">
                {note.content}
              </p>
            </div>
          ))
        ) : (
          <p className="text-xs text-gray-400 text-center mt-6">
            No text boxes added yet.
          </p>
        )}
      </div>

      <form onSubmit={handleAdd} className="flex flex-col gap-2">
        <textarea
          rows={3}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Write a text box note..."
          className="w-full p-2.5 text-xs border border-black rounded-xl outline-none resize-none"
        />
        <button
          type="submit"
          className="w-full py-2 text-xs font-bold bg-black text-white rounded-xl hover:opacity-90 cursor-pointer"
        >
          + Add Text Box
        </button>
      </form>
    </div>
  );
};

export default ClinicalNotesPanel;