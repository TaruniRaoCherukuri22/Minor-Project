
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    skills: [],   // ✅ always array
    resume: null,
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [skillInput, setSkillInput] = useState("");

  // ✅ Fetch Profile
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/auth/profile/${user.id}`
        );
        const data = await res.json();

        // ✅ Ensure skills is ALWAYS array
        let skillsArray = [];

        if (Array.isArray(data.skills)) {
          skillsArray = data.skills;
        } else if (
          typeof data.skills === "string" &&
          data.skills.trim() !== ""
        ) {
          skillsArray = data.skills.split(",").map((s) => s.trim());
        }

        setProfile({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          designation: data.designation || "",
          skills: skillsArray,
          resume: data.resume || null,
        });
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };

    fetchProfile();
  }, []);

  // ✅ Handle Input Change
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // ✅ Resume Change
  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
  };

  // ✅ Add Skill on Enter
  const handleSkillKey = (e) => {
    if (e.key === "Enter" && skillInput.trim() !== "") {
      e.preventDefault();

      if (!profile.skills.includes(skillInput.trim())) {
        setProfile({
          ...profile,
          skills: [...profile.skills, skillInput.trim()],
        });
      }

      setSkillInput("");
    }
  };

  // ✅ Remove Skill
  const removeSkill = (skill) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter((s) => s !== skill),
    });
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", profile.name);
    formData.append("phone", profile.phone);
    formData.append("designation", profile.designation);
    formData.append("skills", JSON.stringify(profile.skills));

    if (resumeFile) {
      formData.append("resume", resumeFile);
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/profile/${user.id}`,
        {
          method: "PUT",
          body: formData,
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Profile updated successfully");

        setProfile((prev) => ({
          ...prev,
          resume: data.user?.resume || prev.resume,
        }));
      } else {
        alert(data.message || "Failed to update profile");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Error updating profile");
    }
  };

  return (
    <div
      className="min-h-screen pt-32 px-6 
                 bg-gradient-to-br from-black via-gray-950 to-blue-950 
                 text-white flex justify-center"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl 
                   bg-gray-900/60 backdrop-blur-lg
                   border border-blue-500/20
                   rounded-2xl shadow-2xl
                   p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-blue-500">
          My Profile
        </h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full bg-gray-800 border border-blue-500/20 
                     rounded-lg px-4 py-3 text-white
                     focus:outline-none focus:ring-2 
                     focus:ring-blue-500 transition"
        />

        {/* Email */}
        <input
          type="email"
          value={profile.email}
          disabled
          className="w-full bg-gray-800 border border-blue-500/20 
                     rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed"
        />

        {/* Phone */}
        <input
          type="text"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full bg-gray-800 border border-blue-500/20 
                     rounded-lg px-4 py-3 text-white
                     focus:outline-none focus:ring-2 
                     focus:ring-blue-500 transition"
        />

        {/* Designation */}
        <input
          type="text"
          name="designation"
          value={profile.designation}
          onChange={handleChange}
          placeholder="Designation"
          className="w-full bg-gray-800 border border-blue-500/20 
                     rounded-lg px-4 py-3 text-white
                     focus:outline-none focus:ring-2 
                     focus:ring-blue-500 transition"
        />

        {/* Skills */}
        <div>
          <label className="block text-blue-400 mb-2 font-semibold">
            Skills
          </label>

          <div className="flex flex-wrap gap-2 mb-3">
            {Array.isArray(profile.skills) &&
              profile.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-600/20 text-blue-400 
                             px-3 py-1 rounded-full 
                             flex items-center gap-2 text-sm"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="text-red-400 hover:text-red-600 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>

          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKey}
            placeholder="Type a skill and press Enter"
            className="w-full bg-gray-800 border border-blue-500/20 
                       rounded-lg px-4 py-3 text-white
                       focus:outline-none focus:ring-2 
                       focus:ring-blue-500 transition"
          />
        </div>

        {/* Resume */}
        <div>
          <label className="block text-blue-400 mb-2 font-semibold">
            Resume
          </label>

          <input
            type="file"
            onChange={handleFileChange}
            className="w-full text-gray-400 
                       file:bg-blue-600 file:text-white 
                       file:px-4 file:py-2 
                       file:rounded-lg file:border-none
                       hover:file:bg-blue-700"
          />

          {profile.resume && (
            <p className="text-sm text-gray-400 mt-2">
              Current:{" "}
              <a
                href={`http://localhost:5000${profile.resume}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline hover:text-blue-300"
              >
                View Resume
              </a>
            </p>
          )}
        </div>

        {/* Save */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700
                     py-3 rounded-lg font-semibold
                     transition-all duration-300
                     shadow-lg hover:shadow-blue-500/40"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
