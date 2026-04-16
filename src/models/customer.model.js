const mongoose = require("mongoose");


const customerSchema = new mongoose.Schema({
    room:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Rooms"
    },
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    gender:{
        type:String,
        enum:["Male","Female"],
        default:"Male"
    },
    phone:{
        type:Number,
        required:true,
        unique:true
    },
    roomType:{
        type:String,
        enum:["SingleBed","DoubleBed"],
        default:"SingleBed"
    },
    deposite:{
        type:Number,
        required:true
    },
    days:{
        type:Date,
        default:Date.now
    },
    check:{
        type:String,
        enum:["CheckIn","CheckOut"],
        default:"CheckIn"
    },
    email:{
        type:String,
        
    }

})


const customerModel = mongoose.model("Customer",customerSchema);


module.exports = customerModel

