import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, User, ChevronRight } from "lucide-react";

function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "",
    contact_info: "",
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/patients", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setPatients(data);
    }
  };

  const handleCreatePatient = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const res = await fetch("/api/patients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newPatient),
    });

    if (res.ok) {
      setShowModal(false);
      setNewPatient({ name: "", age: "", gender: "", contact_info: "" });
      fetchPatients();
    }
  };

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-10">
        <div className="flex-1">
          <h1 className="heading-1 mb-2">Dashboard</h1>
          <p className="text-muted text-lg">
            Manage your patients and their medical history.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn btn-primary gap-2 shadow-md hover:shadow-lg transition-all whitespace-nowrap md:ml-4"
        >
          <Plus size={20} />
          New Patient
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-surface rounded-2xl border border-border border-dashed">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <User size={32} className="text-muted" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">
              No patients found
            </h3>
            <p className="text-muted max-w-xs mx-auto mb-6">
              Get started by adding a new patient to your list.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="btn btn-secondary"
            >
              Add Patient
            </button>
          </div>
        ) : (
          patients.map((patient) => (
            <Link
              key={patient.id}
              to={`/patients/${patient.id}`}
              className="card group hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center text-primary font-bold text-xl shadow-inner">
                  {patient.name.charAt(0)}
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white transition-colors">
                  <ChevronRight size={16} />
                </div>
              </div>

              <h3 className="font-semibold text-xl mb-1 group-hover:text-primary transition-colors">
                {patient.name}
              </h3>
              <p className="text-muted text-sm mb-4">
                {patient.age} years • {patient.gender}
              </p>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-muted font-medium uppercase tracking-wider">
                <span>Contact</span>
                <span>{patient.contact_info}</span>
              </div>
            </Link>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-in zoom-in-95 duration-200"
          onClick={() => setShowModal(false)}
          onKeyDown={(e) => e.key === "Escape" && setShowModal(false)}
        >
          <div
            className="card w-full max-w-md shadow-2xl animate-zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="heading-2">Add New Patient</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                aria-label="Close modal"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <form
              onSubmit={handleCreatePatient}
              className="flex flex-col gap-5"
            >
              <div>
                <label className="label">Full Name</label>
                <input
                  className="input"
                  value={newPatient.name}
                  onChange={(e) =>
                    setNewPatient({ ...newPatient, name: e.target.value })
                  }
                  required
                  placeholder="e.g. John Doe"
                  autoFocus
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Age</label>
                  <input
                    type="number"
                    className="input"
                    value={newPatient.age}
                    onChange={(e) =>
                      setNewPatient({ ...newPatient, age: e.target.value })
                    }
                    placeholder="30"
                  />
                </div>
                <div>
                  <label className="label">Gender</label>
                  <select
                    className="input appearance-none"
                    value={newPatient.gender}
                    onChange={(e) =>
                      setNewPatient({ ...newPatient, gender: e.target.value })
                    }
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Contact Info</label>
                <input
                  className="input"
                  value={newPatient.contact_info}
                  onChange={(e) =>
                    setNewPatient({
                      ...newPatient,
                      contact_info: e.target.value,
                    })
                  }
                  placeholder="e.g. +1 234 567 890"
                />
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary flex-1 py-3"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary flex-1 py-3">
                  Create Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
