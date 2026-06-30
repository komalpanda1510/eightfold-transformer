const parseRecruiterCSV = require("./parsers/recruiterCsv");
const parseResume = require("./parsers/resumeParser");
const mergeProfiles = require("./merger/mergeProfiles");
const candidateSchema = require("./validators/schema");
const projectOutput = require("./config/projector");
const fs = require("fs");

async function main() {
  const csvData = await parseRecruiterCSV("inputs/recruiter.csv");
  const resumeData = parseResume("inputs/resume.txt");

  const merged = mergeProfiles(csvData, resumeData);

  candidateSchema.parse(merged);

  const config = JSON.parse(
    fs.readFileSync("inputs/config.json", "utf8")
  );

  const finalOutput = projectOutput(merged, config);

  fs.writeFileSync(
    "output.json",
    JSON.stringify(finalOutput, null, 2)
  );

  console.log("Output saved to output.json");
}

main();