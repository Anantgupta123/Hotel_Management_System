const dontenv = require("dotenv")
const app = require("./src/app.js");
const connectDB =require("./src/db/db.js")

dontenv.config()
connectDB()


app.listen(3000,()=>{

    console.log("Ha bhai kya hal")
})