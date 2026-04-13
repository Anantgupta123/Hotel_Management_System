const mongoose = require("mongoose");


async function connectDB(){

    try {
        await mongoose.connect(process.env.MONGO_URI)

        console.log("Data base is connected to successfully")

    } catch (error) {

        console.log("Some went wrong in mongoose",error)
        
    }
}

module.exports = connectDB;


