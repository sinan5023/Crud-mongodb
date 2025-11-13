// this is a helper function which is used to read data from the data.json

const fs = require("fs/promises");
async function readData() {
  let data = await fs.readFile(process.env.DATA_FILE_PATH, "utf-8");
  data = JSON.parse(data);
  return data;
}

module.exports = readData;
