const { v4: uuidv4 } = require("uuid");
const normalizePhone = require("../normalizers/phone");
const normalizeSkills = require("../normalizers/skills");

function mergeProfiles(csvData, resumeData) {
  return {
    candidate_id: uuidv4(),

    full_name: resumeData.fullName || csvData.name,

    emails: [...new Set([csvData.email, resumeData.email].filter(Boolean))],

    phones: [...new Set([
      normalizePhone(csvData.phone),
      normalizePhone(resumeData.phone)
    ].filter(Boolean))],

    skills: normalizeSkills(resumeData.skills),

    provenance: [
      { field: "full_name", source: "resume" },
      { field: "emails", source: "csv,resume" },
      { field: "phones", source: "csv,resume" }
    ],

    overall_confidence: 0.9
  };
}

module.exports = mergeProfiles;