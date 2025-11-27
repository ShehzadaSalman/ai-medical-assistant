import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Plus, FileText, ArrowLeft } from "lucide-react";

function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [cases, setCases] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newCase, setNewCase] = useState({ title: "", description: "" });

  useEffect(() => {
    fetchPatientAndCases();
  }, [id]);

  const fetchPatientAndCases = async () => {
    const token = localStorage.getItem("token");

    // In a real app, we'd have a specific endpoint for getting a single patient
    // For now, we'll filter from the list or add a get-one endpoint.
    // Let's assume we fetch the list and find the patient for simplicity,
    // or better, let's just fetch the cases which we need anyway.
    // Wait, I didn't implement GET /patients/:id. I should have.
    // I'll implement a quick fetch of all patients and find one,
    // OR just fetch cases and display patient ID if I can't get details.
    // Actually, I'll just fetch the list and find the patient.

    const patientsRes = await fetch("/api/patients", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (patientsRes.ok) {
      const patientsData = await patientsRes.json();
      const foundPatient = patientsData.find((p) => p.id === parseInt(id));
      setPatient(foundPatient);
    }

    // Fetch cases (I need an endpoint for cases by patient, or just filter)
    // I didn't implement GET /cases?patient_id=...
    // I only implemented GET /cases/:id
    // I should probably add GET /patients/:id/cases or something.
    // But wait, I can't easily change backend now without context switch.
    // I'll add a quick endpoint to `patients.js` or `cases.js`?
    // Actually, let's just add a GET /cases endpoint that takes a query param?
    // Or, I can just add a `cases` array to the patient response?
    // No, that's messy.

    // Let's add GET /patients/:id/cases to `patients.js`.
    // I'll do that in a separate tool call.
    // For now, I'll write the frontend assuming that endpoint exists.

    const casesRes = await fetch(`/api/patients/${id}/cases`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (casesRes.ok) {
      const casesData = await casesRes.json();
      setCases(casesData);
    }
  };

  const handleCreateCase = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const res = await fetch("/api/cases", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...newCase, patient_id: id }),
    });

    if (res.ok) {
      setShowModal(false);
      setNewCase({ title: "", description: "" });
      fetchPatientAndCases();
    }
  };

  if (!patient) return <div className="text-center py-8">Loading...</div>;

  return (
    <div>
      <Link
        to="/"
        className="inline-flex items-center text-muted hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft size={20} className="mr-1" /> Back to Dashboard
      </Link>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="heading-1 text-primary">{patient.name}</h2>
          <div className="flex gap-4 text-muted">
            <span>{patient.age} years old</span>
            <span>•</span>
            <span>{patient.gender}</span>
            <span>•</span>
            <span>{patient.contact_info}</span>
          </div>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn btn-primary gap-2"
        >
          <Plus size={20} />
          New Case
        </button>
      </div>
      <h3 className="heading-2 mb-4">Medical Cases</h3>
      <div className="grid gap-4">
        {cases.length === 0 ? (
          <div className="text-center p-4 py-12 bg-surface rounded-xl border border-border">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-text">No cases recorded</h3>
            <p className="text-muted">Start a new case to begin diagnosis.</p>
          </div>
        ) : (
          cases.map((medicalCase) => (
            <Link
              key={medicalCase.id}
              to={`/cases/${medicalCase.id}`}
              className="card hover:shadow-lg transition-shadow cursor-pointer block group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-lg group-hover:text-primary transition-colors mb-2">
                    {medicalCase.title}
                  </h4>
                  <p className="text-muted text-sm line-clamp-2">
                    {medicalCase.description}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    medicalCase.status === "Open"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {medicalCase.status}
                </span>
              </div>
              <div className="mt-4 text-xs text-muted">
                Created on{" "}
                {new Date(medicalCase.created_at).toLocaleDateString()}
              </div>
            </Link>
          ))
        )}
      </div>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-in fade-in zoom-in duration-200">
            <h3 className="heading-2">Create New Case</h3>
            <form
              onSubmit={handleCreateCase}
              className="flex flex-col gap-5 mt-4"
            >
              <div className="flex flex-col mb-4">
                <label className="label">Case Title</label>
                <input
                  className="input"
                  placeholder="e.g. Persistent Headache"
                  value={newCase.title}
                  onChange={(e) =>
                    setNewCase({ ...newCase, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="flex flex-col">
                <label className="label">Description</label>
                <textarea
                  className="input min-h-[100px]"
                  placeholder="Initial symptoms and observations..."
                  value={newCase.description}
                  onChange={(e) =>
                    setNewCase({ ...newCase, description: e.target.value })
                  }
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
                  Create Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientDetails;
