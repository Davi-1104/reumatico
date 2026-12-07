import { useEffect, useState } from 'react';
import AddPatient from './components/AddPatient';
import DisplayPatients from './components/DisplayPatients';
import PatientWorkspace from './components/PatientWorkspace';
import SearchBar from './components/SearchBar';

const STORAGE_KEY = 'patients_list';

const loadPatientsFromStorage = () => {
  try {
    const savedPatients = localStorage.getItem(STORAGE_KEY);
    return savedPatients ? JSON.parse(savedPatients) : [];
  } catch {
    return [];
  }
};

const filterPatientsByQuery = (patients, query) => {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return patients;

  return patients.filter((patient) =>
    patient.fullName.toLowerCase().includes(normalizedQuery)
  );
};

const App = () => {
  const [patients, setPatients] = useState(loadPatientsFromStorage);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
    } catch {
      // Ignore storage quota or serialization errors
    }
  }, [patients]);

  const handleAddPatient = (newPatient) => {
    setPatients((prevPatients) => [...prevPatients, newPatient]);
    setIsAddModalOpen(false);
  };

  const handleDeletePatient = (event, patientId) => {
    event.stopPropagation();

    setPatients((prevPatients) =>
      prevPatients.filter((patient) => patient.id !== patientId)
    );
    setSelectedPatientId((currentId) =>
      currentId === patientId ? null : currentId
    );
  };

  const handleClearAllPatients = () => {
    setPatients([]);
    setSelectedPatientId(null);
    setSearchQuery('');
  };

  const handleSaveEvaluation = (patientId, evaluationData) => {
    setPatients((prevPatients) =>
      prevPatients.map((patient) =>
        patient.id === patientId
          ? { ...patient, evaluation: evaluationData }
          : patient
      )
    );
  };

  const selectedPatient =
    patients.find((patient) => patient.id === selectedPatientId) || null;

  // Open patient evaluation view when a patient is selected
  if (selectedPatient) {
    return (
      <PatientWorkspace
        patient={selectedPatient}
        onBack={() => setSelectedPatientId(null)}
        onSaveEvaluation={handleSaveEvaluation}
      />
    );
  }

  const visiblePatients = filterPatientsByQuery(patients, searchQuery);

  return (
    <div className="min-h-screen w-full flex justify-center items-center p-4">
      <div className="relative w-full max-w-md h-screen max-h-192 flex flex-col items-center p-5 bg-[#E6EAEF] border border-black rounded-3xl">
        <div className="w-full flex justify-between items-center gap-2">
          <div className="px-4 h-10 flex justify-center items-center border border-black rounded-3xl">
            <p className="font-bold text-sm">📝 All Patients</p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="border border-black rounded-3xl px-3 py-2 text-sm font-medium hover:bg-[#D3D9DF] cursor-pointer"
          >
            ➕ Add New Patient
          </button>
        </div>

        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery('')}
        />

        <DisplayPatients
          patients={visiblePatients}
          hasAnyPatients={patients.length > 0}
          onSelectPatient={(patient) => setSelectedPatientId(patient.id)}
          onDeletePatient={handleDeletePatient}
        />

        {patients.length > 0 && (
          <button
            type="button"
            onClick={handleClearAllPatients}
            className="w-full mt-4 py-2.5 text-sm font-bold bg-red-400 hover:bg-red-500 border border-black rounded-2xl cursor-pointer"
          >
            🗑️ Clear All Patients
          </button>
        )}

        {isAddModalOpen && (
          <AddPatient
            onAddPatient={handleAddPatient}
            onClose={() => setIsAddModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default App;