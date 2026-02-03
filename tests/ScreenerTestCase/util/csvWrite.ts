import fs from "fs";

export function writeToCSV(headers: string[], rows: string[][], filePath: string) {
  const csvData = [
    headers.join(","),
    ...rows.map(row => row.join(","))
  ].join("\n");

  fs.writeFileSync(filePath, csvData);
}
