import { useState } from 'react';

const ColorLegend = ({
  colorItems,
  selectedColorId,
  onSelectColor,
  onAddColorItem,
  onDeleteColorItem,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [hex, setHex] = useState('#60A5FA');

  const handleCreate = (event) => {
    event.preventDefault();
    const trimmedLabel = label.trim();
    if (!trimmedLabel) return;

    onAddColorItem({
      id: `custom-${Date.now()}`,
      label: trimmedLabel,
      hex,
      isCustom: true,
    });

    setLabel('');
    setHex('#60A5FA');
    setIsAdding(false);
  };

  return (
    <div className="w-full flex flex-col gap-2 bg-white border border-black rounded-2xl p-3">
      <div className="flex flex-wrap items-center gap-2">
        {colorItems.map((item) => {
          const isSelected = selectedColorId === item.id;
          return (
            <div
              key={item.id}
              className={`flex items-center rounded-xl border text-xs font-semibold transition ${
                isSelected
                  ? 'border-black bg-[#E6EAEF] ring-2 ring-black'
                  : 'border-gray-300 bg-white hover:bg-gray-50'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectColor(item.id)}
                className="flex items-center gap-2 px-3 py-1.5 cursor-pointer"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black shrink-0"
                  style={{ backgroundColor: item.hex }}
                />
                <span>{item.label}</span>
              </button>

              {item.isCustom && (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDeleteColorItem(item.id);
                  }}
                  aria-label={`Delete ${item.label}`}
                  title="Delete custom color"
                  className="pr-2 pl-1 py-1.5 text-red-600 hover:text-red-800 font-bold cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          );
        })}

        {/* Eraser / clear joint color */}
        <button
          type="button"
          onClick={() => onSelectColor('ERASE')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition ${
            selectedColorId === 'ERASE'
              ? 'border-black bg-[#E6EAEF] ring-2 ring-black'
              : 'border-gray-300 bg-white hover:bg-gray-50'
          }`}
        >
          <span>🧼</span>
          <span>Clear</span>
        </button>

        {/* Add new custom color/meaning */}
        <button
          type="button"
          onClick={() => setIsAdding((prev) => !prev)}
          className="ml-auto px-3 py-1.5 rounded-xl border border-black bg-[#E6EAEF] hover:bg-[#D3D9DF] text-xs font-bold cursor-pointer"
        >
          + Add Color
        </button>
      </div>

      {isAdding && (
        <form
          onSubmit={handleCreate}
          className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-200"
        >
          <input
            type="color"
            value={hex}
            onChange={(event) => setHex(event.target.value)}
            aria-label="Pick color"
            className="w-9 h-8 rounded cursor-pointer border border-black bg-transparent"
          />
          <input
            type="text"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder="Meaning (e.g., Crepitation / Deformity)"
            required
            className="flex-1 min-w-44 px-3 py-1.5 text-xs border border-black rounded-xl outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1.5 text-xs font-bold bg-black text-white rounded-xl cursor-pointer"
          >
            Save Color
          </button>
        </form>
      )}
    </div>
  );
};

export default ColorLegend;