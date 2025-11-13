const express = require("express")
const dotenv = require("dotenv")
const authRoutes= require("./Routes/AuthRoutes")
const profileRoutes = require("./Routes/profileRoutes")
const cookieParser = require("cookie-parser")
const connectDB = require("./config/database")
dotenv.config()
const app = express()
app.use(express.json())
app.use(cookieParser())
app.use("/auth",authRoutes)
app.use("/",profileRoutes)

connectDB()
.then(()=>{
    console.log("database connection established")
    app.listen(process.env.PORT,()=>{
    console.log(`the server is up and running on ${process.env.PORT}`)
}) 
})
.catch((err)=>{
    console.error("cannot establish connection with the database && cannot start the server")
})
 