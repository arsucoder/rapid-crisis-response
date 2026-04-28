const fs = require("fs");
const path = require("path");

const dataDirectory = __dirname;

function getFilePath(fileName) {
  return path.join(dataDirectory, fileName);
}

function readJsonFile(fileName) {
  const filePath = getFilePath(fileName);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");

  try {
    return JSON.parse(fileContent);
  } catch (error) {
    return [];
  }
}

function writeJsonFile(fileName, data) {
  const filePath = getFilePath(fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

module.exports = {
  readJsonFile,
  writeJsonFile,
};
