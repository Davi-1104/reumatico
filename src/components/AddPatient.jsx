import { useState } from 'react';

const SEX_OPTIONS = ['Male', 'Female', 'Other'];

// Generate a unique ID compatible across standard and non-HTTPS contexts
const generatePatientId = () => {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

const AddPatient = ({ onAddPatient, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [sex, setSex] = useState('');

  const resetForm = () => {
    setFullName('');
    setAge('');
    setSex('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const parsedAge = Number(age);

    if (!trimmedName || Number.isNaN(parsedAge) || !sex) return;

    if (onAddPatient) {
      onAddPatient({
        id: generatePatientId(),
        fullName: trimmedName,
        age: parsedAge,
        sex,
      });
    }

    resetForm();

    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center p-4 bg-black/30">
      <div className="relative w-full max-w-md flex flex-col justify-center items-center p-8 bg-[#E6EAEF] border border-black rounded-3xl">
        {/* Close modal button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 flex justify-center items-center bg-red-400 hover:bg-red-500 border border-black rounded-full cursor-pointer text-xs"
        >
          ❌
        </button>

        <h2 className="text-xl font-bold mb-6">Add New Patient</h2>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {/* Full name input */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="fullName" className="font-semibold text-sm">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter full name"
              required
              className="w-full px-4 py-2.5 bg-white border border-black rounded-2xl outline-none"
            />
          </div>

          {/* Age input */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="age" className="font-semibold text-sm">
              Age
            </label>
            <input
              id="age"
              type="number"
              min="0"
              max="130"
              value={age}
              onChange={(event) => setAge(event.target.value)}
              placeholder="Enter age"
              required
              className="w-full px-4 py-2.5 bg-white border border-black rounded-2xl outline-none"
            />
          </div>

          {/* Sex select */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sex" className="font-semibold text-sm">
              Sex
            </label>
            <select
              id="sex"
              value={sex}
              onChange={(event) => setSex(event.target.value)}
              required
              className="w-full px-4 py-2.5 bg-white border border-black rounded-2xl outline-none"
            >
              <option value="" disabled>
                Select sex
              </option>
              {SEX_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full mt-4 py-3 font-bold bg-black text-white rounded-2xl hover:opacity-90 cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPatient;