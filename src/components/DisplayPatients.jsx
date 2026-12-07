const DisplayPatients = ({
  patients,
  hasAnyPatients,
  onSelectPatient,
  onDeletePatient,
}) => {
  if (patients.length === 0) {
    return (
      <div className="w-full flex-1 mt-4 flex flex-col gap-3 overflow-y-auto">
        <p className="text-center text-gray-500 mt-10">
          {hasAnyPatients
            ? 'No patients match your search.'
            : 'No patients registered yet.'}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 mt-4 flex flex-col gap-3 overflow-y-auto">
      {patients.map((patient) => (
        <div
          key={patient.id}
          onClick={() => onSelectPatient(patient)}
          className="w-full p-4 bg-white border border-black rounded-2xl flex justify-between items-center hover:bg-[#D3D9DF] cursor-pointer"
        >
          <div>
            <p className="font-bold">{patient.fullName}</p>
            <p className="text-sm text-gray-600">
              {patient.age} years old • {patient.sex}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => onDeletePatient(event, patient.id)}
            aria-label={`Delete ${patient.fullName}`}
            className="px-3 py-1.5 text-sm font-semibold bg-red-400 hover:bg-red-500 border border-black rounded-xl cursor-pointer"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default DisplayPatients;