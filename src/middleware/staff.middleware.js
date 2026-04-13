const staffModel = require("../models/staff.model.js");
const jwt  = require("jsonwebtoken")
const tokenModel  = require("../models/tokenBlack.model.js")


async function staffVerification(req,res,next){

    try {

        const token = req.cookies.token ;

        if(!token){
            return res.status(400).json({
                message:"Token is not brother"
            })
        }

      const isTokenBlack = await tokenModel.findOne({token});

      if(isTokenBlack){

        return res.status(400).json({
            message:"token is black listed"
        })
      }
 
        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        const staff = await staffModel.findById(decoded.staffId);

        req.staff = staff;

        next()

        
    } catch (error) {

        console.log("Some went wrong in staff middleware",error)
        
    }
}


async function adminAccess(req,res,next){

   try {
     const staff = req.staff;
 
     if(!staff){
         return res.status(401).json({
             message:"Unauthozized"
         })
     }
 
     if(staff.job !== "Manager"){
         return res.status(403).json({
             message:"This is not a manager"
         })
     }
 
     next()

   } catch (error) {

    console.log("Some went wrong in manager midd", error)
    
   }
}

module.exports = {
    staffVerification,
    adminAccess
}