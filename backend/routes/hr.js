const express = require("express");
const router = express.Router();
const { createVacancy, getVacancies } = require("../controllers/hrController");
 
// HR creates a vacancy
router.post("/vacancies", createVacancy);
 
// Employees can view vacancies
router.get("/vacancies", getVacancies);
 
console.log("createVacancy:", createVacancy);
console.log("getVacancies:", getVacancies);

module.exports = router;
 