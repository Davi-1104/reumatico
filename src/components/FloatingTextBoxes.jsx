import { useEffect, useState } from 'react';

const FloatingTextBoxes = ({
  boxes,
  containerRef,
  onUpdateBox,
  onDeleteBox,
}) => {
  const [draggingState, setDraggingState] = useState(null);

  useEffect(() => {
    if (!draggingState) return;

    const handleWindowPointerMove = (event) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const maxX = Math.max(0, rect.width - 196);
      const maxY = Math.max(0, rect.height - 104);

      const nextX = Math.min(
        maxX,
        Math.max(0, event.clientX - rect.left - draggingState.offsetX)
      );
      const nextY = Math.min(
        maxY,
        Math.max(0, event.clientY - rect.top - draggingState.offsetY)
      );

      onUpdateBox(draggingState.id, { x: nextX, y: nextY });
    };

    const handleWindowPointerUp = () => {
      setDraggingState(null);
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
    };
  }, [draggingState, containerRef, onUpdateBox]);

  const startDragging = (event, box) => {
    event.preventDefault();
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    setDraggingState({
      id: box.id,
      offsetX: event.clientX - rect.left - box.x,
      offsetY: event.clientY - rect.top - box.y,
    });
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {boxes.map((box) => (
        <div
          key={box.id}
          style={{ left: `${box.x}px`, top: `${box.y}px` }}
          className="pointer-events-auto absolute w-48 bg-amber-50 border border-black rounded-xl shadow-md flex flex-col overflow-hidden select-none"
        >
          <div
            onPointerDown={(event) => startDragging(event, box)}
            className="px-2.5 py-1 bg-[#E6EAEF] border-b border-black flex items-center justify-between cursor-grab active:cursor-grabbing touch-none"
          >
            <span className="text-[11px] font-bold text-gray-700">
              ⋮⋮ Drag Note
            </span>
            <button
              type="button"
              onClick={() => onDeleteBox(box.id)}
              aria-label="Delete text box"
              className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
            >
              ✕
            </button>
          </div>

          <textarea
            rows={3}
            value={box.text}
            onChange={(event) =>
              onUpdateBox(box.id, { text: event.target.value })
            }
            placeholder="Type here..."
            className="w-full p-2 text-xs bg-amber-50 outline-none resize-none select-text"
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingTextBoxes;