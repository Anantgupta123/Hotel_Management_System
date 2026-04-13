const staffModel = require("../models/staff.model.js");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tokenModel = require("../models/tokenBlack.model.js")


async function createStaff(req,res){

    const {name ,age , gender , job ,sallary ,phone ,email, password } = req.body;

    if(!name || !age || !gender || !job || !sallary || !phone || !email || !password){

        return res.status(400).json({
            message:"Some thing is missing"
        })
    }

    const staff = await staffModel.findOne({email})

    if(staff){
        return res.status(401).json({
            message:"This staff is alredy exist"
        })
    }

    if(age <18 ){
        return res.status(401).json({
            message:"Age must be more than 18 "
        })
    }

    if(!/^[0-9]{10}$/.test(phone)){
    return res.status(400).json({
        message:"Phone number must be exactly 10 digits"
    })
}

    const hashing =await bcrypt.hash(password,10)

    const newStaff = await staffModel.create({
        name,
        age,
        gender,
        job,
        sallary,
        phone,
        email,
        password:hashing

    })

    const token = jwt.sign({staffId:newStaff._id},process.env.JWT_SECRET,{expiresIn:"3d"})

    res.cookie("token",token);

    res.status(201).json({
        message:"Nwe staff is ceated successfully",
        staff:newStaff
    })


}

async function staffLogin(req,res){

    const {email , password} = req.body ;

    const isEmailExist = await staffModel.findOne({email});

    if(!isEmailExist){
        return res.status(400).json({
            message:"This email is not exist "
        })
    }

    const isValidPassword = bcrypt.compare(password ,isEmailExist.password)

    if(!isValidPassword){
        return res.status(402).json({
            message:"Wrong password"
        })
    }

    const token = jwt.sign({staffId:isEmailExist._id},process.env.JWT_SECRET,{expiresIn:"3d"});

    res.cookie("token",token)

    res.status(201).json({
        message:"Staff staff login successfully",
        staff:isEmailExist
    })

}

async function staffLogout(req,res){

    const token = req.cookies.token ;

    if(!token){
        return res.status(401).json({
            message:"Token is not here bro"
        })
    }

    const decoded = jwt.verify(token,process.env.JWT_SECRET)

    const staff = await staffModel.findById(decoded.staffId)

    req.staff = staff

    const blacktone = await tokenModel.create({
        token
    })

    res.clearCookie("token");

    res.status(200).json({
        message:"Staff logout successfully"
    })
}

async function getAllStaff(req,res){

    const staff = await staffModel.find();

    res.status(201).json({
        message:"All staff detail",
        staff
    })
}



module.exports = {
    createStaff,
    staffLogin,
    staffLogout,
    getAllStaff
}