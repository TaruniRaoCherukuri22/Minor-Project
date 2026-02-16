import { useEffect, useState } from "react";
 
export default function Recruitment() {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  // 1️⃣ Load user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
 
  useEffect(() => {
    const fetchVacancies = async () => {
      try {
        if (!user || (!user._id && !user.id)) {
          setError("User not found");
          setVacancies([]);
          return;
        }
 
        // 2️⃣ Fetch vacancies from backend
        const res = await fetch("http://localhost:5000/api/hr/vacancies");
        if (!res.ok) throw new Error("Failed to fetch vacancies");
 
        const data = await res.json();
 
        const vacanciesArray = Array.isArray(data) ? data : [];
 
        // 3️⃣ Optional: fetch AI match score for each vacancy
        const scoredVacancies = await Promise.all(
          vacanciesArray.map(async (vac) => {
            try {
              const scoreRes = await fetch(
                "http://localhost:5000/api/ai/match-score",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    userId: user._id || user.id,
                    vacancyId: vac._id,
                  }),
                }
              );
 
              if (!scoreRes.ok) return { ...vac, score: 0, missingSkills: [], summary: "Score unavailable" };
 
              const scoreData = await scoreRes.json();
 
              return {
                ...vac,
                score: Number(scoreData.score) || 0,
                missingSkills: Array.isArray(scoreData.missingSkills)
                  ? scoreData.missingSkills
                  : [],
                summary: scoreData.summary || "",
              };
            } catch {
              return { ...vac, score: 0, missingSkills: [], summary: "AI request failed" };
            }
          })
        );
 
        setVacancies(scoredVacancies);
      } catch (err) {
        console.error("Error fetching vacancies:", err);
        setError(err.message || "Failed to load vacancies");
        setVacancies([]);
      } finally {
        setLoading(false);
      }
    };
 
    fetchVacancies();
  }, [user]);
 
  if (loading) return <div className="pt-24 text-center">Loading vacancies...</div>;
  if (error) return <div className="pt-24 text-center text-red-500">{error}</div>;
 
  return (
    <div className="p-6 pt-24 bg-gray-50 min-h-screen ml-64">
      <h2 className="text-2xl font-bold mb-6">Recruitment</h2>
 
      {vacancies.length === 0 ? (
        <p>No vacancies available currently.</p>
      ) : (
        <div className="grid gap-5">
          {vacancies.map((vac) => (
            <div key={vac._id} className="bg-white p-5 rounded-lg shadow">
              <h3 className="text-lg font-semibold">{vac.title}</h3>
              <p className="mt-2 text-gray-700">{vac.description}</p>
              <p className="text-sm text-gray-500 mt-1">
                {vac.location || "N/A"} | {vac.salary || "N/A"}
              </p>
 
              <div className="mt-4">
                <p className="font-semibold text-green-600">
                  Match Score: {vac.score || 0}%
                </p>
                {vac.missingSkills && vac.missingSkills.length > 0 && (
                  <p className="text-sm text-red-500">
                    Missing Skills: {vac.missingSkills.join(", ")}
                  </p>
                )}
                {vac.summary && (
                  <p className="text-sm italic text-gray-600 mt-1">{vac.summary}</p>
                )}
              </div>
 
              <div className="mt-4">
                {vac.score >= 70 ? (
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Apply Now
                  </button>
                ) : (
                  <p className="text-sm text-gray-400">Improve skills to apply</p>
                )}
              </div>
 
              <div className="text-sm text-gray-400 mt-2">
                Posted by: HR Admin
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
 