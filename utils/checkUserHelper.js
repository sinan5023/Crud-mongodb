// this is a helper function which is used to save the data to the data.json

const fs = require("fs/promises")

async function readData (user){
    const {email} = user
    let data 
     fileContent = await fs.readFile(process.env.DATA_FILE_PATH,"utf-8")
     if(fileContent){
        data = JSON.parse(fileContent)
     }
     else{
        data = []
     }
     if(data.length == 0){
        return false
     }
     else{
        let userCheck = data.some((user)=>user.email === email)
     if(userCheck){
        return true
     }
     else{
        return false
     }
     }
}

module.exports = readData
