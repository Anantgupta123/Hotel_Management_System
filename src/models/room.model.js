const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
    roomNo:{
        type:Number,
        required:true,
        unique:true
    },
    cleanStatus:{
        type:String,
        enum:["Clean","Dust"],
        default:true
    },
    availability:{
        type:String,
        enum:["Available","Occupied"],
        default:"Available"
    },
    price:{
        type:String,
        required:true
    },
    roomType:{
        type:String,
        enum:["SingleBed","DoubleBed"],
        default:"SingleBed"
    }
})


const roomModel = mongoose.model("Rooms",roomSchema);

module.exports = roomModel;