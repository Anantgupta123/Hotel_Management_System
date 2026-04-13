const express = require("express");
const cookieParser = require("cookie-parser")



const app = express()


app.use(express.json())
app.use(cookieParser())



// All route is here
const staffRouter  = require("./routes/staff.route.js")
const roomRouter = require("./routes/room.route.js")
const customer = require("./routes/customer.route.js")


//User of all route
app.use("/api/staff",staffRouter)
app.use("/api/room",roomRouter)
app.use("/api/cum",customer)



app.get("/get",(req,res)=>{

    res.send("This is going to be live")
})




module.exports = app