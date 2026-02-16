
 
 import { useState, useEffect } from "react";
import Topbar from "./Topbar";


export default function HRDashboard() {
  const [vacancies, setVacancies] = useState([]);
  const [message, setMessage] = useState("");

  // Form state
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [employeeTypes, setEmployeeTypes] = useState([]);
  const [department, setDepartment] = useState("");
  const [l1Department, setL1Department] = useState("");
  const [experienceMin, setExperienceMin] = useState(0);
  const [experienceMax, setExperienceMax] = useState(1);
  const [expiresOn, setExpiresOn] = useState("");

  /* ================= FETCH VACANCIES ================= */
  const fetchVacancies = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/hr/vacancies");
      const data = await res.json();
      setVacancies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch vacancies:", err);
      setVacancies([]);
    }
  };

  useEffect(() => {
    fetchVacancies();
  }, []);

  /* ================= SUBMIT VACANCY ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const payload = {
      jobTitle,
      company,
      location,
      employeeTypes,
      department,
      l1Department,
      experienceMin,
      experienceMax,
      expiresOn,
    };

    try {
      const res = await fetch("http://localhost:5000/api/hr/vacancies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Job vacancy posted successfully!");
        setVacancies((prev) => [data.vacancy, ...prev]);

        // Reset form
        setJobTitle("");
        setCompany("");
        setLocation("");
        setEmployeeTypes([]);
        setDepartment("");
        setL1Department("");
        setExperienceMin(0);
        setExperienceMax(1);
        setExpiresOn("");
      } else {
        setMessage(data.message || "Error posting vacancy");
      }
    } catch (err) {
      console.error("Error posting vacancy:", err);
      setMessage("Server error while posting vacancy");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 pt-24 bg-gray-50 min-h-screen space-y-6">
      <Topbar />

      {/* POST VACANCY */}
      <div className="bg-white p-6 rounded shadow-md max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Post New Job</h2>

        {message && <p className="text-green-600 mb-2">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Job Title"
            required
            className="w-full border p-2 rounded"
          />

          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
            required
            className="w-full border p-2 rounded"
          />

          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            required
            className="w-full border p-2 rounded"
          />

          <input
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="Department"
            required
            className="w-full border p-2 rounded"
          />

          <input
            value={l1Department}
            onChange={(e) => setL1Department(e.target.value)}
            placeholder="L1 Department"
            required
            className="w-full border p-2 rounded"
          />
{/* EMPLOYEE TYPE */}
<div>
  <p className="font-medium mb-1">Employee Type</p>

  <div className="flex gap-4">
    {["Full Time", "Part Time", "Intern"].map((type) => (
      <label key={type} className="flex items-center gap-2">
        <input
          type="checkbox"
          value={type}
          checked={employeeTypes.includes(type)}
          onChange={(e) => {
            if (e.target.checked) {
              setEmployeeTypes([...employeeTypes, type]);
            } else {
              setEmployeeTypes(employeeTypes.filter(t => t !== type));
            }
          }}
        />
        {type}
      </label>
    ))}
  </div>

  {employeeTypes.length === 0 && (
    <p className="text-red-500 text-sm mt-1">
      Please select at least one employee type
    </p>
  )}
</div>




          <input
            type="number"
            value={experienceMin}
            onChange={(e) => setExperienceMin(Number(e.target.value))}
            placeholder="Min Experience"
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            value={experienceMax}
            onChange={(e) => setExperienceMax(Number(e.target.value))}
            placeholder="Max Experience"
            className="w-full border p-2 rounded"
          />

          <input
            type="date"
            value={expiresOn}
            onChange={(e) => setExpiresOn(e.target.value)}
            required
            className="w-full border p-2 rounded"
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Publish Job
          </button>
        </form>
      </div>

      {/* EXISTING VACANCIES */}
      <div className="bg-white p-6 rounded shadow-md max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Existing Vacancies</h2>

        {vacancies.length > 0 ? (
          <ul className="space-y-3">
            {vacancies.map((vac) => (
              <li key={vac._id} className="border p-4 rounded">
                <h3 className="font-semibold text-lg">{vac.jobTitle}</h3>
                <p className="text-sm text-gray-600">
                  {vac.company} • {vac.location}
                </p>
                <p className="text-sm">
                  Experience: {vac.experienceMin}–{vac.experienceMax} yrs
                </p>
                <p className="text-sm text-gray-500">
                  Department: {vac.department} / {vac.l1Department}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No vacancies posted yet.</p>
        )}
      </div>
    </div>
  );
}
