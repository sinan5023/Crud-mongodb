// helper function to save the incoming register data into the userData.json file
const fs = require("fs/promises");
const checkUserHelper = require("./checkUserHelper");
async function saveUserData(newUser) {
  try {
      let data = [];
      try {
        const fileData = await fs.readFile(process.env.DATA_FILE_PATH, "utf-8");
        data = JSON.parse(fileData);
      } catch (error) {
        console.log(error);
        console.log("cannot read from the file while saving");
      }
      data.push(newUser);

      await fs.writeFile(
        process.env.DATA_FILE_PATH,
        JSON.stringify(data),
        "utf-8"
      );

      return;
    
  } catch (error) {
    console.log(error);
    throw new Error("error saving data");
  }
}

module.exports = saveUserData;
