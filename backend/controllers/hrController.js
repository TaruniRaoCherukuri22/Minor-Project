 
// const Vacancy = require("../models/Vacancy");
 
// // Create vacancy (HR only)
// exports.createVacancy = async (req, res) => {
//   try {
//     const { title, description, location, salary } = req.body;
 
//     const vacancy = new Vacancy({
//       title,
//       description,
//       location,
//       salary,
//       // No need for createdBy since only one HR exists
//     });
 
//     await vacancy.save();
 
//     // ✅ Always return the saved vacancy as an object
//     res.json({ message: "Vacancy posted successfully", vacancy });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
 
// // Get all vacancies (for employees)
// exports.getVacancies = async (req, res) => {
//   try {
//     const vacancies = await Vacancy.find().sort({ createdAt: -1 }); // latest first
 
//     // ✅ Ensure we always return an array
//     res.json(Array.isArray(vacancies) ? vacancies : []);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

const Vacancy = require("../models/Vacancy");

/**
 * ===============================
 * CREATE JOB VACANCY (HR ONLY)
 * ===============================
 */
exports.createVacancy = async (req, res) => {
  
  try {
    const {
      jobTitle,
      company,
      location,
      employeeTypes,
      department,
      l1Department,
      jobDescription,
      experienceMin,
      experienceMax,
      expiresOn,
    } = req.body;

    // 🔒 Basic validation
    if (
      !jobTitle ||
      !company ||
      !location ||
      !employeeTypes?.length ||
      !department ||
      !l1Department ||
      !jobDescription ||
      experienceMin === undefined ||
      experienceMax === undefined ||
      !expiresOn
    ) {
      return res.status(400).json({
        message: "All required fields must be filled",
      });
    }

    const vacancy = new Vacancy({
      jobTitle,
      company,
      location,
      employeeTypes,
      department,
      l1Department,
      jobDescription,
      experienceMin,
      experienceMax,
      expiresOn,
    });

    await vacancy.save();

    res.status(201).json({
      message: "Job vacancy posted successfully",
      vacancy,
    });
  } catch (err) {
    console.error("Create vacancy error:", err);
    res.status(500).json({
      message: "Failed to create job vacancy",
      error: err.message,
    });
  }
};

/**
 * ===============================
 * GET ALL VACANCIES (EMPLOYEES)
 * ===============================
 */
exports.getVacancies = async (req, res) => {
  try {
    const vacancies = await Vacancy.find()
      .sort({ createdAt: -1 });

    res.status(200).json(vacancies);
  } catch (err) {
    console.error("Get vacancies error:", err);
    res.status(500).json({
      message: "Failed to fetch vacancies",
    });
  }
};
