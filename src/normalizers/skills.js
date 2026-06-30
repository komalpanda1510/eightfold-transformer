function normalizeSkills(skills) {
  return skills.map((skill) => ({
    name: skill.toLowerCase(),
    confidence: 0.9,
    sources: ["resume"]
  }));
}

module.exports = normalizeSkills;