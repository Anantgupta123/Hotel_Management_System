const mongoose = require("mongoose");


const staffSchema = new mongoose.Schema({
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
    job:{
        type:String,
        enum:["Manager","Cleaner","Resepsenist","Assistance"],
        default:"Assistance"
    },
    sallary:{
        type:Number,
        required:true
    },
    phone:{
        type:Number,
        minlength:10,
        maxlength:10,
        required:true,
        unique:true
    },
    email:{
        type:String,
        trim:true,
        required:true,
        unique:true

    },
    password:{
        type:String,
        required:true
    }
})

const staffModel = mongoose.model("Staff",staffSchema);

module.exports = staffModel