import { useRef, useState } from 'react';
import BodyChart from './BodyChart';
import ClinicalNotesPanel from './ClinicalNotesPanel';
import ColorLegend from './ColorLegend';
import FloatingTextBoxes from './FloatingTextBoxes';

const DEFAULT_COLORS = [
  { id: 'arthritis', label: 'Artrite (plena)', hex: '#EF4444' },
  { id: 'arthralgia', label: 'Artralgia (dor)', hex: '#F97316' },
  { id: 'warmth', label: 'Calor', hex: '#EAB308' },
  { id: 'effusion', label: 'Derrame articular', hex: '#FFA07A' },
];

const PatientWorkspace = ({ patient, onBack, onSaveEvaluation }) => {
  const savedEval = patient.evaluation || {};
  const chartStageRef = useRef(null);

  const [colorItems, setColorItems] = useState(
    savedEval.colorItems && savedEval.colorItems.length > 0
      ? savedEval.colorItems
      : DEFAULT_COLORS
  );
  const [selectedColorId, setSelectedColorId] = useState(DEFAULT_COLORS[0].id);
  const [jointStates, setJointStates] = useState(savedEval.jointStates || {});
  const [notes, setNotes] = useState(savedEval.notes || []);
  const [floatingBoxes, setFloatingBoxes] = useState(
    savedEval.floatingBoxes || []
  );
  const [savedFeedback, setSavedFeedback] = useState(false);

  const colorMap = colorItems.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {});

  const handleToggleJoint = (jointId) => {
    setSavedFeedback(false);
    setJointStates((prev) => {
      if (selectedColorId === 'ERASE') {
        const updated = { ...prev };
        delete updated[jointId];
        return updated;
      }

      if (prev[jointId] === selectedColorId) {
        const updated = { ...prev };
        delete updated[jointId];
        return updated;
      }

      return {
        ...prev,
        [jointId]: selectedColorId,
      };
    });
  };

  const handleAddColorItem = (newColorItem) => {
    setSavedFeedback(false);
    setColorItems((prev) => [...prev, newColorItem]);
    setSelectedColorId(newColorItem.id);
  };

  const handleDeleteColorItem = (colorIdToDelete) => {
    setSavedFeedback(false);
    setColorItems((prev) => prev.filter((item) => item.id !== colorIdToDelete));

    if (selectedColorId === colorIdToDelete) {
      setSelectedColorId(DEFAULT_COLORS[0].id);
    }

    setJointStates((prev) => {
      const updated = { ...prev };
      Object.keys(updated).forEach((jointId) => {
        if (updated[jointId] === colorIdToDelete) {
          delete updated[jointId];
        }
      });
      return updated;
    });
  };

  const handleAddFloatingBox = () => {
    setSavedFeedback(false);
    const offsetIndex = floatingBoxes.length % 5;
    setFloatingBoxes((prev) => [
      ...prev,
      {
        id: `box-${Date.now()}`,
        x: 16 + offsetIndex * 18,
        y: 24 + offsetIndex * 24,
        text: '',
      },
    ]);
  };

  const handleUpdateFloatingBox = (boxId, patch) => {
    setSavedFeedback(false);
    setFloatingBoxes((prev) =>
      prev.map((box) => (box.id === boxId ? { ...box, ...patch } : box))
    );
  };

  const handleDeleteFloatingBox = (boxId) => {
    setSavedFeedback(false);
    setFloatingBoxes((prev) => prev.filter((box) => box.id !== boxId));
  };

  const handleAddNote = (newNote) => {
    setSavedFeedback(false);
    setNotes((prev) => [...prev, newNote]);
  };

  const handleDeleteNote = (noteId) => {
    setSavedFeedback(false);
    setNotes((prev) => prev.filter((note) => note.id !== noteId));
  };

  const handleSave = () => {
    onSaveEvaluation(patient.id, {
      colorItems,
      jointStates,
      notes,
      floatingBoxes,
      updatedAt: new Date().toISOString(),
    });
    setSavedFeedback(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#F1F5F9] p-4 flex flex-col gap-4">
      <header className="w-full bg-[#E6EAEF] border border-black rounded-3xl px-5 py-3 flex flex-wrap justify-between items-center gap-3">
        <div>
          <p className="text-xs text-gray-600">Patient Evaluation</p>
          <h1 className="font-bold text-lg">
            {patient.fullName}{' '}
            <span className="text-sm font-normal text-gray-700">
              • {patient.age} yrs • {patient.sex}
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAddFloatingBox}
            className="px-3.5 py-2 text-xs font-bold bg-amber-100 border border-black rounded-2xl hover:bg-amber-200 cursor-pointer"
          >
            + Text Box
          </button>
          {savedFeedback && (
            <span className="text-xs font-semibold text-emerald-700">
              Saved ✓
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 text-xs font-bold bg-black text-white rounded-2xl hover:opacity-90 cursor-pointer"
          >
            💾 Save Chart
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 text-xs font-bold bg-white border border-black rounded-2xl hover:bg-[#D3D9DF] cursor-pointer"
          >
            ← All Patients
          </button>
        </div>
      </header>

      <main className="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <section className="lg:col-span-8 flex flex-col gap-3 bg-[#E6EAEF] border border-black rounded-3xl p-4">
          <div ref={chartStageRef} className="relative flex-1 min-h-112">
            <BodyChart
              jointStates={jointStates}
              colorMap={colorMap}
              onToggleJoint={handleToggleJoint}
            />

            <FloatingTextBoxes
              boxes={floatingBoxes}
              containerRef={chartStageRef}
              onUpdateBox={handleUpdateFloatingBox}
              onDeleteBox={handleDeleteFloatingBox}
            />
          </div>

          <ColorLegend
            colorItems={colorItems}
            selectedColorId={selectedColorId}
            onSelectColor={setSelectedColorId}
            onAddColorItem={handleAddColorItem}
            onDeleteColorItem={handleDeleteColorItem}
          />
        </section>

        <aside className="lg:col-span-4 bg-[#E6EAEF] border border-black rounded-3xl p-4">
          <ClinicalNotesPanel
            notes={notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
          />
        </aside>
      </main>
    </div>
  );
};

export default PatientWorkspace;