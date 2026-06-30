const fs = require("fs");

function parseResume(filePath) {
  const text = fs.readFileSync(filePath, "utf8");

  const email = text.match(/\S+@\S+\.\S+/)?.[0] || null;
  const phone = text.match(/(\+91)?\s?\d{10}/)?.[0] || null;

  const lines = text.split("\n");
  const fullName = lines[0].trim();

  const skillsLine = text.match(/Skills:\s*(.*)/i)?.[1] || "";
  const skills = skillsLine.split(",").map((s) => s.trim());

  return {
    fullName,
    email,
    phone,
    skills
  };
}

module.exports = parseResume;