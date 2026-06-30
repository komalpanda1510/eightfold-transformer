const fs = require("fs");
const csv = require("csv-parser");

function parseRecruiterCSV(filePath) {
  return new Promise((resolve) => {
    const results = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", () => {
        resolve(results[0]);
      });
  });
}

module.exports = parseRecruiterCSV;