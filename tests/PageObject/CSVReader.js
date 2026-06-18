const fs = require("fs");
const path = require("path");

function readCSV(filePath) {
  const data = fs.readFileSync(path.resolve(filePath), "utf-8");

  const rows = data.trim().split(/\r?\n/);
  const headers = rows[0].split(",");

  return rows.slice(1).map(row => {
    const values = row.split(",");
    let obj = {};

    headers.forEach((h, i) => {
      obj[h.trim()] = values[i]?.trim();
    });

    return obj;
  });
}

module.exports = { readCSV };